import { AppContext } from "@/content/AppContext";
import axios from "axios";
import { Pencil, Trash2, Eye, KeyRound, Calendar, AlarmClock } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const BatchCard = ({ batchData, onRefresh }) => {
  const navigate = useNavigate();
  const { backendUrl } = useContext(AppContext);

  const handleDelete = async (batchId) => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.delete(`${backendUrl}/api/batch/${batchId}`);
      if (data.success) {
        toast.success(data.message);
        onRefresh();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Error deleting batch:", error);
      toast.error(error.message);
    }
  };

  return (
    <div className="bg-[#151515] border border-white/10 rounded-xl p-4 shadow-md flex flex-col gap-2 w-full max-w-sm">
      <div>
        <h4 className="text-lg font-semibold text-white truncate">{batchData.title}</h4>
        <p className="text-sm text-white/60 line-clamp-2">{batchData.description}</p>
      </div>

      <div className="text-xs text-white/50 space-y-1 mt-1">
        <p><Calendar size={14} className="inline-block mr-1" /> {new Date(batchData.createdAt).toLocaleDateString()}</p>
        <p><AlarmClock size={14} className="inline-block mr-1" /> Deadline: {new Date(batchData.deadline).toLocaleDateString()}</p>
        <p><KeyRound size={14} className="inline-block mr-1" /> Code: {batchData.inviteCode}</p>
      </div>

      <div className="flex gap-2 flex-wrap mt-3">
        <button
          onClick={() => navigate(`/teacher/dashboard/batch/${batchData._id}/view-submissions`)}
          className="text-xs text-blue-300 border border-blue-300 rounded-md px-3 py-1 hover:bg-blue-300 hover:text-black transition"
        >
          <Eye size={14} className="inline-block mr-1" />
          View
        </button>

        <button
          onClick={() => navigate(`/teacher/dashboard/batch/${batchData._id}/edit`)}
          className="text-xs text-yellow-300 border border-yellow-300 rounded-md px-3 py-1 hover:bg-yellow-300 hover:text-black transition"
        >
          <Pencil size={14} className="inline-block mr-1" />
          Edit
        </button>

        <button
          onClick={() => handleDelete(batchData._id)}
          className="text-xs text-red-400 border border-red-400 rounded-md px-3 py-1 hover:bg-red-400 hover:text-black transition"
        >
          <Trash2 size={14} className="inline-block mr-1" />
          Delete
        </button>
      </div>
    </div>
  );
};

export default BatchCard;
