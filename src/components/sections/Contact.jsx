import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import SectionHeader from "../ui/SectionHeader";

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

const INQUIRY_TYPES = [
  "Job / Recruiter Opportunity",
  "Freelance Web Project",
  "M-Pesa / API Integration",
  "General Collaboration",
];

function getEatTime() {
  return new Intl.DateTimeFormat("en-KE", {
    timeZone: PROFILE.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(new Date());
}

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    inquiryType: INQUIRY_TYPES[0],
    message: "",
  });
  const [error, setError] = useState("");
  const [draftPrepared, setDraftPrepared] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [eatTime, setEatTime] = useState(() => getEatTime());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setEatTime(getEatTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError("");
    if (draftPrepared) setDraftPrepared(false);
  };

  const buildMessageText = () =>
    [
      `Inquiry Type: ${form.inquiryType}`,
      `From: ${form.name.trim()}${form.email.trim() ? ` (${form.email.trim()})` : ""}`,
      "",
      form.message.trim(),
    ].join("\n");

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[${form.inquiryType}] from ${form.name.trim() || "Portfolio Visitor"}`
  )}&body=${encodeURIComponent(buildMessageText())}`;

  const whatsappDirectUrl = `https://wa.me/${PROFILE.whatsapp}`;
  const whatsappDraftUrl = `https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent(
    form.message.trim()
      ? `Hi ${PROFILE.heroName}, I'm ${form.name.trim() || "reaching out from your portfolio"} (${form.inquiryType}).\n\n${form.message.trim()}`
      : `Hi ${PROFILE.heroName}, I saw your portfolio and would like to connect.`
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!form.message.trim()) {
      setError("Please write a short message.");
      return;
    }

    setError("");
    setDraftPrepared(true);
    window.location.href = mailtoUrl;
  };

  const handleWhatsAppSubmit = () => {
    if (!form.name.trim() || !form.message.trim()) {
      setError("Enter your name and message first, or use the direct WhatsApp button on the right.");
      return;
    }
    setError("");
    window.open(whatsappDraftUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildMessageText());
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      setCopiedMsg(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-line/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader
          eyebrow="// 06. contact"
          title="Get in Touch"
          subtitle="Hiring for a full-stack developer role or scoping a web app? Reach out via email or WhatsApp—I respond quickly."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Inquiry Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-muted"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={handleChange("name")}
                  placeholder="Jane Doe"
                  className="w-full rounded-lg border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-muted"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-type"
                className="mb-1.5 block font-mono text-xs text-muted"
              >
                Inquiry Type
              </label>
              <select
                id="contact-type"
                value={form.inquiryType}
                onChange={handleChange("inquiryType")}
                className="w-full rounded-lg border border-line bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
              >
                {INQUIRY_TYPES.map((type) => (
                  <option key={type} value={type} className="bg-surface text-ink">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-muted"
              >
                Your Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={handleChange("message")}
                placeholder="Tell me about the role, project scope, or timeline..."
                className="w-full resize-none rounded-lg border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-600 dark:text-rose-400"
              >
                {error}
              </p>
            )}

            {draftPrepared && (
              <div className="mt-4 rounded-lg border border-accent/35 bg-accent/10 p-3.5 text-xs text-ink">
                <p className="font-medium text-accent">
                  Email draft ready — opening your mail app now.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-1.5 rounded-md border border-accent/40 bg-surface px-2.5 py-1.5 font-mono text-[11px] text-accent transition hover:bg-accent hover:text-white dark:hover:text-canvas"
                  >
                    <Mail className="h-3 w-3" />
                    Open Mail App
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1.5 font-mono text-[11px] text-ink transition hover:border-accent hover:text-accent"
                  >
                    {copiedMsg ? (
                      <>
                        <Check className="h-3 w-3 text-accent" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy Draft
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-strong dark:text-canvas dark:hover:opacity-90 sm:flex-none"
              >
                <Send className="h-4 w-4" />
                <span>Send via Email</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppSubmit}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-line bg-elevated px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent sm:flex-none"
              >
                <WhatsAppIcon className="h-4 w-4 text-accent" />
                <span>Send via WhatsApp</span>
              </button>
            </div>
          </motion.form>

          {/* Right Column: Let's Connect Status Card */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Available for Work
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                Let&apos;s connect
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Open to full-stack engineering roles, attachments, and freelance web projects. Pick whichever channel is fastest for you.
              </p>

              {/* Direct Details */}
              <div className="mt-6 space-y-3">
                {/* Copyable Email */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-elevated/50 px-4 py-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-3 text-sm text-ink transition hover:text-accent"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-accent" />
                    <span className="truncate font-mono text-xs sm:text-[13px]">
                      {PROFILE.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-muted transition hover:border-accent hover:text-accent"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-accent" />
                        <span className="text-accent">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* WhatsApp */}
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-line bg-elevated/50 px-4 py-3 text-sm text-ink transition hover:border-accent hover:text-accent"
                >
                  <span className="flex items-center gap-3">
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-accent" />
                    <span className="font-mono text-xs sm:text-[13px]">
                      {PROFILE.whatsappDisplay}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    WhatsApp
                  </span>
                </a>

                {/* Response & Location */}
                <div className="space-y-2.5 rounded-xl border border-line bg-canvas/50 p-4 text-xs text-muted">
                  <p className="flex items-center gap-2.5">
                    <MessageSquare className="h-4 w-4 shrink-0 text-accent" />
                    <span>{PROFILE.responseTime}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-accent" />
                    <span>{PROFILE.location}</span>
                  </p>
                  <p className="flex items-center gap-2.5 font-mono text-ink">
                    <Clock className="h-4 w-4 shrink-0 text-accent" />
                    <span>Local time: {eatTime} (EAT)</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Social Row */}
            <div className="mt-7 border-t border-line/80 pt-5">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-muted">
                Find me on
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-elevated text-muted transition hover:border-accent hover:text-accent"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-elevated text-muted transition hover:border-accent hover:text-accent"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp chat"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-elevated text-muted transition hover:border-accent hover:text-accent"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send email"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-elevated text-muted transition hover:border-accent hover:text-accent"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}