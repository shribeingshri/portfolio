"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { BLUR_PLACEHOLDERS } from "@/data/blurPlaceholders";
import { GooeyButton } from "@/components/ui/GooeyButton";
import { useLiquid } from "@/components/motion/LiquidContext";

gsap.registerPlugin(ScrollTrigger);

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const HEADLINE_LINES = [
  "I build fast, verifiable",
  "AI and full-stack",
  "web products.",
];

export function HeroSection() {
  const { reducedMotion } = useLiquid();
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  // Section 7.2: Hero text gently scales down and fades with weighted scrub as user scrolls
  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !innerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(innerRef.current, {
        scale: 0.94,
        opacity: 0.35,
        y: -32,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.65,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const avatarBlur = BLUR_PLACEHOLDERS[PROFILE.avatar];

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[96vh] items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div ref={innerRef} className="mx-auto w-full max-w-content px-6 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 8 Columns: Eyebrow, Condensing Liquid Headline, Subline, Actions */}
          <div className="lg:col-span-8">
            {/* Pulsing Availability Pill (pops in with gentle spring) */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.92, y: 10 }}
              animate={reducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 170,
                damping: 22,
                delay: 0.32,
              }}
              className="glass-pill inline-flex flex-wrap items-center gap-2.5 rounded-pill px-4 py-1.5 text-xs font-medium text-muted"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-semibold text-ink">Available for roles</span>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span>
                {PROFILE.location} · IST (UTC+5:30)
              </span>
            </motion.div>

            {/* Huge Tight-Tracking Hero Headline rising line-by-line (900ms Apple ease) */}
            <h1 className="text-hero mt-7 font-semibold text-ink">
              {HEADLINE_LINES.map((line, idx) => (
                <span key={line} className="block overflow-hidden pb-1.5">
                  <motion.span
                    initial={reducedMotion ? false : { y: "105%", opacity: 0 }}
                    animate={reducedMotion ? undefined : { y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.08 + idx * 0.09,
                      ease: APPLE_EASE,
                    }}
                    className={`block ${
                      idx === 1
                        ? "bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent"
                        : ""
                    }`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* 2-line Subline */}
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.34, ease: APPLE_EASE }}
              className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg"
            >
              {PROFILE.subline}
            </motion.p>

            {/* Primary & Secondary Buttons */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.44, ease: APPLE_EASE }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <GooeyButton href="/projects" variant="primary">
                View my work
                <ArrowRight className="h-4 w-4" />
              </GooeyButton>

              <GooeyButton
                href={PROFILE.resumeUrl}
                download="Shriram_VS_Resume.pdf"
                variant="secondary"
              >
                <Download className="h-4 w-4" />
                Download resume
              </GooeyButton>
            </motion.div>

            {/* Social Icons + Quick Credibility Strip */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.54, ease: APPLE_EASE }}
              className="mt-10 flex flex-wrap items-center gap-5 text-sm text-muted"
            >
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-transform duration-300 ease-apple hover:scale-105 hover:text-accent"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-transform duration-300 ease-apple hover:scale-105 hover:text-accent"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send email"
                  className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-transform duration-300 ease-apple hover:scale-105 hover:text-accent"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              <span aria-hidden="true" className="hidden h-5 w-px bg-hairline sm:block" />

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted">
                <span>1st Prize · Gardenia 2K26</span>
                <span>·</span>
                <span>Finalist / 1,024 · Build Bangalore 2.0</span>
                <span>·</span>
                <span>8.5 CGPA · CMRIT CSE</span>
              </div>
            </motion.div>
          </div>

          {/* Right 4 Columns: Liquid-Glow Framed Portrait Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={reducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.25, ease: APPLE_EASE }}
            className="mx-auto w-full max-w-[330px] lg:col-span-4 lg:max-w-none"
          >
            <div className="relative">
              {/* Soft liquid aura glow behind avatar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 rounded-[36px] opacity-55 blur-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, var(--liquid-1), var(--liquid-2), var(--liquid-3))",
                }}
              />

              <div className="glass-surface overflow-hidden rounded-[28px] p-3.5">
                <div className="relative aspect-square w-full overflow-hidden rounded-[22px] border border-hairline">
                  <Image
                    src={PROFILE.avatar}
                    alt={`${PROFILE.name} portrait`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 320px, 340px"
                    placeholder={avatarBlur ? "blur" : "empty"}
                    blurDataURL={avatarBlur}
                    className="object-cover"
                  />
                </div>
                <div className="mt-3.5 flex items-center justify-between px-1.5 pb-1">
                  <div>
                    <p className="text-sm font-semibold text-ink">{PROFILE.name}</p>
                    <p className="text-xs text-muted">{PROFILE.role}</p>
                  </div>
                  <span className="rounded-pill bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-accent">
                    @shribeingshri
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subtle Scroll Hint */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={reducedMotion ? undefined : { opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-14 hidden items-center gap-2 text-xs font-medium text-subtle sm:inline-flex"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce motion-reduce:animate-none" />
          <span>Scroll to explore featured engineering work</span>
        </motion.div>
      </div>
    </section>
  );
}
