import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import axios from "axios";
import { AppContext } from "@/content/AppContext";

const BatchPage = () => {
  const navigate = useNavigate();

  const { backendUrl, setUserData } = useContext(AppContext);

  const [batchName, setBatchName] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");

  //Refresh user data
  const refreshTeacherData = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.get(`${backendUrl}/api/teacher/auth/data`);
      if (data.success) {
        setUserData(data.teacherData);
      }
    } catch (error) {
      console.error("Failed to refresh teacher data:", error.message);
    }
  };

  const handleCreateBatch = async (e) => {
    e.preventDefault();

    if (!batchName || !deadline) {
      return toast.error("Please provide both batch name and deadline.");
    }

    try {
      axios.defaults.withCredentials = true;

      const { data } = await axios.post(`${backendUrl}/api/batch`, {
        title: batchName,
        description,
        deadline,
      });

      if (data.success) {
        toast.success("Batch created successfully!");
        refreshTeacherData(); // Refresh user data after creating batch
        navigate("/teacher/dashboard");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Error creating batch:", error);
      toast.error(error.message);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-black text-white overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-4">Create New Batch</h1>

        <form className="mt-6 space-y-6" onSubmit={handleCreateBatch}>
          <div>
            <label className="block mb-1 text-sm text-white/60">
              Batch Name
            </label>
            <input
              type="text"
              value={batchName}
              onChange={(e) => setBatchName(e.target.value)}
              placeholder="e.g., Full Stack Web Dev - June"
              className="w-full bg-[#121212] text-white border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm text-white/60">
              Description (optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief about the batch..."
              className="w-full bg-[#121212] text-white border border-white/10 rounded-lg px-4 py-2 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* ✅ Deadline Input (yyyy-mm-dd format) */}
          <div>
            <label className="block mb-1 text-sm text-white/60">Deadline</label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full bg-[#121212] text-white border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <button
            type="submit"
            className="bg-green-400 text-black font-semibold px-6 py-2 rounded-lg hover:bg-green-300 transition"
          >
            Create Batch
          </button>
        </form>
      </div>
    </div>
  );
};

export default BatchPage;
