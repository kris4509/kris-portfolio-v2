import { useState } from "react";
import { BarChart3, Cpu, Globe, Terminal } from "lucide-react";

const CATEGORY_ICONS = {
  "Full-Stack": Globe,
  "Automation & Data": BarChart3,
  "IoT & Systems": Cpu,
  "Coursework & Labs": Terminal,
};

function getDisplayHost(project) {
  if (project.liveUrl) {
    try {
      return new URL(project.liveUrl).hostname;
    } catch {
      return `${project.id}.app`;
    }
  }
  return `${project.id}.app`;
}

export default function ProjectPreview({
  project,
  variant = "card",
  className = "",
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = CATEGORY_ICONS[project.category] || Globe;
  const showImage = Boolean(project.image) && !imgFailed;
  const hostLabel = getDisplayHost(project);

  return (
    <div
      className={`relative overflow-hidden bg-terminal-bg ${
        variant === "card" ? "border-b border-line/80" : ""
      } ${className}`}
    >
      {showImage ? (
        <>
          <img
            src={project.image}
            alt={`${project.title} application preview`}
            loading={variant === "card" ? "lazy" : "eager"}
            onError={() => setImgFailed(true)}
            className={`h-full w-full object-cover object-top transition duration-300 ${
              variant === "card" ? "group-hover:scale-[1.03]" : ""
            }`}
          />
          {variant === "card" && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/45 to-transparent"
            />
          )}
        </>
      ) : (
        <div className="flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.16),transparent_58%)]">
          {/* Mini Window Bar */}
          <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/75 px-4 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500/75" />
              <span className="h-2 w-2 rounded-full bg-amber-400/75" />
              <span className="h-2 w-2 rounded-full bg-emerald-500/75" />
            </div>
            <span className="truncate font-mono text-[10px] text-slate-400">
              {hostLabel}
            </span>
          </div>

          {/* Center Preview Watermark */}
          <div className="flex flex-1 flex-col items-center justify-center gap-2 px-4 py-5 text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 transition group-hover:scale-105 group-hover:border-emerald-400/60">
              <Icon className="h-5 w-5" />
            </div>
            <p className="font-mono text-[11px] text-slate-400">
              {project.category} · Preview Coming Soon
            </p>
          </div>
        </div>
      )}
    </div>
  );
}