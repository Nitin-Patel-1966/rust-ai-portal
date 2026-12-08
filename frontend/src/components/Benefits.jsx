import Section from "./Section.jsx";

const icons = { shield: "🛡️", bolt: "⚡", bot: "🤖", box: "📦", heart: "🧡", check: "✅" };

export default function Benefits({ benefits }) {
  return (
    <Section
      id="why"
      eyebrow="Why Rust"
      title="Six reasons AI teams pick Rust"
      className="bg-stone-900/30"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b) => (
          <div
            key={b.title}
            className="group rounded-xl border border-stone-800 bg-stone-950/60 p-6 transition hover:-translate-y-1 hover:border-rust-500/50"
          >
            <span className="text-3xl">{icons[b.icon]}</span>
            <h3 className="mt-4 text-lg font-semibold group-hover:text-rust-300">{b.title}</h3>
            <p className="mt-2 text-sm text-stone-400">{b.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-rust-500/30 bg-rust-500/5 p-6 sm:p-8">
        <h3 className="text-xl font-bold">GitHub's agent-written port, by the numbers</h3>
        <div className="mt-6 grid gap-6 text-center sm:grid-cols-4">
          {[
            ["430K", "lines of TypeScript in"],
            ["832K", "lines of Rust out"],
            ["470K", "lines of tests"],
            ["14½ wks", "mostly written by Copilot's agents"],
          ].map(([v, l]) => (
            <div key={l}>
              <p className="font-mono text-3xl font-bold text-rust-300">{v}</p>
              <p className="mt-1 text-sm text-stone-400">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
