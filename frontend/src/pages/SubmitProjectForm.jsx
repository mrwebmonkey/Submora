import React, { useContext, useState } from "react";
import axios from "axios";
import { Github, Link2, Terminal, Upload, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "@/content/AppContext";
import { toast } from "sonner";

const SubmitProjectForm = () => {

  const navigate = useNavigate();

  const { backendUrl, setUserData } = useContext(AppContext);

  //Refresh user data
  const refreshStudentData = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.get(`${backendUrl}/api/student/auth/data`);
      if (data.success) {
        setUserData(data.studentData);
      }
    } catch (error) {
      console.error("Failed to refresh student data:", error.message);
    }
  };
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    techStack: "",
    screenshots: [],
    videoFile: null,
    liveLink: "",
    repoLink: "",
    category: "",
    inviteCode: "", // New field
  });

  const [submitting, setSubmitting] = useState(false);
  const categories = [
    "Web App",
    "Mobile App",
    "Game",
    "AI/ML",
    "Design",
    "Tool",
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "screenshots") {
      const selectedFiles = Array.from(files).slice(0, 3);
      setFormData({ ...formData, screenshots: selectedFiles });
    } else if (name === "videoFile") {
      setFormData({ ...formData, videoFile: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.screenshots.length < 2 || !formData.videoFile) {
      toast.error("Please upload at least 2 screenshots and a video demo.");
      return;
    }

    try {
      setSubmitting(true);
      const formPayload = new FormData();

      formPayload.append("title", formData.title);
      formPayload.append("description", formData.description);
      formPayload.append("techStack", formData.techStack);
      formPayload.append("liveLink", formData.liveLink);
      formPayload.append("repoLink", formData.repoLink);
      formPayload.append("category", formData.category);
      formPayload.append("batchInviteCode", formData.inviteCode);
      formPayload.append("videoDemo", formData.videoFile);

      formData.screenshots.forEach((file) => {
        formPayload.append("screenshots", file);
      });

      const { data } = await axios.post(
        `${backendUrl}/api/project`,
        formPayload,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true, // If using auth cookies
        }
      );

      if (data.success) {
        toast.success(data.message);
        refreshStudentData(); // Refresh user data after submitting project
        navigate("/student/dashboard");
      }
    } catch (error) {
      console.error("Error submitting project:", error);
      toast.error(error.message || "Failed to submit project");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-black text-white overflow-hidden px-6 py-10">
      <form
        onSubmit={handleSubmit}
        className="relative z-10 max-w-5xl mx-auto space-y-8"
      >
        <h2 className="text-4xl font-bold text-center mb-10">
          Submit Your Project
        </h2>

        {/* Invite Code */}
        <div>
          <label className="text-sm">Batch Invite Code</label>
          <input
            type="text"
            name="inviteCode"
            value={formData.inviteCode}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 mt-1 bg-white/10 rounded-lg focus:outline-none"
          />
        </div>

        {/* Title & Category */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm">Project Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 mt-1 bg-white/10 rounded-lg focus:outline-none"
            />
          </div>
          <div className="relative">
            <label className="text-sm">Category</label>
            <div className="relative mt-1">
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-white/10 text-white rounded-lg appearance-none pr-10"
              >
                <option value="" disabled>
                  Select
                </option>
                {categories.map((cat) => (
                  <option
                    key={cat}
                    value={cat}
                    style={{ backgroundColor: "white", color: "black" }}
                  >
                    {cat}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={18}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="text-sm">Project Description</label>
          <textarea
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            required
            className="w-full mt-1 px-4 py-2 bg-white/10 rounded-lg resize-none focus:outline-none"
          />
        </div>

        {/* Tech Stack */}
        <div>
          <label className="text-sm flex items-center gap-1">
            <Terminal size={16} />
            Tech Stack
          </label>
          <input
            type="text"
            name="techStack"
            placeholder="e.g. React, Node.js, Tailwind"
            value={formData.techStack}
            onChange={handleChange}
            className="w-full mt-1 px-4 py-2 bg-white/10 rounded-lg focus:outline-none"
          />
        </div>

        {/* Links */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm flex items-center gap-1">
              <Link2 size={16} />
              Live Link
            </label>
            <input
              type="url"
              name="liveLink"
              value={formData.liveLink}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 bg-white/10 rounded-lg"
            />
          </div>
          <div>
            <label className="text-sm flex items-center gap-1">
              <Github size={16} />
              Repository Link
            </label>
            <input
              type="url"
              name="repoLink"
              value={formData.repoLink}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-2 bg-white/10 rounded-lg"
            />
          </div>
        </div>

        {/* Screenshots */}
        <div>
          <label className="text-sm flex items-center gap-1">
            <Upload size={16} />
            Upload 2–3 Project Images
          </label>
          <input
            type="file"
            name="screenshots"
            accept="image/*"
            multiple
            onChange={handleChange}
            className="w-full mt-1 bg-white/10 text-white rounded-lg file:bg-green-400 file:text-black file:font-semibold file:border-0 file:px-4 file:py-2"
          />
          <p className="text-xs text-white/50 mt-1">
            Only images. Max 3 files.
          </p>
        </div>

        {/* Video Upload */}
        <div>
          <label className="text-sm flex items-center gap-1">
            <Upload size={16} />
            Upload a Demo Video
          </label>
          <input
            type="file"
            name="videoFile"
            accept="video/*"
            onChange={handleChange}
            className="w-full mt-1 bg-white/10 text-white rounded-lg file:bg-purple-400 file:text-black file:font-semibold file:border-0 file:px-4 file:py-2"
          />
          <p className="text-xs text-white/50 mt-1">Only one video file max size 100MB.</p>
        </div>

        {/* Submit Button */}
        <div className="text-center pt-4">
          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-3 bg-green-400 text-black font-bold rounded-xl hover:bg-green-300 transition disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Project"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SubmitProjectForm;
