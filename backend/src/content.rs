//! All portal content, derived from the reference transcript (Transcript.txt).
//! Served as JSON by the Axum API so the React frontend stays data-driven.

use serde::Serialize;

#[derive(Serialize, Clone)]
pub struct Stat {
    pub value: &'static str,
    pub label: &'static str,
    pub detail: &'static str,
}

#[derive(Serialize, Clone)]
pub struct Adopter {
    pub name: &'static str,
    pub product: &'static str,
    pub headline: &'static str,
}

#[derive(Serialize, Clone)]
pub struct TimelineEvent {
    pub year: &'static str,
    pub title: &'static str,
    pub description: &'static str,
}

#[derive(Serialize, Clone)]
pub struct MemoryModel {
    pub name: &'static str,
    pub languages: &'static str,
    pub how_it_works: &'static str,
    pub downside: &'static str,
    pub verdict: &'static str,
}

#[derive(Serialize, Clone)]
pub struct Metric {
    pub label: &'static str,
    pub before: f64,
    pub after: f64,
    pub unit: &'static str,
    pub before_label: &'static str,
    pub after_label: &'static str,
}

#[derive(Serialize, Clone)]
pub struct CaseStudy {
    pub id: &'static str,
    pub company: &'static str,
    pub title: &'static str,
    pub problem: &'static str,
    pub solution: &'static str,
    pub outcome: &'static str,
    pub metrics: Vec<Metric>,
    pub highlight_value: &'static str,
    pub highlight_label: &'static str,
}

#[derive(Serialize, Clone)]
pub struct Benefit {
    pub title: &'static str,
    pub description: &'static str,
    pub icon: &'static str,
}

#[derive(Serialize, Clone)]
pub struct PythonLib {
    pub name: &'static str,
    pub role: &'static str,
    pub rust_part: &'static str,
}

#[derive(Serialize, Clone)]
pub struct Portal {
    pub hero: Hero,
    pub stats: Vec<Stat>,
    pub adopters: Vec<Adopter>,
    pub timeline: Vec<TimelineEvent>,
    pub memory_models: Vec<MemoryModel>,
    pub safety_data: Vec<Metric>,
    pub case_studies: Vec<CaseStudy>,
    pub benefits: Vec<Benefit>,
    pub python_libs: Vec<PythonLib>,
    pub takeaways: Vec<&'static str>,
}

#[derive(Serialize, Clone)]
pub struct Hero {
    pub quote: &'static str,
    pub reply: &'static str,
    pub title: &'static str,
    pub subtitle: &'static str,
}

