import { useState } from "react";
import Section from "./Section.jsx";

function fmt(v, unit) {
  if (unit === "ms" && v >= 1000) return `${(v / 1000).toFixed(2)} s`;
  return `${v}${unit === "%" ? "%" : ` ${unit}`}`;
}

function MetricBars({ m }) {
  const max = Math.max(m.before, m.after) || 1;
  const rows = [
    { label: m.before_label, value: m.before, color: "bg-stone-500" },
    { label: m.after_label, value: m.after, color: "bg-rust-500" },
  ];
  return (
    <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-5">
      <p className="text-sm font-medium text-stone-300">{m.label}</p>
      <div className="mt-4 space-y-3">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center gap-3">
            <span className="w-28 shrink-0 text-sm text-stone-500">{r.label}</span>
            <div className="h-7 flex-1 overflow-hidden rounded bg-stone-800/60">
              <div
                className={`h-full rounded ${r.color} transition-all duration-700`}
                style={{ width: `${Math.max((r.value / max) * 100, 1.5)}%` }}
              />
            </div>
            <span className="w-20 shrink-0 text-right font-mono text-sm">{fmt(r.value, m.unit)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CaseStudies({ studies }) {
  const [active, setActive] = useState(studies[0]?.id);
  const s = studies.find((x) => x.id === active) ?? studies[0];

  return (
    <Section
      id="cases"
      eyebrow="Case studies"
      title="What the rewrites actually delivered"
    >
      <div className="flex flex-wrap gap-2">
        {studies.map((x) => (
          <button
            key={x.id}
            onClick={() => setActive(x.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              x.id === s.id
                ? "bg-rust-500 text-stone-950"
                : "border border-stone-700 text-stone-300 hover:border-rust-500/60"
            }`}
          >
            {x.company}
          </button>
        ))}
      </div>

      <div key={s.id} className="mt-8 grid gap-8 rounded-2xl border border-stone-800 bg-stone-900/50 p-6 sm:p-8 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-3">
          <h3 className="text-2xl font-bold">{s.title}</h3>
          {[
            ["Problem", s.problem, "text-red-300"],
            ["Solution", s.solution, "text-amber-300"],
            ["Outcome", s.outcome, "text-emerald-300"],
          ].map(([label, text, color]) => (
            <div key={label}>
              <p className={`font-mono text-xs uppercase tracking-widest ${color}`}>{label}</p>
              <p className="mt-1 text-stone-300">{text}</p>
            </div>
          ))}
        </div>
        <div className="space-y-4 lg:col-span-2">
          {s.metrics.length > 0 ? (
            s.metrics.map((m) => <MetricBars key={m.label} m={m} />)
          ) : (
            <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-stone-700 p-6 text-center">
              <div>
                <p className="font-mono text-5xl font-bold text-emerald-300">{s.highlight_value}</p>
                <p className="mt-2 text-stone-400">{s.highlight_label}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
