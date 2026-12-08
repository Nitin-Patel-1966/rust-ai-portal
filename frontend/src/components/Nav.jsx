import { useState } from "react";

const links = [
  ["who", "Who"],
  ["history", "History"],
  ["memory", "Memory"],
  ["cases", "Case studies"],
  ["why", "Why Rust"],
  ["python", "Python"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-stone-800/80 bg-stone-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-bold">
          <span className="text-2xl">🦀</span>
          <span>
            Rust<span className="text-rust-400">×</span>AI
          </span>
        </a>
        <ul className="hidden gap-6 text-sm text-stone-400 md:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="transition hover:text-rust-300">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="rounded-md border border-stone-700 px-3 py-1 text-sm md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {open && (
        <ul className="space-y-3 border-t border-stone-800 px-6 py-4 text-stone-300 md:hidden">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
