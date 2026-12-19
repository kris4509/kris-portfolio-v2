import { motion } from "framer-motion";
import { ArrowRight, Award, Code2, Mail } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";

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

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay, ease: "easeOut" },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] scroll-mt-16 items-center py-8 sm:py-10"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-12">
        {/* Left Column: Intro, Metrics, CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3.5 py-1.5 font-mono text-xs font-medium text-accent"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>{PROFILE.availability}</span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.08}
            className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-muted"
          >
            Hi, I am
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.14}
            className="mt-2 font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl xl:text-7xl"
          >
            <span className="text-accent">{PROFILE.heroName}</span>
          </motion.h1>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="mt-3 font-display text-lg font-semibold uppercase tracking-wide text-ink/90 sm:text-xl"
          >
            {PROFILE.role}
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.26}
            className="mt-4 max-w-xl text-base leading-relaxed text-muted"
          >
            {PROFILE.pitch}
          </motion.p>

          {/* Metrics Row */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.32}
            className="mt-6 grid max-w-md grid-cols-3 divide-x divide-line border-y border-line py-3.5"
          >
            {PROFILE.stats.map((stat) => (
              <div key={stat.label} className="px-3 first:pl-0 last:pr-0">
                <div className="font-display text-2xl font-bold text-accent sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs leading-snug text-muted">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.38}
            className="mt-6 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong dark:text-canvas dark:hover:opacity-90"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
            >
              <Mail className="h-4 w-4" />
              <span>Get in Touch</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`GitHub profile @${PROFILE.githubHandle}`}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface text-muted transition hover:border-accent hover:text-accent"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Developer Config / Status Card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.28}
          className="relative lg:col-span-5"
        >
          {/* Floating Stack Pill */}
          <div className="absolute -top-4 right-4 z-10 hidden items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink shadow-sm sm:flex">
            <Code2 className="h-3.5 w-3.5 text-accent" />
            <span>React · Django · MySQL</span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-terminal-bg shadow-xl shadow-black/20">
            {/* Window Header */}
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="font-mono text-xs text-slate-400">
                kris.profile.js
              </span>
              <span className="font-mono text-[10px] text-emerald-400">
                READONLY
              </span>
            </div>

            {/* Code Snippet */}
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed sm:p-6">
              <code>
                <span className="text-slate-500">// Build profile &amp; availability</span>
                {"\n"}
                <span className="text-sky-400">const</span>{" "}
                <span className="text-slate-100">developer</span>{" "}
                <span className="text-slate-400">=</span>{" "}
                <span className="text-slate-300">{"{"}</span>
                {"\n  "}
                <span className="text-slate-400">name:</span>{" "}
                <span className="text-emerald-400">&quot;{PROFILE.heroName}&quot;</span>,
                {"\n  "}
                <span className="text-slate-400">handle:</span>{" "}
                <span className="text-emerald-400">&quot;@{PROFILE.githubHandle}&quot;</span>,
                {"\n  "}
                <span className="text-slate-400">focus:</span>{" "}
                <span className="text-slate-300">[</span>
                {"\n    "}
                <span className="text-amber-300">&quot;Frontend (React &amp; Vite)&quot;</span>,
                {"\n    "}
                <span className="text-amber-300">&quot;Backend (Python / Django)&quot;</span>,
                {"\n    "}
                <span className="text-amber-300">&quot;M-Pesa &amp; REST APIs&quot;</span>,
                {"\n  "}
                <span className="text-slate-300">]</span>,
                {"\n  "}
                <span className="text-slate-400">base:</span>{" "}
                <span className="text-emerald-400">&quot;{PROFILE.location}&quot;</span>,
                {"\n  "}
                <span className="text-slate-400">openForWork:</span>{" "}
                <span className="text-sky-400">true</span>,
                {"\n"}
                <span className="text-slate-300">{"};"}</span>
              </code>
            </pre>

            {/* Card Status Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-950/60 px-5 py-3 font-mono text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-2 text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                ready: recruiter &amp; client inquiries
              </span>
              <span>EAT · UTC+3</span>
            </div>
          </div>

          {/* Floating Bootcamp Pill */}
          <div className="absolute -bottom-4 left-4 z-10 hidden items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink shadow-sm sm:flex">
            <Award className="h-3.5 w-3.5 text-accent" />
            <span>eMobilis Web Dev Grad</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}