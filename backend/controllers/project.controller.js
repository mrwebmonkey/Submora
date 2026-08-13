import Project from "../models/project.model.js";
import Student from "../models/student.model.js";
import Batch from "../models/batch.model.js";
import cloudinary from "../lib/cloudinary.js";

export const createProject = async (req, res) => {
  const {
    title,
    description,
    techStack,
    liveLink,
    repoLink,
    category,
    batchInviteCode,
  } = req.body;


  if (req.role !== "student") {
    return res.status(403).json({ success: false, message: "Only students can submit projects" });
  }

  // Validate required fields
  if (!title || !description || !techStack || !batchInviteCode) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  if (!req.files || !req.files.screenshots || !req.files.videoDemo) {
    return res.status(400).json({ success: false, message: "Screenshots and video demo are required" });
  }

  try {
    // Images and video files come from req.files
    const imageFiles = req.files?.screenshots || [];
    const videoFile = req.files?.videoDemo?.[0]; // single file

    // 1. Upload screenshots
    const screenshotUrls = [];
    for (const file of imageFiles) {
      const result = await cloudinary.uploader.upload(file.path, {
        folder: "showcase/screenshots",
      });
      screenshotUrls.push(result.secure_url);
    }

    // 2. Upload video demo
    let videoDemoUrl = "";
    if (videoFile) {
      const videoResult = await cloudinary.uploader.upload(videoFile.path, {
        resource_type: "video",
        folder: "showcase/videos",
      });
      videoDemoUrl = videoResult.secure_url;
    }

    // 3. Find the batch using invite code
    const batch = await Batch.findOne({ inviteCode: batchInviteCode });
    if (!batch) {
      return res.status(404).json({ success: false, message: "Invalid invite code" });
    }

    // 4. Create project
    const newProject = await Project.create({
      title,
      description,
      techStack: Array.isArray(techStack) ? techStack : techStack.split(",").map((item) => item.trim()).filter(Boolean),
      screenshots: screenshotUrls,
      videoDemoUrl,
      liveLink,
      repoLink,
      category,
      batch: batch._id,
      owner: req.userId,
    });

    // 5. Update student with project ID
    await Student.findByIdAndUpdate(
      req.userId,
      {
        $inc: { projectCount: 1 },
        $push: { projectList: newProject._id },
      },
      { new: true }
    );

    // 6. Update batch with submission
    batch.submissions.push(newProject._id);
    await batch.save();

    res.status(201).json({ success: true, message: "Project created successfully", data: newProject });
  } catch (error) {
    console.log("Error in project creation controller:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// export const updateProject = async (req, res) => {
//   const { id } = req.params;
//   const { title, description, techStack, liveLink, repoLink, category } = req.body;

//   try {
//     const updatedProject = await Project.findByIdAndUpdate(
//       id,
//       { title, description, techStack, liveLink, repoLink, category },
//       { new: true }
//     );

//     if (!updatedProject) {
//       return res.status(404).json({ success: false, message: "Project not found" });
//     }

//     res.status(200).json({ success: true, data: updatedProject });
//   } catch (error) {
//     console.log("Error updating project:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

export const deleteProject = async (req, res) => {
  const { id } = req.params;

  try {
    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    if (req.role !== "student" || project.owner.toString() !== req.userId) {
      return res.status(403).json({ success: false, message: "You can only delete your own projects" });
    }

    if (project.status !== "Pending") {
      return res.status(400).json({ success: false, message: "Only pending projects can be deleted" });
    }

    const deletedProject = await Project.findByIdAndDelete(id);

    if (!deletedProject) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    // Update student and batch
    await Student.findByIdAndUpdate(
      req.userId,
      {
        $inc: { projectCount: -1 },
        $pull: { projectList: id },
      },
      { new: true }
    );

    await Batch.findByIdAndUpdate(
      deletedProject.batch,
      {
        $pull: { submissions: id },
      },
      { new: true }
    );

    res.status(200).json({ success: true, message: "Project deleted successfully" });
  } catch (error) {
    console.log("Error deleting project:", error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export const getProjectData = async (req, res) => {
  const { id } = req.params;

  try {
    const project = await Project.findById(id)
      .populate("owner", "fullname email universityRollNumber")
      .populate("reviewedBy", "fullname")
      .populate("reviewHistory.reviewedBy", "fullname");
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }
    res.status(200).json({ success: true, data: project });
  } catch (error) {
    console.log("Error fetching project data:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const reviewProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { status, feedback } = req.body;

    // Validate status
    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Approved or Rejected",
      });
    }

    // Feedback is required
    if (!feedback || feedback.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Feedback is required",
      });
    }

    // Find project
    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    // Make sure only teacher can review
    if (req.role !== "teacher") {
      return res.status(403).json({
        success: false,
        message: "Only teachers can review projects",
      });
    }

    // Update project
    project.status = status;
    project.feedback = feedback.trim();
    project.reviewedBy = req.userId;
    project.reviewedAt = new Date();

    // Add to review history
    project.reviewHistory.push({
      status,
      feedback: feedback.trim(),
      reviewedBy: req.userId,
      reviewedAt: new Date(),
    });

    await project.save();

    return res.status(200).json({
      success: true,
      message: `Project ${status.toLowerCase()} successfully`,
      project,
    });
  } catch (error) {
    console.error("Review project error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to review project",
    });
  }
};
