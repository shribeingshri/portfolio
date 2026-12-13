"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, ProjectEntry } from "@/data/projects";
import { LiquidProjectCard } from "@/components/liquid/LiquidProjectCard";
import { useLiquid } from "@/components/motion/LiquidContext";

type FilterCategory = "All" | ProjectEntry["filterTag"];

const FILTERS: FilterCategory[] = [
  "All",
  "AI & ML",
  "Full-Stack Systems",
  "Voice & Security",
];

export function ProjectsGalleryClient() {
  const { reducedMotion } = useLiquid();
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");

  const filtered = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.filterTag === activeFilter);
  }, [activeFilter]);

  return (
    <div className="mx-auto max-w-content px-6 pt-32 pb-28 sm:px-8 sm:pt-36">
      <div className="max-w-2xl">
        <p className="text-eyebrow text-accent">Engineering Archive · {PROJECTS.length} Systems</p>
        <h1 className="text-section-title mt-3 font-semibold text-ink">
          Built to verify, scale, and hold up under load.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          Every project below is cross-referenced from my GitHub repositories and
          hackathon deployments—complete with architecture diagrams, test counts,
          and measurable benchmarks.
        </p>
      </div>

      {/* Liquid Gooey Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by domain"
        className="glass-pill mt-10 inline-flex flex-wrap items-center gap-1 rounded-pill p-1.5"
      >
        {FILTERS.map((filter) => {
          const active = activeFilter === filter;
          const count =
            filter === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.filterTag === filter).length;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveFilter(filter)}
              className={`relative z-10 rounded-pill px-4 py-2 text-xs font-semibold tracking-tight transition-colors duration-300 sm:text-sm ${
                active ? "text-canvas" : "text-muted hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="projects-filter-blob"
                  transition={{
                    type: "spring",
                    stiffness: 195,
                    damping: 23,
                    mass: 0.9,
                  }}
                  className="absolute inset-0 -z-10 rounded-pill bg-ink shadow-sm"
                />
              )}
              <span>{filter}</span>
              <span className="ml-1.5 font-mono text-[11px] opacity-70">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Responsive Project Grid */}
      <motion.div
        layout={!reducedMotion}
        className="mt-12 grid gap-8 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.slug}
              layout={!reducedMotion}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <LiquidProjectCard
                project={project}
                index={idx}
                priority={idx < 2}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
