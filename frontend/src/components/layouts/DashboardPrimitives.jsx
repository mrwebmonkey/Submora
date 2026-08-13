import { CheckCircle2, Clock3, XCircle } from "lucide-react";
import { createElement } from "react";

export function StatusBadge({ status = "Pending" }) {
  const config = {
    Approved: [
      "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
      CheckCircle2,
    ],
    Rejected: ["bg-rose-400/10 text-rose-300 ring-rose-400/20", XCircle],
    Pending: ["bg-amber-400/10 text-amber-200 ring-amber-400/20", Clock3],
  }[status] || ["bg-amber-400/10 text-amber-200 ring-amber-400/20", Clock3];
  const [classes, Icon] = config;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${classes}`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

export function StatCard({ label, value, icon: Icon, tone = "indigo", hint }) {
  const tones = {
    indigo: "bg-indigo-500/15 text-indigo-300",
    emerald: "bg-emerald-500/15 text-emerald-300",
    amber: "bg-amber-500/15 text-amber-200",
    rose: "bg-rose-500/15 text-rose-300",
  };
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
            {value}
          </p>
          {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
        </div>
        <span className={`rounded-xl p-2.5 ${tones[tone]}`}>
          {createElement(Icon, { size: 19 })}
        </span>
      </div>
    </div>
  );
}
