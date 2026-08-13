import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Search } from "lucide-react";
import SubmissionViewSkeleton from "../components/skeleton/SubmissionViewSkeleton";
import { AppContext } from "@/content/AppContext";

const ProjectSubmissionView = () => {
    const navigate = useNavigate();
    const { backendUrl } = useContext(AppContext);
    const { batchId } = useParams();

    const [submissions, setSubmissions] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const fetchProjectData = async () => {
            try {
                axios.defaults.withCredentials = true;
                const { data } = await axios.get(`${backendUrl}/api/batch/${batchId}/submissions`);
                setSubmissions(data.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching project data:", error);
                toast.error("Failed to load submissions.");
                setLoading(false);
            }
        };
        fetchProjectData();
    }, [batchId, backendUrl]);

    const handleDeleteSubmission = async (projectId) => {
        try {
            axios.defaults.withCredentials = true;
            const { data } = await axios.delete(`${backendUrl}/api/batch/${batchId}/submissions/${projectId}`);
            if (data.success) {
                toast.success(data.message);
                setSubmissions(submissions.filter((submission) => submission.projectId !== projectId));
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.error("Error deleting submission:", error);
            toast.error("Failed to delete project.");
        }
    };

    const filteredSubmissions = submissions?.filter((submission) =>
        submission.rollNo.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return loading ? (
        <SubmissionViewSkeleton />
    ) : (
        <div className="h-screen w-full bg-black text-white px-4 py-6 overflow-hidden">
            <div className="max-w-5xl mx-auto flex flex-col h-full">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-3">

                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Submissions</h1>

                    {/* Search Bar */}
                    <div className="flex-1 max-w-md w-full">
                        <div className="relative">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" />
                            <input
                                type="text"
                                placeholder="Search by Roll No..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 py-2.5 rounded-full text-white text-sm bg-white/5 border border-white/20 placeholder:text-white/40 outline-none"
                            />
                        </div>
                    </div>

                    {/* Count */}
                    <div className="bg-white/10 px-4 py-2 rounded-lg text-center shadow-md min-w-[80px]">
                        <p className="text-xs text-white/50">Total</p>
                        <p className="text-xl font-bold">{filteredSubmissions?.length}</p>
                    </div>
                </div>

                {/* Scrollable Submissions */}
                <div className="flex-1 overflow-y-auto pr-2 mt-2 space-y-4 rounded-lg custom-scrollbar pb-2">
                    {filteredSubmissions?.length === 0 ? (
                        <p className="text-white/40 text-center mt-10">No matching submissions found.</p>
                    ) : (
                        filteredSubmissions.map((submission, index) => (
                            <div
                                key={submission.id}
                                className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 shadow-md flex gap-4 items-start"
                            >
                                <div className="text-xl font-bold text-white/40 w-6 min-w-[1.5rem] text-center mt-1">
                                    {index + 1}.
                                </div>

                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center w-full gap-2">
                                    <div>
                                        <h2 className="text-base md:text-lg font-semibold">{submission.studentName}</h2>
                                        <p className="text-white/50 text-sm">Roll No: {submission.rollNo}</p>
                                        <p className="text-white/70 text-sm">Project: {submission.projectTitle}</p>
                                    </div>

                                    <div className="flex gap-2 mt-2 sm:mt-0">
                                        <button
                                            onClick={() => navigate(`/project/${submission.projectId}`)}
                                            className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition text-sm"
                                        >
                                            View
                                        </button>
                                        <button
                                            onClick={() => handleDeleteSubmission(submission.projectId)}
                                            className="bg-red-500/80 hover:bg-red-600 px-4 py-2 rounded-lg transition text-sm"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProjectSubmissionView;
