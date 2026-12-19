import { useEffect, useRef, useState } from "react";
import { RotateCcw, Terminal as TerminalIcon } from "lucide-react";
import {
  EXPERIENCE_TIMELINE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "../../data/portfolioData";

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "projects",
  "skills",
  "experience",
  "contact",
  "clear",
];

function buildInitialEntries() {
  return [
    {
      id: 1,
      cmd: "whoami",
      lines: [
        `${PROFILE.fullName} (${PROFILE.shortName}) — ${PROFILE.role}`,
        `Base: ${PROFILE.location} | GitHub: @${PROFILE.githubHandle}`,
      ],
      tone: "default",
    },
    {
      id: 2,
      cmd: "cat focus.txt",
      lines: [
        "Full-stack web apps (React · Django · MySQL · TypeScript)",
        "M-Pesa Daraja integrations, REST APIs, and responsive UIs",
        'Type "help" or tap a command chip below to explore.',
      ],
      tone: "accent",
    },
  ];
}

function resolveCommand(rawInput) {
  const cleaned = rawInput.trim();
  const [verbRaw, ...args] = cleaned.split(/\s+/);
  const verb = (verbRaw || "").toLowerCase();
  const target = args.join(" ").toLowerCase();

  switch (verb) {
    case "help":
      return {
        tone: "default",
        lines: [
          "Available commands:",
          "  whoami       — Developer profile & availability",
          `  projects     — List shipped projects (${PROJECTS.length} entries)`,
          "  skills       — Core engineering & security stack",
          "  experience   — Attachment, degree & certifications",
          "  education    — Academic focus & core coursework",
          "  contact      — Ways to reach out",
          "  ls           — List virtual portfolio files",
          "  cat <file>   — Read about.md, focus.txt, or cv.pdf",
          "  date         — Current time in Nakuru (EAT)",
          "  clear        — Clear terminal history",
        ],
      };

    case "whoami":
      return {
        tone: "accent",
        lines: [
          `${PROFILE.fullName} ("${PROFILE.shortName}")`,
          PROFILE.role,
          `Status: ${PROFILE.availability}`,
          `Location: ${PROFILE.location} (EAT · UTC+3)`,
        ],
      };

    case "projects":
      return {
        tone: "default",
        lines: [
          `Showing ${PROJECTS.length} documented projects:`,
          ...PROJECTS.map(
            (p, idx) =>
              `  ${String(idx + 1).padStart(2, "0")}. ${p.title} [${p.category}] — ${p.subtitle}`
          ),
          "Tip: Scroll to #projects to inspect full case studies.",
        ],
      };

    case "skills":
      return {
        tone: "default",
        lines: SKILL_GROUPS.map(
          (group) =>
            `  ${group.category.padEnd(22, " ")} → ${group.items
              .map((i) => i.name)
              .join(", ")}`
        ),
      };

    case "experience":
      return {
        tone: "default",
        lines: EXPERIENCE_TIMELINE.map(
          (item) => `  [${item.period}] ${item.title} — ${item.org}`
        ),
      };

    case "education":
    return {
        tone: "default",
        lines: [
        "BSc Computer Science — Egerton University (4th Year, COMP 493)",
        "Bootcamp: eMobilis Technology Training Institute (Cohort 6 — Cipher)",
        "          3-month Web Development Bootcamp (Oct–Dec 2026, Completed)",
        "Coursework: Data Structures & Algorithms, Web Dev, OOP, Networks,",
        "            Operating Systems, Software Project Management.",
        ],
    };
    case "contact": {
      const contactLines = [
        `GitHub:   ${PROFILE.github}`,
        `Location: ${PROFILE.location} (${PROFILE.responseTime})`,
      ];
      if (PROFILE.email) contactLines.unshift(`Email:    ${PROFILE.email}`);
      if (PROFILE.whatsapp) contactLines.push(`WhatsApp: +${PROFILE.whatsapp}`);
      if (PROFILE.linkedin) contactLines.push(`LinkedIn: ${PROFILE.linkedin}`);
      contactLines.push("Tip: Use the Contact section form below to send a message.");
      return { tone: "accent", lines: contactLines };
    }

    case "ls":
      return {
        tone: "default",
        lines: ["about.md    focus.txt    projects/    skills.json    cv.pdf"],
      };

    case "cat":
      if (target === "about.md") {
        return { tone: "default", lines: [PROFILE.aboutBio] };
      }
      if (target === "focus.txt") {
        return {
          tone: "accent",
          lines: [
            "Full-stack web apps (React · Django · MySQL · TypeScript)",
            "M-Pesa Daraja integrations, REST APIs, and responsive UIs",
          ],
        };
      }
      if (target === "cv.pdf") {
        return {
          tone: "default",
          lines: [
            `Binary file: ${PROFILE.cvPath}`,
            'Use the "Download CV" button in the top navigation bar.',
          ],
        };
      }
      if (target === "skills.json") {
        return {
          tone: "default",
          lines: SKILL_GROUPS.map(
            (g) => `"${g.category}": [${g.items.map((i) => `"${i.name}"`).join(", ")}]`
          ),
        };
      }
      if (target === "projects" || target === "projects/") {
        return {
          tone: "warn",
          lines: ["cat: projects/: Is a directory. Try running 'projects'."],
        };
      }
      return {
        tone: "warn",
        lines: [
          target
            ? `cat: ${target}: No such file. Try 'ls' to see available files.`
            : "Usage: cat <filename>  (e.g. cat about.md)",
        ],
      };

    case "date": {
      const now = new Date().toLocaleString("en-KE", {
        timeZone: PROFILE.timezone,
        dateStyle: "full",
        timeStyle: "medium",
      });
      return { tone: "accent", lines: [`${now} (EAT · UTC+3)`] };
    }

    default:
      return {
        tone: "warn",
        lines: [
          `Command not found: "${verb}". Type "help" for available commands.`,
        ],
      };
  }
}

