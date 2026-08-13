import { Eye, Trash2, Laptop2, Clock, CheckCircle2, XCircle } from "lucide-react";
import { useContext } from "react";
import { AppContext } from "@/content/AppContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";

const ProjectCard = ({ projectData, onRefresh }) => {
  const { backendUrl } = useContext(AppContext);
  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.delete(`${backendUrl}/api/project/${projectData._id}`);

      if (data.success) {
        toast.success("Project deleted successfully");
        onRefresh();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Error deleting project:", error);
      toast.error(error.message);
    }
  };

  // Determine status styling
  const getStatusUI = (status) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return { text: "Approved", icon: <CheckCircle2 size={14} className="text-green-400" />, color: "text-green-400", bg: "bg-green-400/10" };
      case "rejected":
        return { text: "Rejected", icon: <XCircle size={14} className="text-red-400" />, color: "text-red-400", bg: "bg-red-400/10" };
      case "pending":
      default:
        return { text: "Pending", icon: <Clock size={14} className="text-yellow-400" />, color: "text-yellow-400", bg: "bg-yellow-400/10" };
    }
  };

  const statusUI = getStatusUI(projectData.status);

  return (
    <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl overflow-hidden shadow-sm w-full max-w-md hover:border-white/20 transition duration-300">
      {/* Project Image */}
      <div className="h-40 bg-black overflow-hidden">
        <img
          src={projectData.screenshots?.[0]}
          alt={projectData.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Project Content */}
      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white truncate">{projectData.title}</h3>
          <span className="bg-white/5 text-white/60 text-xs px-2 py-0.5 rounded-md capitalize">
            {projectData.category}
          </span>
        </div>

        {/* Status Badge */}
        <div className={`flex items-center gap-2 ${statusUI.bg} px-2 py-1 rounded-md w-max text-xs ${statusUI.color}`}>
          {statusUI.icon}
          <span className="capitalize">{statusUI.text}</span>
        </div>

        <p className="text-sm text-white/50 line-clamp-2">{projectData.description}</p>

        {/* Tech stack */}
        <div className="flex items-center gap-2 text-xs text-white/40">
          <Laptop2 size={14} />
          <span className="truncate">{projectData.techStack?.join(", ")}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-3">
          <button
            onClick={() => navigate(`/project/${projectData._id}`)}
            className="flex items-center gap-1 text-xs text-blue-400 border border-blue-400 px-3 py-1 rounded-md hover:bg-blue-400 hover:text-black transition"
          >
            <Eye size={14} />
            View
          </button>

          <button
            onClick={handleDelete}
            className="flex items-center gap-1 text-xs text-red-400 border border-red-400 px-3 py-1 rounded-md hover:bg-red-400 hover:text-black transition"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
