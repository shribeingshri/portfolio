"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Briefcase, ShieldCheck, Trophy, Users } from "lucide-react";
import { TIMELINE_ITEMS, TimelineItem } from "@/data/profile";
import { useLiquid } from "@/components/motion/LiquidContext";

gsap.registerPlugin(ScrollTrigger);

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function iconForKind(kind: TimelineItem["kind"]) {
  switch (kind) {
    case "hackathon":
      return Trophy;
    case "experience":
      return Briefcase;
    case "leadership":
      return Users;
    case "certification":
      return ShieldCheck;
    default:
      return Award;
  }
}

export function TimelineSection() {
  const { reducedMotion } = useLiquid();
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  // Section 7.5: Vertical timeline line draws itself smoothly as user scrolls
  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 68%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="cv-section py-24 sm:py-32"
      aria-labelledby="timeline-heading"
    >
      <div className="mx-auto max-w-content px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-eyebrow text-accent">Experience & Milestones</p>
          <h2
            id="timeline-heading"
            className="text-section-title mt-3 font-semibold text-ink"
          >
            Proven in rooms that ship.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Hackathon victories, frontend engineering experience, campus leadership
            across 150-person productions, and verified credentials.
          </p>
        </div>

        <div className="relative mt-14 pl-8 sm:pl-12">
          {/* Background guide track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] bg-hairline sm:left-4"
          />
          {/* Scroll-scrubbed liquid drawing line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top sm:left-4"
            style={{
              background:
                "linear-gradient(180deg, var(--liquid-1), var(--liquid-2), var(--liquid-3))",
            }}
          />

          <div className="space-y-8">
            {TIMELINE_ITEMS.map((item, idx) => {
              const Icon = iconForKind(item.kind);
              return (
                <motion.div
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: 0.78,
                    delay: Math.min(idx * 0.06, 0.24),
                    ease: APPLE_EASE,
                  }}
                  className="relative"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className="glass-pill absolute -left-8 top-6 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full text-accent sm:-left-8"
                    style={{ left: "-1.25rem" }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>

                  <div className="glass-surface rounded-card p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-subtle">
                        {item.date}
                      </span>
                      {item.badge && (
                        <span className="rounded-pill bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-accent">
                      {item.organization}
                    </p>
                    <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-muted sm:text-[15px]">
                      {item.impact}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
