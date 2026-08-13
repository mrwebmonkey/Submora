import { useContext, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Filter,
  Plus,
  Search,
  XCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { AppContext } from "@/content/AppContext";
import DashboardShell from "@/components/layouts/DashboardShell";
import {
  StatCard,
  StatusBadge,
} from "@/components/layouts/DashboardPrimitives";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { userData, backendUrl, setUserData, setIsLoggedIn } =
    useContext(AppContext);
  const [testPapers, setTestPapers] = useState([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const projects = userData?.projectList || [];
  useEffect(() => {
    if (backendUrl)
      axios
        .get(`${backendUrl}/api/testPaper/getAll`, { withCredentials: true })
        .then(({ data }) => setTestPapers(data.papers || []))
        .catch(() => {});
  }, [backendUrl]);
  const stats = useMemo(
    () => ({
      approved: projects.filter((item) => item.status === "Approved").length,
      pending: projects.filter((item) => item.status === "Pending").length,
      rejected: projects.filter((item) => item.status === "Rejected").length,
    }),
    [projects],
  );
  const visibleProjects = projects.filter(
    (project) =>
      (status === "All" || project.status === status) &&
      `${project.title} ${project.techStack?.join(" ") || ""}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const logout = async () => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/student/auth/logout`,
        {},
        { withCredentials: true },
      );
      if (!data.success) throw new Error(data.message);
      setIsLoggedIn(false);
      setUserData(null);
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not sign out");
    }
  };
  return (
    <DashboardShell role="student" user={userData} onLogout={logout}>
      <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="mb-2 text-sm font-medium text-indigo-300">
            Your portfolio
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Keep your work moving.
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            Submit polished work, track every review, and stay ready for your
            next assessment.
          </p>
        </div>
        <button
          onClick={() => navigate("/student/dashboard/submit-project")}
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-green-400 px-4 py-2.5 text-sm font-semibold text-black shadow-lg shadow-indigo-500/20 hover:bg-green-300"
        >
          <Plus size={17} /> Submit project
        </button>
      </section>
      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Projects submitted"
          value={projects.length}
          icon={ClipboardList}
          hint="All-time portfolio"
        />
        <StatCard
          label="Approved"
          value={stats.approved}
          icon={CheckCircle2}
          tone="emerald"
          hint="Ready to showcase"
        />
        <StatCard
          label="Pending"
          value={stats.pending}
          icon={Clock3}
          tone="amber"
          hint="Awaiting feedback"
        />
        <StatCard
          label="Needs attention"
          value={stats.rejected}
          icon={XCircle}
          tone="rose"
          hint="Review teacher notes"
        />
      </section>
      <section className="mt-8 grid gap-6 xl:grid-cols-[1.6fr_.9fr]">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5 md:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">My projects</h2>
              <p className="mt-1 text-sm text-slate-500">
                Search, filter, and follow your submission status.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <label className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/40 px-3 py-2 text-slate-400">
                <Search size={16} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search projects"
                  className="w-32 bg-transparent text-sm outline-none placeholder:text-slate-600"
                />
              </label>
              <label className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/40 px-3 py-2 text-slate-400">
                <Filter size={15} />
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                  className="bg-transparent text-sm outline-none"
                >
                  <option className="bg-slate-900">All</option>
                  <option className="bg-slate-900">Pending</option>
                  <option className="bg-slate-900">Approved</option>
                  <option className="bg-slate-900">Rejected</option>
                </select>
              </label>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {visibleProjects.map((project) => (
              <button
                key={project._id}
                onClick={() => navigate(`/project/${project._id}`)}
                className="group rounded-xl border border-slate-800 bg-slate-950/35 p-4 text-left transition hover:-translate-y-0.5 hover:border-slate-700"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate font-medium text-slate-100">
                      {project.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
                      {project.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="shrink-0 text-slate-600 group-hover:text-indigo-300"
                    size={17}
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <StatusBadge status={project.status} />
                  <span className="max-w-28 truncate text-xs text-slate-500">
                    {project.techStack?.slice(0, 2).join(" · ")}
                  </span>
                </div>
              </button>
            ))}
            {!visibleProjects.length && (
              <div className="col-span-full rounded-xl border border-dashed border-slate-700 py-12 text-center text-sm text-slate-500">
                No projects match your filters.
              </div>
            )}
          </div>
        </div>
        <aside className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5 md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Upcoming assessments
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Available test papers.
              </p>
            </div>
            <span className="rounded-lg bg-indigo-500/15 px-2.5 py-1 text-xs font-medium text-indigo-300">
              {testPapers.length}
            </span>
          </div>
          <div className="mt-5 space-y-3">
            {testPapers.slice(0, 4).map((paper) => (
              <button
                key={paper._id}
                onClick={() => navigate(`/student/dashboard/test/${paper._id}`)}
                className="w-full rounded-xl border border-slate-800 bg-slate-950/35 p-3 text-left hover:border-slate-700"
              >
                <p className="truncate text-sm font-medium text-slate-200">
                  {paper.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {paper.timeLimit} min · {paper.questions?.length || 0}{" "}
                  questions
                </p>
              </button>
            ))}
            {!testPapers.length && (
              <p className="py-10 text-center text-sm text-slate-500">
                No assessments published yet.
              </p>
            )}
          </div>
        </aside>
      </section>
    </DashboardShell>
  );
}
