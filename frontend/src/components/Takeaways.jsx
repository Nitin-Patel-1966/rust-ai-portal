import Section from "./Section.jsx";

export default function Takeaways({ takeaways }) {
  return (
    <Section eyebrow="Bottom line" title="What this means for you" className="bg-stone-900/30">
      <div className="grid gap-5 md:grid-cols-3">
        {takeaways.map((t, i) => (
          <div key={i} className="rounded-xl border border-stone-800 bg-stone-950/60 p-6">
            <p className="font-mono text-4xl font-bold text-rust-500/60">0{i + 1}</p>
            <p className="mt-3 text-stone-300">{t}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