pub fn portal() -> Portal {
    Portal {
        hero: Hero {
            quote: "AGI will be built in Python. Let that sink in.",
            reply: "Rust.",
            title: "Why AI providers are moving to Rust",
            subtitle: "From GitHub to OpenAI, xAI and Anthropic, the teams building the tools around AI models keep rewriting them in Rust. Here is why, and why the Python you already use runs on Rust underneath.",
        },
        stats: vec![
            Stat { value: "5.25s → 292ms", label: "Copilot session start", detail: "GitHub's Copilot runtime after the Rust rewrite" },
            Stat { value: "97%", label: "OpenAI Codex is Rust", detail: "The Codex CLI dropped its Node dependency" },
            Stat { value: "~70%", label: "Security bugs are memory bugs", detail: "Reported by both Microsoft (2019) and Chrome" },
            Stat { value: "1000×", label: "Fewer memory bugs per line", detail: "Google's Rust vs Android C/C++" },
        ],
        adopters: vec![
            Adopter { name: "xAI", product: "Core codebase", headline: "Elon Musk wrote that xAI's code is mostly Rust" },
            Adopter { name: "GitHub", product: "Copilot runtime", headline: "Rewrote the runtime behind Copilot in Rust" },
            Adopter { name: "OpenAI", product: "Codex CLI", headline: "Codex is now 97% Rust" },
            Adopter { name: "Anthropic", product: "Claude Code (via Bun)", headline: "Bun, the runtime Claude Code runs on, moved from Zig to Rust" },
            Adopter { name: "Google", product: "Android", headline: "Writes new Android code in Rust instead of C" },
            Adopter { name: "Discord", product: "Backend services", headline: "Replaced a Go service and its GC spikes with Rust" },
        ],
        timeline: vec![
            TimelineEvent { year: "2006", title: "A broken elevator", description: "Mozilla programmer Graydon Hoare comes home to his 21st-floor Vancouver apartment to find the lift's software has crashed again. He starts writing a new language in his spare time: Rust." },
            TimelineEvent { year: "2015", title: "Rust 1.0", description: "Rust 1.0 is released in May 2015." },
            TimelineEvent { year: "2019", title: "The 70% problem", description: "Microsoft says about 70% of the security bugs it assigned a CVE were memory safety bugs. 76% of Android security bugs are memory bugs." },
            TimelineEvent { year: "2023", title: "\"Rust.\"", description: "Someone tweets \"AGI will be built in Python.\" Elon Musk replies with one word: Rust." },
            TimelineEvent { year: "2025", title: "Most admired", description: "72% of Rust users say they want to keep using it, and Cargo is the most admired tool in its category in the Stack Overflow survey." },
            TimelineEvent { year: "Now", title: "The AI tooling migration", description: "GitHub rewrites Copilot's runtime, OpenAI's Codex reaches 97% Rust, Bun moves from Zig to Rust, and NVIDIA announces a way to write GPU kernels in Rust." },
        ],
        memory_models: vec![
            MemoryModel {
                name: "Manual memory",
                languages: "C, C++",
                how_it_works: "You allocate and free memory by hand.",
                downside: "People make mistakes: use-after-free, double free, or forgetting to free at all. That is where most security bugs come from.",
                verdict: "Fast, but unsafe",
            },
            MemoryModel {
                name: "Garbage collector",
                languages: "Python, Node, Go, Java",
                how_it_works: "A collector runs in the background and cleans up for you.",
                downside: "It pauses your program at moments you don't choose. Discord's Go service saw latency and CPU spikes roughly every 2 minutes.",
                verdict: "Safe, but unpredictable",
            },
            MemoryModel {
                name: "Ownership",
                languages: "Rust",
                how_it_works: "Every piece of memory has exactly one owner. When the owner is done, the memory is freed right there. The compiler checks the rules before the program can run.",
                downside: "You have to satisfy the compiler, but it points to the exact line and suggests a fix.",
                verdict: "Fast and safe",
            },
        ],
        safety_data: vec![
            Metric { label: "Android security bugs that are memory bugs", before: 76.0, after: 20.0, unit: "%", before_label: "2019", after_label: "Last year (below)" },
        ],
        case_studies: vec![
            CaseStudy {
                id: "copilot",
                company: "GitHub",
                title: "Copilot runtime: from TypeScript to Rust",
                problem: "The old runtime was TypeScript. Every app using Copilot through GitHub's SDK started its own Node process, using about 100 MB of memory before doing anything.",
                solution: "Rust compiles to one native file with no Node runtime to install. Apps load it directly into their own process and call it like a plug-in, with no second program and no message passing.",
                outcome: "Starting a session and getting a reply dropped from 5.25 seconds to 292 milliseconds. About 430,000 lines of TypeScript became 832,000 lines of Rust plus about 470,000 lines of tests, in about 14½ weeks, mostly written by Copilot's own agents.",
                metrics: vec![
                    Metric { label: "Session start + first reply", before: 5250.0, after: 292.0, unit: "ms", before_label: "TypeScript", after_label: "Rust" },
                ],
                highlight_value: "",
                highlight_label: "",
            },
            CaseStudy {
                id: "codex",
                company: "OpenAI",
                title: "Codex CLI drops Node",
                problem: "Requiring Node 22 or newer blocked some users, and there were obvious performance issues.",
                solution: "Rewrite the CLI in Rust and ship a single native binary.",
                outcome: "Codex is now 97% Rust.",
                metrics: vec![],
                highlight_value: "97%",
                highlight_label: "of the Codex codebase is now Rust",
            },
            CaseStudy {
                id: "discord",
                company: "Discord",
                title: "No more garbage collector spikes",
                problem: "A Go service showed latency and CPU spikes roughly every 2 minutes from the garbage collector, something the team could not control.",
                solution: "Rewrite the service in Rust, where memory is freed deterministically by its owner.",
                outcome: "The Rust version had no latency spikes at all.",
                metrics: vec![],
                highlight_value: "0",
                highlight_label: "latency spikes after the Rust rewrite",
            },
            CaseStudy {
                id: "android",
                company: "Google",
                title: "Android memory safety",
                problem: "In 2019, 76% of Android security bugs were memory bugs.",
                solution: "Write new Android code in Rust instead of C.",
                outcome: "Memory bugs fell below 20% of security bugs for the first time. Rust code has about 1000× fewer memory bugs per line, Rust changes are rolled back about 4× less often, and they spend about 25% less time in code review.",
                metrics: vec![
                    Metric { label: "Memory bugs as % of security bugs", before: 76.0, after: 20.0, unit: "%", before_label: "2019", after_label: "Last year" },
                ],
                highlight_value: "",
                highlight_label: "",
            },
        ],
        benefits: vec![
            Benefit { icon: "shield", title: "Memory safety without a GC", description: "Ownership frees memory exactly when it is no longer needed. No manual bugs, no background pauses." },
            Benefit { icon: "bolt", title: "Native speed, single binary", description: "Compiles to one native file. No runtime to install, and it can be loaded in-process like a plug-in." },
            Benefit { icon: "bot", title: "A compiler AI agents can learn from", description: "When an agent writes broken Rust, the compiler names the line and what failed, so the agent fixes it and retries. Ownership rules caused only about 1.7% of the compile errors in GitHub's port." },
            Benefit { icon: "box", title: "Cargo", description: "One tool to build, test and add packages. The most admired tool in its category in the 2025 Stack Overflow survey." },
            Benefit { icon: "heart", title: "Developers love it", description: "Voted most admired language for years. 72% of users in 2025 want to keep using it." },
            Benefit { icon: "check", title: "Safer changes", description: "At Google, Rust changes are rolled back about 4× less often than C++ changes and spend about 25% less time in review." },
        ],
        python_libs: vec![
            PythonLib { name: "tokenizers", role: "Hugging Face tokenization", rust_part: "One 9.6 MB compiled file, written in Rust" },
            PythonLib { name: "tiktoken", role: "OpenAI tokenizer", rust_part: "Rust core" },
            PythonLib { name: "pydantic", role: "Data validation", rust_part: "Rust core since v2" },
            PythonLib { name: "uv", role: "Fast replacement for pip", rust_part: "Written in Rust" },
        ],
        takeaways: vec![
            "If you write Python for AI, you don't need to switch: more and more of what you pip install already runs on Rust.",
            "If you build tools around a model, like a CLI or an agent harness, Rust is where GitHub, OpenAI, xAI and Anthropic are moving.",
            "GPU kernels are still mostly CUDA C++, but NVIDIA has announced a (not yet production-ready) way to write them in Rust.",
        ],
    }
}
