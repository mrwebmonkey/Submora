import { useContext, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpenCheck,
  ClipboardCheck,
  FolderKanban,
  Plus,
  Search,
  UsersRound,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";

import { AppContext } from "@/content/AppContext";
import DashboardShell from "@/components/layouts/DashboardShell";
import {
  StatCard,
  StatusBadge,
} from "@/components/layouts/DashboardPrimitives";

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    userData,
    backendUrl,
    setUserData,
    setIsLoggedIn,
  } = useContext(AppContext);

  const [submissions, setSubmissions] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const batches = userData?.batchList || [];

  // --------------------------------------------------
  // Fetch all submissions from all teacher batches
  // --------------------------------------------------
  const fetchSubmissions = async () => {
    if (!backendUrl || !batches.length) {
      setSubmissions([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const groups = await Promise.all(
        batches.map(async (batch) => {
          try {
            const { data } = await axios.get(
              `${backendUrl}/api/batch/${batch._id}/submissions`,
              {
                withCredentials: true,
              },
            );

            console.log("SUBMISSIONS:", data.data);

            return data.data || [];
          } catch (error) {
            console.error(
              `Failed to fetch submissions for batch ${batch._id}:`,
              error.response?.data || error,
            );

            return [];
          }
        }),
      );

      const allSubmissions = groups.flat();

      setSubmissions(allSubmissions);
    } catch (error) {
      console.error(
        "Failed to fetch submissions:",
        error.response?.data || error,
      );

      toast.error(
        error.response?.data?.message ||
          "Failed to load project submissions",
      );

      setSubmissions([]);
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // Fetch submissions when dashboard loads
  // and whenever the dashboard route becomes active
  // --------------------------------------------------
  useEffect(() => {
    if (location.pathname === "/teacher/dashboard") {
      fetchSubmissions();
    }
  }, [
    backendUrl,
    userData?.batchCount,
    location.pathname,
  ]);

  // --------------------------------------------------
  // Statistics
  // --------------------------------------------------
  const stats = useMemo(() => {
    const pending = submissions.filter(
      (item) => item.status === "Pending",
    );

    const approved = submissions.filter(
      (item) => item.status === "Approved",
    );

    const rejected = submissions.filter(
      (item) => item.status === "Rejected",
    );

    const students = new Set(
      submissions
        .map((item) => item.rollNo)
        .filter(Boolean),
    ).size;

    return {
      total: submissions.length,
      pending: pending.length,
      approved: approved.length,
      rejected: rejected.length,
      students,
    };
  }, [submissions]);

  // --------------------------------------------------
  // Search batches
  // --------------------------------------------------
  const filteredBatches = batches.filter((batch) =>
    `${batch.title} ${batch.description || ""}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  // --------------------------------------------------
  // Only pending projects appear in review queue
  // --------------------------------------------------
  const reviewQueue = useMemo(() => {
    return submissions
      .filter((item) => item.status === "Pending")
      .slice(0, 5);
  }, [submissions]);

  // --------------------------------------------------
  // Logout
  // --------------------------------------------------
  const logout = async () => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/teacher/auth/logout`,
        {},
        {
          withCredentials: true,
        },
      );

      if (!data.success) {
        throw new Error(data.message);
      }

      setIsLoggedIn(false);
      setUserData(null);

      navigate("/");
    } catch (error) {
      console.error(
        "Logout error:",
        error.response?.data || error,
      );

      toast.error(
        error.response?.data?.message ||
          "Could not sign out",
      );
    }
  };

  return (
    <DashboardShell
      role="teacher"
      user={userData}
      onLogout={logout}
    >
      {/* ----------------------------------------------- */}
      {/* HEADER */}
      {/* ----------------------------------------------- */}

      <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="mb-2 text-sm font-medium text-indigo-300">
            Good to see you
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Your teaching workspace
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            Monitor student work, keep batches on track, and
            review submissions from one focused place.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() =>
              navigate("/teacher/dashboard/createPaper")
            }
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500"
          >
            <BookOpenCheck size={17} />
            Create assessment
          </button>

          <button
            onClick={() =>
              navigate("/teacher/dashboard/batch")
            }
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-green-400 px-4 py-2.5 text-sm font-semibold text-black shadow-lg shadow-indigo-500/20 hover:bg-green-300"
          >
            <Plus size={17} />
            New batch
          </button>
        </div>
      </section>

      {/* ----------------------------------------------- */}
      {/* STATS */}
      {/* ----------------------------------------------- */}

      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active batches"
          value={batches.length}
          icon={FolderKanban}
          hint="Your current cohorts"
        />

        <StatCard
          label="Students reached"
          value={stats.students}
          icon={UsersRound}
          tone="emerald"
          hint="Based on submissions"
        />

        <StatCard
          label="Awaiting review"
          value={stats.pending}
          icon={ClipboardCheck}
          tone="amber"
          hint="Projects needing action"
        />

        <StatCard
          label="Approved work"
          value={stats.approved}
          icon={BookOpenCheck}
          tone="rose"
          hint={`${stats.total} submissions total`}
        />
      </section>

      {/* ----------------------------------------------- */}
      {/* MAIN CONTENT */}
      {/* ----------------------------------------------- */}

      <section className="mt-8 grid gap-6 xl:grid-cols-[1.6fr_.9fr]">
        {/* --------------------------------------------- */}
        {/* BATCH MANAGEMENT */}
        {/* --------------------------------------------- */}

        <div className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5 md:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Batch management
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Search and open your teaching cohorts.
              </p>
            </div>

            <label className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/40 px-3 py-2 text-slate-400">
              <Search size={16} />

              <input
                value={query}
                onChange={(event) =>
                  setQuery(event.target.value)
                }
                placeholder="Search batches"
                className="w-40 bg-transparent text-sm outline-none placeholder:text-slate-600"
              />
            </label>
          </div>

          <div className="mt-5 space-y-3">
            {filteredBatches.length ? (
              filteredBatches.map((batch) => (
                <article
                  key={batch._id}
                  className="group flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-950/35 p-4 transition hover:border-slate-700 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-indigo-500/15 text-indigo-300">
                        <FolderKanban size={17} />
                      </span>

                      <div className="min-w-0">
                        <h3 className="truncate font-medium text-slate-100">
                          {batch.title}
                        </h3>

                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {batch.description ||
                            "No batch description"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-400">
                      <span className="rounded-md bg-slate-800 px-2 py-1">
                        Join code:{" "}
                        <strong className="font-medium text-slate-200">
                          {batch.inviteCode}
                        </strong>
                      </span>

                      <span className="rounded-md bg-slate-800 px-2 py-1">
                        Due{" "}
                        {batch.deadline
                          ? new Date(
                              batch.deadline,
                            ).toLocaleDateString()
                          : "not set"}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      navigate(
                        `/teacher/dashboard/batch/${batch._id}/view-submissions`,
                      )
                    }
                    className="inline-flex shrink-0 items-center justify-center gap-1 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:border-indigo-400 hover:text-indigo-200"
                  >
                    Review
                    <ArrowUpRight size={15} />
                  </button>
                </article>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-slate-700 py-12 text-center text-sm text-slate-500">
                No batches match this search.
              </div>
            )}
          </div>
        </div>

        {/* --------------------------------------------- */}
        {/* REVIEW QUEUE */}
        {/* --------------------------------------------- */}

        <div className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5 md:p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Review queue
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Projects waiting for your review.
              </p>
            </div>

            {stats.pending > 0 && (
              <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-300">
                {stats.pending} pending
              </span>
            )}
          </div>

          <div className="mt-5 space-y-3">
            {loading ? (
              <div className="py-10 text-center text-sm text-slate-500">
                Loading submissions...
              </div>
            ) : reviewQueue.length ? (
              reviewQueue.map((item) => (
                <button
                  key={item.projectId}
                  onClick={() =>
                    navigate(
                      `/project/${item.projectId}`,
                    )
                  }
                  className="flex w-full items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/35 p-3 text-left hover:border-slate-700"
                >
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 text-sm font-semibold text-slate-300">
                    {item.studentName?.[0] || "?"}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-200">
                      {item.projectTitle}
                    </p>

                    <p className="truncate text-xs text-slate-500">
                      {item.studentName || "Student"}
                    </p>
                  </div>

                  <StatusBadge status={item.status} />
                </button>
              ))
            ) : (
              <div className="py-10 text-center">
                <ClipboardCheck
                  size={28}
                  className="mx-auto text-slate-700"
                />

                <p className="mt-3 text-sm text-slate-500">
                  No projects waiting for review.
                </p>

                <p className="mt-1 text-xs text-slate-600">
                  Approved and rejected projects won't appear
                  here.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </DashboardShell>
  );
}