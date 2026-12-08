import { useState } from "react";
import Section from "./Section.jsx";

const broken = `fn main() {
    let prompt = String::from("Explain ownership");
    let reply = send_to_model(prompt); // ownership moves here

    println!("{prompt}");              // use after move!
}`;

const fixed = `fn main() {
    let prompt = String::from("Explain ownership");
    let reply = send_to_model(&prompt); // borrow instead

    println!("{prompt}");               // still valid
}   // prompt is freed right here, no GC needed`;

const error = `error[E0382]: borrow of moved value: \`prompt\`
 --> src/main.rs:5:16
  |
2 |     let prompt = String::from("Explain ownership");
  |         ------ move occurs because \`prompt\` has type \`String\`
3 |     let reply = send_to_model(prompt);
  |                               ------ value moved here
4 |
5 |     println!("{prompt}");
  |                ^^^^^^^^ value borrowed here after move
  |
help: consider borrowing \`prompt\` instead of moving it
  |
3 |     let reply = send_to_model(&prompt);
  |                               +`;

export default function OwnershipDemo() {
  const [step, setStep] = useState("broken"); // broken | compiled | fixed

  return (
    <Section
      eyebrow="Try it"
      title="The compiler catches it before it runs"
      intro="Hand a value off and then try to use it, and the program won't build. The compiler points to the exact line and suggests a fix. That feedback loop is also what lets AI agents write Rust: GitHub's agents fix, recompile and retry."
      className="bg-stone-900/30"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-stone-800 bg-stone-950">
          <div className="flex items-center gap-2 border-b border-stone-800 px-4 py-2">
            <span className="h-3 w-3 rounded-full bg-red-500/70" />
            <span className="h-3 w-3 rounded-full bg-amber-500/70" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/70" />
            <span className="ml-2 font-mono text-xs text-stone-500">src/main.rs</span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-stone-300">
            {step === "fixed" ? fixed : broken}
          </pre>
        </div>

        <div className="flex flex-col overflow-hidden rounded-xl border border-stone-800 bg-stone-950">
          <div className="border-b border-stone-800 px-4 py-2 font-mono text-xs text-stone-500">
            $ cargo build
          </div>
          <pre className="flex-1 overflow-x-auto p-4 font-mono text-sm leading-relaxed">
            {step === "broken" && <span className="text-stone-600">Press "Compile" to run cargo build…</span>}
            {step === "compiled" && <span className="text-red-300">{error}</span>}
            {step === "fixed" && (
              <span className="text-emerald-300">
                {"   Compiling portal v0.1.0\n    Finished `dev` profile in 0.42s\n\n✓ No memory bugs. No garbage collector."}
              </span>
            )}
          </pre>
          <div className="flex gap-3 border-t border-stone-800 p-3">
            <button
              onClick={() => setStep("compiled")}
              disabled={step !== "broken"}
              className="rounded-md bg-rust-500 px-4 py-2 text-sm font-semibold text-stone-950 transition hover:bg-rust-400 disabled:opacity-40"
            >
              Compile
            </button>
            <button
              onClick={() => setStep("fixed")}
              disabled={step !== "compiled"}
              className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-semibold text-stone-950 transition hover:bg-emerald-400 disabled:opacity-40"
            >
              Apply suggested fix
            </button>
            <button
              onClick={() => setStep("broken")}
              className="ml-auto rounded-md border border-stone-700 px-4 py-2 text-sm text-stone-300 hover:bg-stone-800"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