export default function Terminal() {
  const [entries, setEntries] = useState(buildInitialEntries);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState(["whoami", "cat focus.txt"]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const idRef = useRef(3);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = outputRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries]);

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    if (trimmed.toLowerCase() === "clear") {
      setEntries([]);
      setInput("");
      return;
    }

    const result = resolveCommand(trimmed);
    const nextId = idRef.current;
    idRef.current += 1;

    setEntries((prev) => [
      ...prev,
      { id: nextId, cmd: trimmed, lines: result.lines, tone: result.tone },
    ]);
    setInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const nextIdx =
        historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  const handleReset = () => {
    setEntries(buildInitialEntries());
    setHistory(["whoami", "cat focus.txt"]);
    setHistoryIndex(-1);
    setInput("");
  };

  const handleContainerClick = () => {
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus();
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-terminal-bg shadow-xl shadow-black/25">
      {/* Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-950/90 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
            <TerminalIcon className="h-3.5 w-3.5 text-emerald-400" />
            bash — kris@egerton
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] tracking-wider text-emerald-400 sm:inline-block">
            INTERACTIVE
          </span>
          <button
            type="button"
            onClick={handleReset}
            title="Reset terminal"
            className="inline-flex items-center gap-1 rounded border border-slate-700 px-2 py-1 font-mono text-[11px] text-slate-300 transition hover:border-emerald-500/60 hover:text-emerald-400"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Output Pane */}
      <div
        ref={outputRef}
        onClick={handleContainerClick}
        className="h-72 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:h-80 sm:px-6"
      >
        {entries.length === 0 ? (
          <p className="text-slate-500">
            Terminal cleared. Type <span className="text-emerald-400">help</span> or tap a command below.
          </p>
        ) : (
          <div className="space-y-4">
            {entries.map((entry) => (
              <div key={entry.id}>
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-emerald-400">kris@egerton:~$</span>
                  <span className="text-slate-100">{entry.cmd}</span>
                </div>
                <div className="mt-1 space-y-0.5 pl-0.5">
                  {entry.lines.map((line, i) => (
                    <p
                      key={i}
                      className={`whitespace-pre-wrap break-words ${
                        entry.tone === "warn"
                          ? "text-amber-300"
                          : entry.tone === "accent"
                          ? "text-emerald-300"
                          : "text-emerald-400/90"
                      }`}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Input Line */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-slate-800/90 bg-slate-950/70 px-4 py-3 font-mono text-[13px] sm:px-6"
      >
        <span className="shrink-0 text-emerald-400">kris@egerton:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type 'help' and press Enter..."
          autoComplete="off"
          spellCheck="false"
          aria-label="Portfolio terminal command input"
          className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />
      </form>

      {/* Quick-Run Chips */}
      <div className="flex flex-wrap items-center gap-2 border-t border-slate-800/90 bg-slate-950 px-4 py-3 sm:px-6">
        <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-slate-500">
          Quick run:
        </span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="rounded-md border border-slate-700 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-emerald-400 transition hover:border-emerald-500/70 hover:bg-emerald-500/10"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}