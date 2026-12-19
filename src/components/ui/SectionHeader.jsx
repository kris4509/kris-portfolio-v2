import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, subtitle, align = "center" }) {
  const isCentered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"}
    >
      <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}