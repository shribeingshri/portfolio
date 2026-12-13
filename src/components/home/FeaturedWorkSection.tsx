"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { FEATURED_PROJECTS, PROJECTS } from "@/data/projects";
import { LiquidProjectCard } from "@/components/liquid/LiquidProjectCard";
import { GooeyButton } from "@/components/ui/GooeyButton";
import { useLiquid } from "@/components/motion/LiquidContext";

gsap.registerPlugin(ScrollTrigger);

export function FeaturedWorkSection() {
  const { reducedMotion } = useLiquid();
  const containerRef = useRef<HTMLElement | null>(null);

  // Section 7.3: Apple product-page scroll depth choreography (cards scale 0.93 -> 1 as they take focus)
  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".featured-scene-card");
      items.forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.93, opacity: 0.72 },
          {
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              end: "top 32%",
              scrub: 0.55,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={containerRef}
      id="featured-work"
      className="py-24 sm:py-36"
      aria-labelledby="featured-work-heading"
    >
      <div className="mx-auto max-w-content px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-eyebrow text-accent">Selected Engineering · 01 — 04</p>
            <h2
              id="featured-work-heading"
              className="text-section-title mt-3 font-semibold text-ink"
            >
              Featured Work
            </h2>
            <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-muted">
              Four production-minded systems spanning semantic research provenance,
              16 kHz streaming Indic voice AI, ACID manufacturing ledgers, and
              calibrated clinical computer vision.
            </p>
          </div>

          <GooeyButton href="/projects" variant="secondary">
            Explore all {PROJECTS.length} projects
            <ArrowRight className="h-4 w-4" />
          </GooeyButton>
        </div>

        <div className="mt-14 space-y-12 sm:space-y-16">
          {FEATURED_PROJECTS.map((project, idx) => (
            <div key={project.slug} className="featured-scene-card">
              <LiquidProjectCard
                project={project}
                variant="featured"
                index={idx}
                priority={idx === 0}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
