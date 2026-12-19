import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, MapPin } from "lucide-react";
import { EXPERIENCE_TIMELINE } from "../../data/portfolioData";
import SectionHeader from "../ui/SectionHeader";

const FILTERS = ["All", "Experience", "Education", "Certifications"];

const TYPE_META = {
  Experience: { icon: Briefcase, label: "Experience" },
  Education: { icon: GraduationCap, label: "Education" },
  Certifications: { icon: Award, label: "Certification" },
};

export default function Timeline() {
  const [activeFilter, setActiveFilter] = useState("All");

  const items = useMemo(() => {
    if (activeFilter === "All") return EXPERIENCE_TIMELINE;
    return EXPERIENCE_TIMELINE.filter((item) => item.type === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-line/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader
          eyebrow="// 03. experience"
          title="Experience, Education & Training"
          subtitle="Industrial attachment, university coursework, and intensive practical bootcamps that shaped how I build web software."
        />

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter timeline entries"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {FILTERS.map((tab) => {
            const isActive = activeFilter === tab;
            const count =
              tab === "All"
                ? EXPERIENCE_TIMELINE.length
                : EXPERIENCE_TIMELINE.filter((e) => e.type === tab).length;

            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab)}
                className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${
                  isActive
                    ? "border-accent text-white dark:text-canvas"
                    : "border-line bg-surface text-muted hover:border-accent/60 hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="timeline-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-accent"
                  />
                )}
                <span className="relative z-10">{tab}</span>
                <span
                  className={`relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? "bg-white/20 text-white dark:bg-canvas/20 dark:text-canvas"
                      : "bg-elevated text-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Alternating Center-Spine Timeline */}
        <div className="relative mx-auto mt-12 max-w-4xl">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-px bg-line md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8">
            <AnimatePresence mode="popLayout">
              {items.map((entry, idx) => {
                const isLeftDesktop = idx % 2 === 0;
                const meta = TYPE_META[entry.type] || TYPE_META.Experience;
                const Icon = meta.icon;

                return (
                  <motion.div
                    key={entry.id}
                    layout="position"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, delay: Math.min(idx * 0.05, 0.2) }}
                    className="relative grid grid-cols-1 md:grid-cols-2 md:gap-8"
                  >
                    {/* Spine Node Dot */}
                    <span
                      aria-hidden="true"
                      className="absolute left-4 top-6 z-10 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-canvas bg-accent shadow-[0_0_0_4px_rgba(16,185,129,0.18)] md:left-1/2"
                    />

                    {/* Card Slot */}
                    <div
                      className={`pl-11 md:pl-0 ${
                        isLeftDesktop
                          ? "md:col-start-1 md:pr-8"
                          : "md:col-start-2 md:pl-8"
                      }`}
                    >
                      <article className="group rounded-2xl border border-line bg-surface p-6 transition hover:border-accent/60">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                            <Icon className="h-3 w-3" />
                            {meta.label}
                          </span>
                          <span className="font-mono text-xs text-muted">
                            {entry.period}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-ink transition group-hover:text-accent">
                          {entry.title}
                        </h3>

                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-ink/80">
                          <span>{entry.org}</span>
                          <span className="inline-flex items-center gap-1 text-muted">
                            <MapPin className="h-3 w-3 text-accent" />
                            {entry.location}
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {entry.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {entry.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-line bg-elevated px-2.5 py-1 font-mono text-[11px] text-ink/85"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </article>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}