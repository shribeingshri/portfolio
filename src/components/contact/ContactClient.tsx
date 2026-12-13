"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { GooeyButton } from "@/components/ui/GooeyButton";
import { useLiquid } from "@/components/motion/LiquidContext";

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ContactClient() {
  const { reducedMotion, triggerSplash } = useLiquid();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSubmitted(true);
    triggerSplash();

    // Open pre-addressed mail draft so zero external backend secret is required for immediate delivery
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="mx-auto max-w-content px-6 pt-32 pb-28 sm:px-8 sm:pt-36">
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Left Direct Channels */}
        <div className="lg:col-span-5">
          <p className="text-eyebrow text-accent">Contact</p>
          <h1 className="text-section-title mt-3 font-semibold text-ink">
            Let&apos;s talk engineering.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Whether you&apos;re hiring for a software or AI engineering role, or
            want to walk through any of my systems—reach out directly.{" "}
            <strong className="font-semibold text-ink">
              {PROFILE.replyPromise}
            </strong>
          </p>

          <div className="mt-8 space-y-3.5">
            <div className="glass-surface flex items-center justify-between gap-3 rounded-2xl p-4">
              <div className="flex items-center gap-3 overflow-hidden">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="truncate">
                  <p className="text-xs text-subtle">Primary Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="truncate text-sm font-semibold text-ink hover:text-accent"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-pill border border-hairline bg-surface/80 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent/50"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-surface flex items-center justify-between rounded-2xl p-4 transition-colors hover:border-accent/40"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Linkedin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-subtle">LinkedIn</p>
                  <p className="text-sm font-semibold text-ink">
                    linkedin.com/in/shriram-vs-4ba367270
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-subtle" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-surface flex items-center justify-between rounded-2xl p-4 transition-colors hover:border-accent/40"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Github className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-subtle">GitHub</p>
                  <p className="text-sm font-semibold text-ink">
                    github.com/{PROFILE.githubUsername}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-subtle" />
            </a>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="glass-surface flex items-center justify-between rounded-2xl p-4 transition-colors hover:border-accent/40"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-subtle">Phone (Bengaluru, IN)</p>
                  <p className="text-sm font-semibold text-ink">{PROFILE.phone}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-subtle" />
            </a>
          </div>
        </div>

        {/* Right Accessible Form */}
        <div className="lg:col-span-7">
          <div className="glass-surface rounded-[28px] p-7 sm:p-10">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="contact-success"
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: APPLE_EASE }}
                  className="py-10 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                    Message ready to send
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                    Your mail client has been opened pre-addressed to{" "}
                    <strong className="text-ink">{PROFILE.email}</strong>.{" "}
                    {PROFILE.replyPromise}
                  </p>
                  <div className="mt-7">
                    <GooeyButton
                      variant="secondary"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage("");
                      }}
                    >
                      Write another message
                    </GooeyButton>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Priya Nair"
                      className="mt-2 w-full rounded-2xl border border-hairline bg-elevated/80 px-4 py-3.5 text-sm text-ink placeholder:text-subtle focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="priya@company.com"
                      className="mt-2 w-full rounded-2xl border border-hairline bg-elevated/80 px-4 py-3.5 text-sm text-ink placeholder:text-subtle focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the role, team, or project you have in mind..."
                      className="mt-2 w-full resize-y rounded-2xl border border-hairline bg-elevated/80 px-4 py-3.5 text-sm text-ink placeholder:text-subtle focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div aria-live="polite">
                    {error && (
                      <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-500">
                        {error}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-subtle">{PROFILE.replyPromise}</p>
                    <GooeyButton type="submit" variant="primary">
                      Send message
                      <Send className="h-4 w-4" />
                    </GooeyButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
