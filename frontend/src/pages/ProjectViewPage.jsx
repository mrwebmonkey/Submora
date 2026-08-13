import { useEffect, useState, useContext } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ExternalLink,
  Github,
  Image as ImageIcon,
  Link2,
  MessageSquareText,
  Send,
  Terminal,
  Video,
  X,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { AppContext } from "@/content/AppContext";
import ProjectViewSkeleton from "@/components/skeleton/ProjectViewSkeleton";
import { StatusBadge } from "@/components/layouts/DashboardPrimitives";

export default function ProjectViewPage() {
  const { backendUrl, role } = useContext(AppContext);
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState("");
  const [saving, setSaving] = useState(false);

  const loadProject = async () => {
    try {
      const { data } = await axios.get(
        `${backendUrl}/api/project/${projectId}/data`,
        { withCredentials: true },
      );
      setProject(data.data);
      setFeedback(data.data.feedback || "");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to load this project",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (backendUrl) loadProject();
  }, [backendUrl, projectId]);

  const review = async (status) => {
    try {
      setSaving(true);
      const { data } = await axios.patch(
        `${backendUrl}/api/project/${projectId}/review`,
        { status, feedback },
        { withCredentials: true },
      );
      if (!data.success) throw new Error(data.message);
      toast.success(`Project ${status.toLowerCase()}`);
      await loadProject();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to save review",
      );
    } finally {
      setSaving(false);
    }
  };
  if (loading) return <ProjectViewSkeleton />;
  if (!project)
    return (
      <div className="grid min-h-screen place-items-center bg-[#080b12] text-slate-400">
        Project not found.
      </div>
    );
  return (
    <div className="min-h-screen bg-[#080b12] px-4 py-6 text-slate-100 md:px-8">
      <div className="mx-auto max-w-6xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-400 hover:bg-slate-800 hover:text-slate-100"
        >
          <ArrowLeft size={17} /> Back
        </button>
        <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/55">
          <div className="grid min-h-56 place-items-center bg-gradient-to-br from-indigo-500/30 via-slate-900 to-violet-500/20 sm:min-h-72">
            {project.screenshots?.[0] ? (
              <img
                src={project.screenshots[0]}
                alt=""
                className="h-full max-h-96 w-full object-cover"
              />
            ) : (
              <ImageIcon size={44} className="text-indigo-200/70" />
            )}
          </div>
          <div className="p-5 md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge status={project.status} />
                  <span className="text-xs text-slate-500">
                    {project.category || "Project submission"}
                  </span>
                </div>
                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  {project.title}
                </h1>
                <p className="mt-3 max-w-3xl leading-7 text-slate-400">
                  {project.description}
                </p>
              </div>
              {project.owner && (
                <div className="rounded-xl border border-slate-700 bg-slate-950/30 px-4 py-3 text-sm">
                  <p className="font-medium text-slate-200">
                    {project.owner.fullname}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {project.owner.universityRollNumber || project.owner.email}
                  </p>
                </div>
              )}
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-950/35 p-4">
                <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-500">
                  <Terminal size={14} /> Stack
                </p>
                <p className="mt-2 text-sm text-slate-200">
                  {project.techStack?.join(" · ") || "Not provided"}
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/35 p-4">
                <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-500">
                  <CalendarDays size={14} /> Submitted
                </p>
                <p className="mt-2 text-sm text-slate-200">
                  {new Date(project.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/35 p-4">
                <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-500">
                  <MessageSquareText size={14} /> Review
                </p>
                <p className="mt-2 text-sm text-slate-200">
                  {project.reviewedAt
                    ? new Date(project.reviewedAt).toLocaleDateString()
                    : "Not reviewed yet"}
                </p>
              </div>
            </div>
            {(project.liveLink || project.repoLink) && (
              <div className="mt-5 flex flex-wrap gap-3">
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-sm text-slate-200 hover:border-indigo-400"
                  >
                    <Link2 size={16} /> Live demo <ExternalLink size={14} />
                  </a>
                )}
                {project.repoLink && (
                  <a
                    href={project.repoLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-sm text-slate-200 hover:border-indigo-400"
                  >
                    <Github size={16} /> Source code <ExternalLink size={14} />
                  </a>
                )}
              </div>
            )}
          </div>
        </section>
        <section className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5 md:p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <ImageIcon size={19} className="text-indigo-300" /> Project
              gallery
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {project.screenshots?.map((url, index) => (
                <img
                  key={url}
                  src={url}
                  alt={`${project.title} screenshot ${index + 1}`}
                  className="aspect-video w-full rounded-xl border border-slate-800 object-cover"
                />
              ))}
              {!project.screenshots?.length && (
                <p className="py-10 text-sm text-slate-500">
                  No gallery images were provided.
                </p>
              )}
            </div>
            {project.videoDemoUrl && (
              <div className="mt-6">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-200">
                  <Video size={16} /> Demo video
                </h3>
                <video
                  controls
                  className="w-full rounded-xl border border-slate-800"
                >
                  <source src={project.videoDemoUrl} />
                </video>
              </div>
            )}
          </div>
          <aside className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5 md:p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <MessageSquareText size={19} className="text-indigo-300" />{" "}
              Teacher feedback
            </h2>
            {role === "teacher" ? (
              <>
                <textarea
                  value={feedback}
                  onChange={(event) => setFeedback(event.target.value)}
                  rows="6"
                  placeholder="Give specific, actionable feedback…"
                  className="mt-4 w-full resize-none rounded-xl border border-slate-700 bg-slate-950/50 p-3 text-sm text-slate-200 outline-none placeholder:text-slate-600 focus:border-indigo-400"
                />
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    disabled={saving}
                    onClick={() => review("Rejected")}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-500/40 px-3 py-2.5 text-sm font-medium text-rose-300 hover:bg-rose-500/10 disabled:opacity-50"
                  >
                    <X size={16} /> Request changes
                  </button>
                  <button
                    disabled={saving}
                    onClick={() => review("Approved")}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-3 py-2.5 text-sm font-semibold text-white hover:bg-emerald-400 disabled:opacity-50"
                  >
                    <Check size={16} /> Approve
                  </button>
                </div>
              </>
            ) : (
              <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/35 p-4">
                <p className="text-sm leading-6 text-slate-300">
                  {project.feedback ||
                    "Your teacher has not left feedback yet."}
                </p>
                {project.reviewedBy?.fullname && (
                  <p className="mt-3 text-xs text-slate-500">
                    Reviewed by {project.reviewedBy.fullname}
                  </p>
                )}
              </div>
            )}
            <div className="mt-6 border-t border-slate-800 pt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Review history
              </p>
              <div className="mt-3 space-y-3">
                {project.reviewHistory
                  ?.slice()
                  .reverse()
                  .map((item, index) => (
                    <div
                      key={`${item.reviewedAt}-${index}`}
                      className="border-l border-slate-700 pl-3"
                    >
                      <StatusBadge status={item.status} />
                      <p className="mt-1 text-xs text-slate-400">
                        {item.feedback || "Status updated"}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-600">
                        {new Date(item.reviewedAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                {!project.reviewHistory?.length && (
                  <p className="text-sm text-slate-500">
                    No review activity yet.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}
