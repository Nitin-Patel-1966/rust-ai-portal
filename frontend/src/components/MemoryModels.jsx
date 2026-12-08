import Section from "./Section.jsx";

const accent = {
  "Fast, but unsafe": "border-red-500/40 text-red-300",
  "Safe, but unpredictable": "border-amber-500/40 text-amber-300",
  "Fast and safe": "border-emerald-500/40 text-emerald-300",
};

export default function MemoryModels({ models }) {
  return (
    <Section
      id="memory"
      eyebrow="The root cause"
      title="Three ways to manage memory"
      intro="About 70% of the security bugs at Microsoft and in Chrome came from memory handling. Every program has to give memory back when it's done with it; the question is how."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {models.map((m) => {
          const isRust = m.name === "Ownership";
          return (
            <div
              key={m.name}
              className={`flex flex-col rounded-2xl border p-6 ${
                isRust
                  ? "border-rust-500/60 bg-gradient-to-b from-rust-500/10 to-stone-900/50 shadow-lg shadow-rust-900/20"
                  : "border-stone-800 bg-stone-900/50"
              }`}
            >
              <p className="font-mono text-xs text-stone-500">{m.languages}</p>
              <h3 className="mt-1 text-xl font-bold">{m.name}</h3>
              <p className="mt-4 text-stone-300">{m.how_it_works}</p>
              <p className="mt-3 flex-1 text-sm text-stone-500">{m.downside}</p>
              <span
                className={`mt-6 self-start rounded-full border px-3 py-1 text-sm font-medium ${accent[m.verdict]}`}
              >
                {m.verdict}
              </span>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
