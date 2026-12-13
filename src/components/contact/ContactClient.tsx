"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { GooeyButton } from "@/components/ui/GooeyButton";
import { useLiquid } from "@/components/motion/LiquidContext";

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        opts: {
          sitekey: string;
          theme?: "auto" | "light" | "dark";
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export function ContactClient() {
  const { reducedMotion, triggerSplash } = useLiquid();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileRef.current) return;

    const renderWidget = () => {
      if (!window.turnstile || !turnstileRef.current || widgetIdRef.current) return;
      widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: "auto",
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const script = document.createElement("script");
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = renderWidget;
    document.head.appendChild(script);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 120) {
      setError("Please enter your name (2–120 characters).");
      return;
    }
    if (!EMAIL_RE.test(trimmedEmail) || trimmedEmail.length > 254) {
      setError("Please enter a valid email address.");
      return;
    }
    if (trimmedMessage.length < 10 || trimmedMessage.length > 3000) {
      setError("Please write a message between 10 and 3,000 characters.");
      return;
    }
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setError("Please complete the human verification check.");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website: honeypot,
          turnstileToken,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(
          data.error ||
            "Could not send your message right now. Please try again or email vsshriram77@gmail.com."
        );
        return;
      }

      // Clear form on success and trigger celebratory liquid splash
      setName("");
      setEmail("");
      setMessage("");
      setHoneypot("");
      setTurnstileToken("");
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current);
      }
      setSubmitted(true);
      triggerSplash();
    } catch {
      setError(
        "Network error while sending your message. Please check your connection or email vsshriram77@gmail.com."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-content px-6 pt-32 pb-28 sm:px-8 sm:pt-36">
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Left Direct Channels (Email, LinkedIn, GitHub — Zero Phone Links) */}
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
                    Message sent!
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                    Thank you for reaching out. A confirmation has been sent to
                    your inbox and <strong className="text-ink">{PROFILE.replyPromise}</strong>
                  </p>
                  <div className="mt-7">
                    <GooeyButton
                      variant="secondary"
                      onClick={() => setSubmitted(false)}
                    >
                      Send another message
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
                  {/* Hidden Honeypot Anti-Spam Field */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                  >
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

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
                      maxLength={120}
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
                      maxLength={254}
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="priya@company.com"
                      className="mt-2 w-full rounded-2xl border border-hairline bg-elevated/80 px-4 py-3.5 text-sm text-ink placeholder:text-subtle focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-muted"
                      >
                        Message
                      </label>
                      <span className="font-mono text-[11px] text-subtle">
                        {message.length}/3000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      maxLength={3000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the role, team, or project you have in mind..."
                      className="mt-2 w-full resize-y rounded-2xl border border-hairline bg-elevated/80 px-4 py-3.5 text-sm text-ink placeholder:text-subtle focus:border-accent focus:outline-none"
                    />
                  </div>

                  {TURNSTILE_SITE_KEY && (
                    <div ref={turnstileRef} className="pt-1" />
                  )}

                  <div aria-live="polite">
                    {error && (
                      <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-500">
                        {error}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-subtle">{PROFILE.replyPromise}</p>
                    <GooeyButton
                      type="submit"
                      variant="primary"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send message
                          <Send className="h-4 w-4" />
                        </>
                      )}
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
