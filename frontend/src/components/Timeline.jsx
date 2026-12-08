import Section from "./Section.jsx";

export default function Timeline({ events }) {
  return (
    <Section
      id="history"
      eyebrow="History"
      title="From a crashed elevator to AI infrastructure"
      className="bg-stone-900/30"
    >
      <ol className="relative ml-3 border-l border-stone-700">
        {events.map((e) => (
          <li key={e.year + e.title} className="mb-10 ml-8 last:mb-0">
            <span className="absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-2 border-stone-950 bg-rust-500" />
            <p className="font-mono text-sm text-rust-400">{e.year}</p>
            <h3 className="mt-1 text-lg font-semibold">{e.title}</h3>
            <p className="mt-1 max-w-3xl text-stone-400">{e.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
