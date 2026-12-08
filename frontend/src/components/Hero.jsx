export default function Hero({ hero, stats }) {
  return (
    <section id="top" className="grid-bg relative overflow-hidden px-6 pb-20 pt-16 sm:pt-24">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-rust-600/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        {/* The 2023 exchange */}
        <div className="mx-auto max-w-xl space-y-3">
          <div className="rounded-2xl border border-stone-800 bg-stone-900/80 p-4">
            <p className="text-xs text-stone-500">@someone · 2023</p>
            <p className="mt-1 text-stone-200">{hero.quote}</p>
          </div>
          <div className="ml-10 rounded-2xl border border-rust-500/40 bg-rust-500/10 p-4">
            <p className="text-xs text-stone-500">Elon Musk replied</p>
            <p className="mt-1 text-2xl font-bold text-rust-300">{hero.reply}</p>
          </div>
        </div>

        <h1 className="mt-14 text-center text-4xl font-extrabold tracking-tight sm:text-6xl">
          Why <span className="text-rust-400">AI providers</span> are
          <br className="hidden sm:block" /> moving to Rust
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-stone-400">{hero.subtitle}</p>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-stone-800 bg-stone-900/60 p-5 transition hover:border-rust-500/50"
            >
              <p className="font-mono text-2xl font-bold text-rust-300">{s.value}</p>
              <p className="mt-2 font-semibold">{s.label}</p>
              <p className="mt-1 text-sm text-stone-500">{s.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
