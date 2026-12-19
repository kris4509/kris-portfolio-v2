import { Download, Mail, MapPin } from "lucide-react";
import { NAV_LINKS, PROFILE, PROJECTS } from "../../data/portfolioData";
import BrandLogo from "../ui/BrandLogo";

function GitHubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function WhatsAppIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.25 8.26-8.25m4.52 11.7c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.79.97-.14.16-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

const CASE_STUDY_IDS = [
  "jengajamii",
  "campusconnect",
  "smartattend",
  "botmarket",
  "workpulse",
];
const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenProject }) {
  const caseStudies = CASE_STUDY_IDS.map((id) =>
    PROJECTS.find((p) => p.id === id)
  ).filter(Boolean);

  return (
    <footer className="border-t border-line bg-surface/80 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div>
            <a
              href="#home"
              aria-label="kris home"
              className="inline-block rounded-lg transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <BrandLogo />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Full-stack software developer building clean, reliable web applications with React, Django, and MySQL.
            </p>
            <a
              href={PROFILE.cvPath}
              download
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-accent/60 bg-accent/10 px-3.5 py-2 text-xs font-semibold text-accent transition hover:bg-accent hover:text-white dark:hover:text-canvas"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-muted transition hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Case Studies */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Case Studies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {caseStudies.map((project) => (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="text-left text-muted transition hover:text-accent focus:outline-none"
                  >
                    {project.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Connect
            </h3>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-elevated text-muted transition hover:border-accent hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-elevated text-muted transition hover:border-accent hover:text-accent"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${PROFILE.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-elevated text-muted transition hover:border-accent hover:text-accent"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
            <ul className="mt-4 space-y-2 text-xs text-muted">
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-accent" />
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="truncate font-mono hover:text-ink"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-accent" />
                <a
                  href={`https://wa.me/${PROFILE.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono hover:text-ink"
                >
                  {PROFILE.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                <span>{PROFILE.location} (EAT)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line/80 pt-6 text-xs text-muted sm:flex-row">
          <p>
            © {CURRENT_YEAR} {PROFILE.heroName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Built with React · Vite · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}