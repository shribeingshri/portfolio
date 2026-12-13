"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { BLUR_PLACEHOLDERS } from "@/data/blurPlaceholders";
import { GooeyButton } from "@/components/ui/GooeyButton";
import { LiquidLink } from "@/components/liquid/LiquidLink";
import { useLiquid } from "@/components/motion/LiquidContext";

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AboutTeaserAndCTA() {
  const { reducedMotion, setPalette, resetPalette } = useLiquid();
  const avatarBlur = BLUR_PLACEHOLDERS[PROFILE.avatar];

  return (
    <>
      {/* Section 7.6: About Teaser with soft mask reveal */}
      <section
        className="cv-section py-24 sm:py-32"
        aria-labelledby="about-teaser-heading"
      >
        <div className="mx-auto max-w-content px-6 sm:px-8">
          <div className="glass-surface grid items-center gap-10 rounded-[32px] p-7 sm:p-12 lg:grid-cols-12">
            <motion.div
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, clipPath: "inset(12% 12% 12% 12% round 24px)" }
              }
              whileInView={
                reducedMotion
                  ? undefined
                  : { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)" }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.95, ease: APPLE_EASE }}
              className="relative mx-auto aspect-square w-full max-w-[260px] overflow-hidden rounded-[24px] border border-hairline lg:col-span-4"
            >
              <Image
                src={PROFILE.avatar}
                alt={`${PROFILE.name} photo`}
                fill
                loading="lazy"
                sizes="260px"
                placeholder={avatarBlur ? "blur" : "empty"}
                blurDataURL={avatarBlur}
                className="object-cover"
              />
            </motion.div>

            <div className="lg:col-span-8">
              <p className="text-eyebrow text-accent">Behind the Systems</p>
              <h2
                id="about-teaser-heading"
                className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-4xl"
              >
                Systems rigor meets stagecraft timing.
              </h2>
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.1, ease: APPLE_EASE }}
                className="mt-4 max-w-[64ch] text-base leading-relaxed text-muted"
              >
                {PROFILE.aboutStory[0]} {PROFILE.aboutStory[2]}
              </motion.p>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <LiquidLink
                  href="/about"
                  className="apple-link text-sm font-semibold text-ink"
                >
                  Read my full story & education
                  <ArrowRight className="h-4 w-4" />
                </LiquidLink>
                <span className="text-xs text-subtle">
                  English · Tamil · Hindi · Kannada
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7.7: Finale Contact CTA where liquid background intensifies on hover */}
      <section
        onPointerEnter={() =>
          setPalette({
            primary: "#4338ca",
            secondary: "#9333ea",
            accent: "#22d3ee",
          })
        }
        onPointerLeave={resetPalette}
        className="cv-section relative py-28 sm:py-40"
        aria-labelledby="finale-cta-heading"
      >
        <div className="mx-auto max-w-content px-6 text-center sm:px-8">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 26 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: APPLE_EASE }}
          >
            <span className="glass-pill inline-flex items-center gap-2 rounded-pill px-4 py-1.5 text-xs font-semibold text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              Open to Internships & Engineering Roles
            </span>

            <h2
              id="finale-cta-heading"
              className="text-hero mx-auto mt-6 max-w-4xl font-semibold text-ink"
            >
              Let&apos;s build something great.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Looking for an engineer who can own the React/Next.js interface, the
              FastAPI or Node backend, and the ML verification layer?{" "}
              {PROFILE.replyPromise}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <GooeyButton href="/contact" variant="primary">
                Start a conversation
                <ArrowRight className="h-4 w-4" />
              </GooeyButton>

              <GooeyButton href="/hire-me" variant="secondary">
                Recruiter fast-lane
              </GooeyButton>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
