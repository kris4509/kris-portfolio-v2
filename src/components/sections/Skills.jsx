import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SKILL_GROUPS } from "../../data/portfolioData";
import SectionHeader from "../ui/SectionHeader";

const TIER_STYLES = {
  Strong: {
    dot: "bg-accent",
    badge: "border-accent/35 bg-accent/10 text-accent",
  },
  Proficient: {
    dot: "bg-sky-500",
    badge: "border-sky-500/35 bg-sky-500/10 text-sky-600 dark:text-sky-400",
  },
  Working: {
    dot: "bg-amber-500",
    badge:
      "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  },
  Fundamentals: {
    dot: "bg-slate-400",
    badge: "border-line bg-elevated text-muted",
  },
};

export default function Skills({ onJumpToProjects }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...SKILL_GROUPS.map((group) => group.category)],
    []
  );

  const visibleGroups = useMemo(() => {
    if (activeCategory === "All") return SKILL_GROUPS;
    return SKILL_GROUPS.filter((group) => group.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-line/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader
          eyebrow="// 04. skills"
          title="Technical Stack & Evidence"
          subtitle="Grouped honestly by depth instead of arbitrary percentage bars. Click any project count badge to jump to matching work."
        />

        {/* Tier Legend */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted">
          {Object.entries(TIER_STYLES).map(([tier, style]) => (
            <span key={tier} className="inline-flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${style.dot}`} />
              <span>{tier}</span>
            </span>
          ))}
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter skills by domain"
          className="mt-7 flex flex-wrap items-center justify-center gap-2"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${
                  isActive
                    ? "border-accent text-white dark:text-canvas"
                    : "border-line bg-surface text-muted hover:border-accent/60 hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-accent"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Skill Groups Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group, idx) => (
              <motion.div
                key={group.category}
                layout="position"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className={`rounded-2xl border border-line bg-surface p-6 ${
                  visibleGroups.length === 1 ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-center justify-between border-b border-line/80 pb-3">
                  <h3 className="font-display text-lg font-bold text-ink">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {group.items.length} skills
                  </span>
                </div>

                <ul className="mt-4 space-y-3">
                  {group.items.map((skill) => {
                    const tierMeta =
                      TIER_STYLES[skill.tier] || TIER_STYLES.Working;
                    return (
                      <li
                        key={skill.name}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line/70 bg-elevated/40 px-4 py-3 transition hover:border-accent/50"
                      >
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            {skill.name}
                          </p>
                          <span
                            className={`mt-1 inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${tierMeta.badge}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${tierMeta.dot}`}
                            />
                            {skill.tier}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onJumpToProjects(skill.filterCategory)}
                          className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-[11px] font-medium text-muted transition hover:border-accent hover:text-accent"
                        >
                          <span>
                            {skill.projectCount}{" "}
                            {skill.projectCount === 1 ? "project" : "projects"}
                          </span>
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}