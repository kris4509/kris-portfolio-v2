import { motion } from "framer-motion";
import { Award, Briefcase, Code2, GraduationCap, Layers } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import SectionHeader from "../ui/SectionHeader";
import Terminal from "./Terminal";

const HIGHLIGHTS = [
  {
    icon: Briefcase,
    label: "Industry Experience",
    title: "Skyfalke Limited",
    detail:
      "Built a MySQL-backed Leave & Attendance Dashboard during attachment (May–Sep 2026) and earned a recommendation letter.",
  },
  {
    icon: Award,
    label: "Web Dev Bootcamp",
    title: "eMobilis Institute",
    detail:
      "Completed a 3-month hands-on Web Development bootcamp (Cohort 6 — Cipher, Oct–Dec 2026) focused on full-stack web apps.",
  },
  {
    icon: GraduationCap,
    label: "Education",
    title: "Egerton University",
    detail:
      "4th-year BSc Computer Science undergraduate leading senior software systems project COMP 493.",
  },
  {
    icon: Layers,
    label: "Core Focus",
    title: "Full-Stack Web Apps",
    detail:
      "Shipping React, Django, and M-Pesa Daraja applications backed by clean relational design and practical testing.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-line/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader
          eyebrow="// 01. about"
          title="About Me"
          subtitle={PROFILE.aboutBio}
        />

        {/* Quick-Scan Proof Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="group rounded-2xl border border-line bg-surface p-6 transition hover:border-accent/60"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-white dark:group-hover:text-canvas">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-muted">
                  {item.label}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive CLI Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mx-auto mt-10 max-w-4xl"
        >
          <div className="mb-3 flex items-center justify-between px-1">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
              <Code2 className="h-3.5 w-3.5 text-accent" />
              Prefer exploring by keyboard? Run commands below.
            </span>
          </div>
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
}