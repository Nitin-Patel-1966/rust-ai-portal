import Section from "./Section.jsx";

export default function PythonLayer({ libs }) {
  return (
    <Section
      id="python"
      eyebrow="Where does that leave Python?"
      title="Python on top, Rust underneath"
      intro="Python is still the easiest way to write AI and data code. But more and more of the number crunching underneath is Rust. Python stays the developer interface; Rust does the hard work."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Layer diagram */}
        <div className="space-y-3">
          <div className="rounded-xl border border-sky-500/40 bg-sky-500/10 p-5">
            <p className="font-mono text-xs text-sky-300">YOUR CODE</p>
            <p className="mt-1 font-mono text-sm text-stone-200">
              import tiktoken, tokenizers, pydantic
            </p>
          </div>
          <div className="text-center text-stone-600">↓ calls into ↓</div>
          <div className="rounded-xl border border-rust-500/50 bg-rust-500/10 p-5">
            <p className="font-mono text-xs text-rust-300">COMPILED RUST CORE</p>
            <p className="mt-1 text-sm text-stone-300">Tokenizing, parsing, validation, dependency resolution</p>
          </div>
          <div className="text-center text-stone-600">↓ and next ↓</div>
          <div className="rounded-xl border border-dashed border-emerald-500/40 bg-emerald-500/5 p-5">
            <p className="font-mono text-xs text-emerald-300">GPU KERNELS</p>
            <p className="mt-1 text-sm text-stone-300">
              Still mostly CUDA C++, but NVIDIA announced a way to write kernels in Rust (not production-ready yet).
            </p>
          </div>
        </div>

        {/* Library table */}
        <div className="overflow-hidden rounded-xl border border-stone-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-900 text-stone-400">
              <tr>
                <th className="px-4 py-3 font-medium">Library</th>
                <th className="px-4 py-3 font-medium">What it does</th>
                <th className="px-4 py-3 font-medium">Rust inside</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800">
              {libs.map((l) => (
                <tr key={l.name} className="hover:bg-stone-900/50">
                  <td className="px-4 py-3 font-mono text-rust-300">{l.name}</td>
                  <td className="px-4 py-3 text-stone-300">{l.role}</td>
                  <td className="px-4 py-3 text-stone-400">{l.rust_part}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}
