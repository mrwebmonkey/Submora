import {
  Bell,
  BookOpenCheck,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Sun,
  UsersRound,
  X,
} from "lucide-react";
import { useState } from "react";
import { createElement } from "react";

const studentLinks = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "My projects", icon: FolderKanban },
  { label: "Assessments", icon: BookOpenCheck },
];

const teacherLinks = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Batches", icon: UsersRound },
  { label: "Assessments", icon: BookOpenCheck },
];

export default function DashboardShell({ role, user, onLogout, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const links = role === "teacher" ? teacherLinks : studentLinks;

  return (
    <div
      className={
        dark
          ? "app-shell min-h-screen bg-black text-slate-100"
          : "app-shell min-h-screen bg-slate-50 text-slate-900"
      }
    >
      <aside
        className={`dashboard-sidebar ${menuOpen ? "is-open" : ""} ${dark ? "border-slate-800 bg-black" : "border-slate-200 bg-white"}`}
      >
        <div className="flex items-center justify-between px-5 py-6">
          <div className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="text-2xl">
              [S]<span className="text-indigo-400"> Submora</span>
            </span>
          </div>
          <button onClick={() => setMenuOpen(false)} className="md:hidden">
            <X size={20} />
          </button>
        </div>
        <div className="px-3 py-3">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Workspace
          </p>
          {links.map(({ label, icon }, index) => (
            <button
              key={label}
              className={`mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${index === 0 ? "bg-indigo-500/15 text-indigo-300" : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100"}`}
            >
              {createElement(icon, { size: 18 })} {label}
            </button>
          ))}
        </div>
        <div className="mt-auto border-t border-slate-800 p-3">
          <button
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-300"
          >
            <LogOut size={18} /> Sign out
          </button>
        </div>
      </aside>
      {menuOpen && (
        <button
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/60 md:hidden"
        />
      )}

      <main className="dashboard-main min-h-screen">
        <header
          className={`sticky top-0 z-20 flex h-20 items-center justify-between border-b px-5 backdrop-blur-xl md:px-8 ${dark ? "border-slate-800/80 bg-[#080b12]/85" : "border-slate-200 bg-slate-50/85"}`}
        >
          <button
            onClick={() => setMenuOpen(true)}
            className="rounded-lg p-2 md:hidden"
          >
            <Menu size={21} />
          </button>
          <div className="hidden md:block">
            <p className="text-sm text-slate-500">
              {role === "teacher" ? "Teacher workspace" : "Student workspace"}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-3">
            {/* <button
              aria-label="Toggle color mode"
              onClick={() => setDark(!dark)}
              className={`rounded-xl border p-2.5 ${dark ? "border-slate-700 text-slate-400 hover:text-white" : "border-slate-200 text-slate-500"}`}
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            
            <button
              aria-label="Notifications"
              className={`relative rounded-xl border p-2.5 ${dark ? "border-slate-700 text-slate-400" : "border-slate-200 text-slate-500"}`}
            >
              <Bell size={17} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-indigo-400" />
            </button> */}
            <div className="hidden items-center gap-2 pl-1 sm:flex">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-indigo-400 to-violet-600 text-sm font-semibold text-white">
                {user?.fullname?.[0]?.toUpperCase() || "?"}
              </div>
              <div className="max-w-32">
                <p className="truncate text-sm font-medium">
                  {user?.fullname || "Loading…"}
                </p>
                <p className="truncate text-xs text-slate-500">{role}</p>
              </div>
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-7xl px-5 py-7 md:px-8 md:py-9">
          {children}
        </div>
      </main>
    </div>
  );
}
