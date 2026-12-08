import Section from "./Section.jsx";

export default function Adopters({ adopters }) {
  return (
    <Section
      id="who"
      eyebrow="Who is moving"
      title="The teams building AI tools are rewriting them in Rust"
      intro="Not just hobby projects: the runtimes and CLIs behind the biggest AI coding tools."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {adopters.map((a) => (
          <div key={a.name} className="rounded-xl border border-stone-800 bg-stone-900/50 p-6">
            <div className="flex items-baseline justify-between">
              <h3 className="text-xl font-bold">{a.name}</h3>
              <span className="rounded-full bg-stone-800 px-2.5 py-0.5 text-xs text-stone-400">
                {a.product}
              </span>
            </div>
            <p className="mt-3 text-stone-400">{a.headline}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
