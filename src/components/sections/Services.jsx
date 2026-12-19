import { motion } from "framer-motion";
import { ArrowRight, Code2, Cpu, CreditCard, Layers } from "lucide-react";
import { SERVICES } from "../../data/portfolioData";
import SectionHeader from "../ui/SectionHeader";

const ICON_MAP = {
  Layers,
  CreditCard,
  Code2,
  Cpu,
};

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-line/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader
          eyebrow="// 05. capabilities"
          title="What I Build"
          subtitle="Focused full-stack software deliverables—whether you're hiring for an engineering role or scoping a custom web application."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Code2;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-0.5 hover:border-accent/60"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-white dark:group-hover:text-canvas">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent transition group-hover:gap-2"
                >
                  <span>Discuss a project</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}