import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FolderKanban,
  GraduationCap,
  MessageSquareText,
  SearchCheck,
  Send,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Aurora from "../components/background/Aurora";

const HomePage = () => {
  const navigate = useNavigate();
  const [isStudent, setIsStudent] = useState(true);

  const features = [
    {
      icon: Send,
      title: "Easy Project Submission",
      description:
        "Submit your project with descriptions, tech stack, screenshots, live demos, and repository links.",
    },
    {
      icon: ClipboardCheck,
      title: "Teacher Review",
      description:
        "Teachers can review student projects and approve or reject submissions from one workspace.",
    },
    {
      icon: MessageSquareText,
      title: "Meaningful Feedback",
      description:
        "Students receive clear feedback explaining what they did well and what needs improvement.",
    },
    {
      icon: FolderKanban,
      title: "Organized Batches",
      description:
        "Teachers can create batches and manage project submissions from different student groups.",
    },
    {
      icon: SearchCheck,
      title: "Submission Tracking",
      description:
        "Track pending, approved, and rejected projects without losing sight of what needs attention.",
    },
    {
      icon: Users,
      title: "Student & Teacher Roles",
      description:
        "Dedicated experiences for students and teachers keep the workflow simple and focused.",
    },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#070708] text-white">
      {/* =========================================================
          BACKGROUND
      ========================================================= */}

      <div className="pointer-events-none fixed inset-0">
        <Aurora
          colorStops={["#7CFF67", "#8B5CF6", "#312E81"]}
          blend={0.03}
          amplitude={0.4}
          speed={0.55}
        />
      </div>

      <div className="pointer-events-none fixed inset-0 bg-[#070708]/75" />

      <div
        className="pointer-events-none fixed inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* =========================================================
    FIXED NAVBAR
========================================================= */}

      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.06] bg-[#070708]/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          {/* Logo */}
          <button
            onClick={() => navigate("/")}
            className="group flex items-center gap-2.5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-sm font-black text-lime-300 transition group-hover:border-lime-300/30 group-hover:bg-lime-300/10">
              S
            </div>

            <span className="text-base font-semibold tracking-tight text-white">
              Submora
            </span>
          </button>

          {/* Right navigation */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => navigate("/student/auth")}
              className="hidden rounded-lg px-3 py-2 text-xs text-slate-400 transition hover:bg-white/5 hover:text-white sm:block"
            >
              Student
            </button>

            <button
              onClick={() => navigate("/teacher/auth")}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
            >
              Teacher
            </button>
          </div>
        </div>
      </nav>

      {/* =========================================================
          HERO
      ========================================================= */}

      <main className="relative z-10 mx-auto max-w-6xl px-5">
        <section className="flex flex-col items-center pt-14 text-center md:pt-20">
          {/* Heading */}

          <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl md:text-[54px]">
            Submit your work.
            <span className="block bg-gradient-to-r from-lime-300 via-green-300 to-indigo-300 bg-clip-text text-transparent">
              Get it reviewed.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-6 text-slate-400 md:text-[15px]">
            Submora gives students a simple place to submit projects and
            teachers a focused workspace to review, evaluate, and provide
            meaningful feedback.
          </p>

          {/* Role selector */}

          <div className="mt-7 flex rounded-xl border border-white/10 bg-black/30 p-1 backdrop-blur-xl">
            <button
              onClick={() => setIsStudent(true)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-all ${
                isStudent
                  ? "bg-white text-black shadow-lg"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <User size={14} />
              Student
            </button>

            <button
              onClick={() => setIsStudent(false)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-all ${
                !isStudent
                  ? "bg-white text-black shadow-lg"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <GraduationCap size={14} />
              Teacher
            </button>
          </div>

          {/* CTA */}

          <div className="mt-4 flex flex-col items-center gap-2.5 sm:flex-row">
            <button
              onClick={() =>
                navigate(isStudent ? "/student/auth" : "/teacher/auth")
              }
              className="group inline-flex items-center gap-2 rounded-lg bg-lime-300 px-5 py-2.5 text-xs font-bold text-black shadow-[0_0_30px_rgba(163,230,53,0.1)] transition hover:bg-lime-200 hover:shadow-[0_0_35px_rgba(163,230,53,0.18)]"
            >
              {isStudent ? "Start submitting" : "Open teacher workspace"}

              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

            <button
              onClick={() =>
                navigate(isStudent ? "/student/auth" : "/teacher/auth")
              }
              className="rounded-lg border border-white/10 bg-white/[0.03] px-5 py-2.5 text-xs font-medium text-slate-400 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
            >
              {isStudent ? "Already have an account?" : "Sign in"}
            </button>
          </div>
        </section>

        {/* =========================================================
            PRODUCT PREVIEW
        ========================================================= */}

        <section className="mx-auto mt-12 max-w-4xl">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0f]/90 shadow-2xl shadow-black/40 backdrop-blur-xl">
            {/* Browser header */}

            <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-400/60" />
                <span className="h-2 w-2 rounded-full bg-yellow-400/60" />
                <span className="h-2 w-2 rounded-full bg-green-400/60" />
              </div>

              <span className="text-[9px] text-slate-600">
                submora / dashboard
              </span>

              <div className="w-8" />
            </div>

            <div className="grid gap-3 p-3 sm:grid-cols-[0.9fr_1.4fr] sm:p-4">
              {/* Submission card */}

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 text-left">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime-300/10 text-lime-300">
                    <Send size={14} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold">Portfolio Website</p>

                    <p className="text-[9px] text-slate-500">Web Development</p>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="h-1.5 rounded-full bg-white/[0.06]">
                    <div className="h-1.5 w-[85%] rounded-full bg-lime-300/70" />
                  </div>

                  <div className="mt-1.5 flex justify-between text-[9px] text-slate-600">
                    <span>Submission progress</span>
                    <span>85%</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-1.5 rounded-lg border border-green-400/10 bg-green-400/[0.04] px-2.5 py-2">
                  <CheckCircle2 size={12} className="text-green-300" />

                  <span className="text-[9px] text-green-200">
                    Ready for review
                  </span>
                </div>
              </div>

              {/* Review card */}

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 text-left">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold">Project review</p>

                    <p className="mt-0.5 text-[9px] text-slate-500">
                      Submission #2048
                    </p>
                  </div>

                  <span className="rounded-full bg-amber-400/10 px-2 py-1 text-[8px] text-amber-300">
                    Pending
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-4 gap-2">
                  {[
                    {
                      icon: Send,
                      label: "Submit",
                    },
                    {
                      icon: ClipboardCheck,
                      label: "Review",
                    },
                    {
                      icon: MessageSquareText,
                      label: "Feedback",
                    },
                    {
                      icon: CheckCircle2,
                      label: "Result",
                    },
                  ].map((step, index) => {
                    const Icon = step.icon;

                    return (
                      <div
                        key={step.label}
                        className="flex flex-col items-center"
                      >
                        <div
                          className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                            index === 0
                              ? "bg-lime-300/10 text-lime-300"
                              : "bg-white/[0.05] text-slate-500"
                          }`}
                        >
                          <Icon size={12} />
                        </div>

                        <span className="mt-1.5 text-[8px] text-slate-600">
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-lg border border-indigo-400/10 bg-indigo-400/[0.04] p-2.5">
                  <p className="text-[9px] font-medium text-indigo-200">
                    Teacher feedback
                  </p>

                  <p className="mt-1 text-[9px] leading-4 text-slate-500">
                    Great implementation. Improve the documentation before the
                    final submission.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            FEATURES
        ========================================================= */}

        <section className="py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-lime-300">
              Everything in one place
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white md:text-3xl">
              Built around the project review workflow
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              From the first submission to the final review, Submora keeps
              students and teachers on the same page.
            </p>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-lime-300/15 hover:bg-white/[0.04]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.04] text-lime-300 transition group-hover:border-lime-300/20 group-hover:bg-lime-300/10">
                    <Icon size={16} />
                  </div>

                  <h3 className="mt-4 text-sm font-semibold text-slate-100">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* =========================================================
            HOW IT WORKS
        ========================================================= */}

        <section className="border-t border-white/[0.06] py-20">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-300">
              Simple workflow
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">
              From idea to evaluation
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "Submit",
                description:
                  "Students submit their project with all relevant details.",
              },
              {
                number: "02",
                title: "Review",
                description:
                  "Teachers review the project and inspect the submission.",
              },
              {
                number: "03",
                title: "Feedback",
                description:
                  "Teachers provide useful feedback and improvement suggestions.",
              },
              {
                number: "04",
                title: "Result",
                description:
                  "The project is approved or sent back for improvements.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
              >
                <span className="text-xs font-bold text-lime-300/70">
                  {step.number}
                </span>

                <h3 className="mt-3 text-sm font-semibold">{step.title}</h3>

                <p className="mt-2 text-xs leading-5 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* =========================================================
          FOOTER
      ========================================================= */}

      <footer className="relative z-10 border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-slate-600 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-[10px] font-bold text-lime-300">
              S
            </span>

            <span>Submora</span>
          </div>

          <p>Submit. Review. Improve.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
