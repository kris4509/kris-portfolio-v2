import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  X,
} from "lucide-react";
import ProjectPreview from "../ui/ProjectPreview";

function GitHubIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export default function ProjectDrawer({
  project,
  projects,
  onClose,
  onSelectProject,
}) {
  const currentIndex = project
    ? projects.findIndex((p) => p.id === project.id)
    : -1;

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex !== -1 && currentIndex < projects.length - 1;

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) {
        onSelectProject(projects[currentIndex - 1]);
      }
      if (e.key === "ArrowRight" && hasNext) {
        onSelectProject(projects[currentIndex + 1]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, currentIndex, hasPrev, hasNext, onClose, onSelectProject, projects]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[60] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-[70] flex h-full w-full max-w-xl flex-col border-l border-line bg-surface shadow-2xl"
          >
            {/* Sticky Header */}
            <div className="flex items-start justify-between gap-4 border-b border-line bg-surface/95 px-6 py-5 backdrop-blur-sm">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                  <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 text-accent">
                    {project.category}
                  </span>
                  <span className="text-muted">{project.year}</span>
                  {project.featured && (
                    <span className="rounded-full border border-line bg-elevated px-2.5 py-0.5 text-ink">
                      Featured
                    </span>
                  )}
                </div>
                <h3
                  id="case-study-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-ink"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-elevated text-muted transition hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              {/* Showcase Screenshot / Preview */}
              <ProjectPreview
                key={project.image || project.id}
                project={project}
                variant="drawer"
                className="aspect-[16/10] w-full rounded-xl border border-line"
              />

              {/* Overview */}
              <div className="rounded-xl border border-line bg-elevated/60 p-4">
                <p className="text-sm leading-relaxed text-ink">
                  {project.summary}
                </p>
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-canvas/60 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    // The Problem
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-accent/30 bg-accent/5 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
                    // The Solution
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/90">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Key Highlights */}
              <div>
                <h4 className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div>
                <h4 className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted">
                  <Layers className="h-3.5 w-3.5 text-accent" />
                  Tech Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-line bg-elevated px-3 py-1 font-mono text-xs text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-strong dark:text-canvas dark:hover:opacity-90"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-elevated px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>View Source</span>
                  </a>
                )}
              </div>
            </div>

            {/* Footer Prev/Next Navigation */}
            <div className="flex items-center justify-between border-t border-line bg-canvas/70 px-6 py-4">
              <button
                type="button"
                disabled={!hasPrev}
                onClick={() => onSelectProject(projects[currentIndex - 1])}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              <span className="font-mono text-xs text-muted">
                {String(currentIndex + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                disabled={!hasNext}
                onClick={() => onSelectProject(projects[currentIndex + 1])}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}