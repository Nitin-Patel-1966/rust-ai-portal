export default function Section({ id, eyebrow, title, intro, children, className = "" }) {
  return (
    <section id={id} className={`scroll-mt-20 px-6 py-20 ${className}`}>
      <div className="mx-auto max-w-6xl">
        {eyebrow && (
          <p className="font-mono text-sm uppercase tracking-widest text-rust-400">{eyebrow}</p>
        )}
        <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {intro && <p className="mt-4 max-w-3xl text-lg text-stone-400">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
