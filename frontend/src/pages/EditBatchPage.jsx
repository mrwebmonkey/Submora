import { AppContext } from "@/content/AppContext";
import axios from "axios";
import React, { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const EditBatchPage = () => {
  const navigate = useNavigate();

  const { backendUrl, setUserData, userData } = useContext(AppContext);

  // Get batchId from URL parameters
  const { batchId } = useParams();
  const batchData = userData
    ? userData.batchList.find((batch) => batch._id === batchId)
    : null;

  const [batchName, setBatchName] = useState(batchData?.title || "");
  const [description, setDescription] = useState(batchData?.description || "");
  const [deadline, setDeadline] = useState(batchData?.deadline || "");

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

  const handleUpdateBatch = async (e) => {
    e.preventDefault();

    if (!batchName || !deadline) {
      return toast.error("Please provide both batch name and deadline.");
    }

    try {
      axios.defaults.withCredentials = true;

      const { data } = await axios.put(`${backendUrl}/api/batch/${batchId}`, {
        title: batchName,
        description,
        deadline,
      });

      if (data.success) {
        toast.success("Batch updated successfully!");
        refreshTeacherData(); // Refresh user data after updating batch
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
        <h1 className="text-3xl font-bold mb-4">Edit Batch</h1>

        <form className="mt-6 space-y-6" onSubmit={handleUpdateBatch}>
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
            Update Batch
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditBatchPage;
