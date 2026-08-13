import Batch from "../models/batch.model.js";
import Teacher from "../models/teacher.model.js";
import { generateReferralCode } from "../util/inviteCode.js";

export const createBatch = async (req, res) => {
  const { title, description, deadline } = req.body;

  if (req.role !== "teacher") {
    return res.status(403).json({ success: false, message: "Only teachers can create batches" });
  }

  if (!title?.trim()) {
    return res.status(400).json({ success: false, message: "Batch title is required" });
  }

  try {
    const newBatch = new Batch({
      title,
      description,
      deadline,
      createdBy: req.userId, // Assuming userId is set by checkToken middleware
      // Generate a unique invite code for the batch
      inviteCode: generateReferralCode(),
    });

    await newBatch.save();

    // 🔥 Update teacher
    await Teacher.findByIdAndUpdate(
      req.userId,
      {
        $inc: { batchCount: 1 },
        $push: { batchList: newBatch._id },
      },
      { new: true }
    );

    res.status(201).json({ success: true, data: newBatch });
  } catch (error) {
    console.log("Error in batch controller :", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateBatch = async (req, res) => {
  const { id } = req.params;
  const { title, description, deadline } = req.body;

  try {
    if (req.role !== "teacher") {
      return res.status(403).json({ success: false, message: "Only teachers can update batches" });
    }
    const updatedBatch = await Batch.findOneAndUpdate(
      { _id: id, createdBy: req.userId },
      { title, description, deadline },
      { new: true }
    );

    if (!updatedBatch) {
      return res.status(404).json({ success: false, message: "Batch not found" });
    }

    res.status(200).json({ success: true, data: updatedBatch });
  } catch (error) {
    console.log("Error updating batch:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteBatch = async (req, res) => {
  const { id } = req.params;

  try {
    if (req.role !== "teacher") {
      return res.status(403).json({ success: false, message: "Only teachers can delete batches" });
    }
    const deletedBatch = await Batch.findOneAndDelete({ _id: id, createdBy: req.userId });

    if (!deletedBatch) {
      return res.status(404).json({ success: false, message: "Batch not found" });
    }

    // 🔥 Update teacher's batch count and list
    await Teacher.findByIdAndUpdate(
      req.userId,
      {
        $inc: { batchCount: -1 },
        $pull: { batchList: id },
      },
      { new: true }
    );

    res.status(200).json({ success: true, message: "Batch deleted successfully" });
  } catch (error) {
    console.log("Error deleting batch:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getBatchSubmissions = async (req, res) => {
  const { id } = req.params;

  try {
    // Only teachers can view submissions
    if (req.role !== "teacher") {
      return res.status(403).json({
        success: false,
        message: "Only teachers can view batch submissions",
      });
    }

    const batch = await Batch.findById(id).populate({
      path: "submissions",
      populate: {
        path: "owner",
        model: "Student",
        select: "fullname universityRollNumber",
      },
      select: "title owner status feedback reviewedBy reviewedAt createdAt",
    });

    if (!batch) {
      return res.status(404).json({
        success: false,
        message: "Batch not found",
      });
    }

    // Structure response
    const formattedSubmissions = batch.submissions.map((project) => ({
      projectId: project._id,
      projectTitle: project.title,

      studentName: project.owner?.fullname || "Student",

      rollNo: project.owner?.universityRollNumber || "",

      // IMPORTANT
      status: project.status,

      // Optional: useful if you want to show feedback later
      feedback: project.feedback || "",

      reviewedBy: project.reviewedBy || null,

      reviewedAt: project.reviewedAt || null,

      createdAt: project.createdAt,
    }));

    return res.status(200).json({
      success: true,
      data: formattedSubmissions,
    });
  } catch (error) {
    console.log("Error getting batch submissions:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteSubmission = async (req, res) => {
  const { id, projectId } = req.params;

  try {
    const batch = await Batch.findById(id);

    if (!batch) {
      return res.status(404).json({ success: false, message: "Batch not found" });
    }

    // Remove project from submissions array
    batch.submissions = batch.submissions.filter(
      (submission) => submission.toString() !== projectId
    );

    await batch.save();
    res.status(200).json({ success: true, message: "Submission deleted successfully" });
  } catch (error) {
    console.log("Error deleting submission:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
