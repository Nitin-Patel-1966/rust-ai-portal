import { useEffect, useState } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Adopters from "./components/Adopters.jsx";
import Timeline from "./components/Timeline.jsx";
import MemoryModels from "./components/MemoryModels.jsx";
import OwnershipDemo from "./components/OwnershipDemo.jsx";
import CaseStudies from "./components/CaseStudies.jsx";
import Benefits from "./components/Benefits.jsx";
import PythonLayer from "./components/PythonLayer.jsx";
import Takeaways from "./components/Takeaways.jsx";

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/portal")
      .then((r) => {
        if (!r.ok) throw new Error(`API returned ${r.status}`);
        return r.json();
      })
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8 text-center">
        <div>
          <p className="text-2xl font-semibold text-rust-400">Could not reach the Axum API</p>
          <p className="mt-2 text-stone-400">{error}. Is the backend running on port 3000?</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-stone-700 border-t-rust-500" />
      </div>
    );
  }

  return (
    <>
      <Nav />
      <main>
        <Hero hero={data.hero} stats={data.stats} />
        <Adopters adopters={data.adopters} />
        <Timeline events={data.timeline} />
        <MemoryModels models={data.memory_models} />
        <OwnershipDemo />
        <CaseStudies studies={data.case_studies} />
        <Benefits benefits={data.benefits} />
        <PythonLayer libs={data.python_libs} />
        <Takeaways takeaways={data.takeaways} />
      </main>
      <footer className="border-t border-stone-800 py-8 text-center text-sm text-stone-500">
        Built with Axum, React and Tailwind CSS. Figures are as cited in the reference transcript.
      </footer>
    </>
  );
}
