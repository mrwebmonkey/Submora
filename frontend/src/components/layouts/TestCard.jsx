import { FileText, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";

const TestCard = ({ testData }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-zinc-900 text-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold">{testData.title}</h3>
        <FileText className="text-blue-400" />
      </div>
      <p className="text-sm mb-4 text-zinc-300">{testData.description}</p>
      <p className="text-sm text-zinc-400 mb-2">Time Limit: {testData.timeLimit} min</p>
      {/* <p className="text-sm text-zinc-400 mb-2">Created By: {testData.createdBy.email}</p> */}
      <button
        onClick={() => navigate(`/student/dashboard/test/${testData._id}`)}
        className="w-full mt-4 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-xl transition duration-200"
      >
        <Play size={16} />
        Start Test
      </button>
    </div>
  );
};

export default TestCard;
