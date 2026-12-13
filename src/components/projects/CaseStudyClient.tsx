"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { ProjectEntry, ProjectMetric } from "@/data/projects";
import { BLUR_PLACEHOLDERS } from "@/data/blurPlaceholders";
import { GooeyButton } from "@/components/ui/GooeyButton";
import { LiquidLink } from "@/components/liquid/LiquidLink";
import { useLiquid } from "@/components/motion/LiquidContext";

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Scene 6: Smooth count-up metric chip with rising liquid fill animation
function LiquidResultChip({
  metric,
  accent,
  primary,
  reducedMotion,
  index,
}: {
  metric: ProjectMetric;
  accent: string;
  primary: string;
  reducedMotion: boolean;
  index: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [displayNum, setDisplayNum] = useState(
    reducedMotion ? metric.numericValue ?? 0 : 0
  );

  useEffect(() => {
    if (!inView || metric.numericValue === undefined) return;
    if (reducedMotion) {
      setDisplayNum(metric.numericValue);
      return;
    }

    const target = metric.numericValue;
    const duration = 1100;
    const start = performance.now();
    let raf = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Apple ease-out curve approximation
      const eased = 1 - Math.pow(1 - t, 4);
      setDisplayNum(target * eased);
      if (t < 1) {
        raf = window.requestAnimationFrame(step);
      } else {
        setDisplayNum(target);
      }
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, metric.numericValue, reducedMotion]);

  const formatted =
    metric.numericValue !== undefined
      ? `${metric.prefix || ""}${
          metric.decimals ? displayNum.toFixed(metric.decimals) : Math.round(displayNum)
        }${metric.suffix || ""}`
      : metric.value;

  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.75, delay: index * 0.08, ease: APPLE_EASE }}
      className="glass-surface relative overflow-hidden rounded-card p-6"
    >
      {/* Rising liquid fill backdrop */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 1.25, delay: 0.1 + index * 0.08, ease: APPLE_EASE }}
        className="pointer-events-none absolute inset-0 -z-10 origin-bottom opacity-20"
        style={{
          background: `linear-gradient(180deg, transparent 15%, ${primary}66 70%, ${accent}aa 100%)`,
        }}
      />
      <p className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {formatted}
      </p>
      <p className="mt-2 text-xs font-medium leading-snug text-muted sm:text-sm">
        {metric.label}
      </p>
    </motion.div>
  );
}

export function CaseStudyClient({
  project,
  nextProject,
}: {
  project: ProjectEntry;
  nextProject: ProjectEntry;
}) {
  const { setPalette, resetPalette, reducedMotion } = useLiquid();
  const solutionRef = useRef<HTMLDivElement | null>(null);
  const solutionInView = useInView(solutionRef, { amount: 0.35 });

  // Tint the ambient WebGL liquid canvas to this project's colour identity (Section 0B.4)
  useEffect(() => {
    setPalette(project.palette);
    return () => resetPalette();
  }, [project.palette, setPalette, resetPalette]);

  // Scene 2: Shift liquid from cooler problem tone to warmer/brighter solution tone on scroll
  useEffect(() => {
    if (solutionInView) {
      setPalette({
        primary: project.palette.accent,
        secondary: project.palette.primary,
        accent: project.palette.secondary,
      });
    } else {
      setPalette(project.palette);
    }
  }, [solutionInView, project.palette, setPalette]);

  const coverBlur = BLUR_PLACEHOLDERS[project.coverImage];

  return (
    <article className="mx-auto max-w-content px-6 pt-28 pb-24 sm:px-8 sm:pt-36">
      {/* Back breadcrumb */}
      <LiquidLink
        href="/projects"
        className="apple-link text-xs font-semibold uppercase tracking-wider text-muted hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All Projects
      </LiquidLink>

      {/* Scene 1: Hero — Title condenses out of liquid, cover sharpens from blur */}
      <header className="mt-7">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="inline-flex items-center gap-2 rounded-pill border border-hairline bg-surface/80 px-3.5 py-1 text-xs font-semibold text-ink"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: project.palette.accent }}
            />
            {project.badge}
          </span>
          <span className="text-xs font-medium text-muted">
            {project.category} · {project.year}
          </span>
        </div>

        <h1 className="text-hero mt-5 max-w-4xl font-semibold text-ink">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
              animate={reducedMotion ? undefined : { y: "0%", opacity: 1 }}
              transition={{ duration: 0.88, ease: APPLE_EASE }}
              className="block"
            >
              {project.name}
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.14, ease: APPLE_EASE }}
          className="mt-5 max-w-[65ch] text-lg leading-relaxed text-muted sm:text-xl"
        >
          {project.oneLiner}
        </motion.p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-hairline py-4 text-xs text-muted sm:text-sm">
          <div>
            <span className="font-semibold text-ink">Role:</span> {project.role}
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <GooeyButton
              href={project.links.github}
              external
              variant="secondary"
              className="!px-4 !py-2 !text-xs"
            >
              <Github className="h-3.5 w-3.5" />
              Source Code
            </GooeyButton>
            {project.links.live && (
              <GooeyButton
                href={project.links.live}
                external
                variant="primary"
                palette={project.palette}
                className="!px-4 !py-2 !text-xs"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Deployment
              </GooeyButton>
            )}
            {project.links.video && (
              <GooeyButton
                href={project.links.video}
                external
                variant="secondary"
                className="!px-4 !py-2 !text-xs"
              >
                <PlayCircle className="h-3.5 w-3.5" />
                Watch Demo
              </GooeyButton>
            )}
          </div>
        </div>

        {/* Frosted-Glass Hero Cover Frame */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.98, filter: "blur(10px)" }}
          animate={reducedMotion ? undefined : { opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.95, delay: 0.1, ease: APPLE_EASE }}
          style={{ viewTransitionName: "project-cover" }}
          className="glass-surface mt-10 overflow-hidden rounded-[28px] p-3 sm:p-4"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-hairline">
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1140px"
              placeholder={coverBlur ? "blur" : "empty"}
              blurDataURL={coverBlur}
              className="object-cover"
            />
          </div>
        </motion.div>
      </header>

      {/* Scene 6 (Moved high for recruiter impact): Measurable Results Chips */}
      <section className="mt-16" aria-labelledby="results-heading">
        <p className="text-eyebrow" style={{ color: project.palette.accent }}>
          Verified Outcomes
        </p>
        <h2 id="results-heading" className="sr-only">
          Measurable Results
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {project.results.map((metric, idx) => (
            <LiquidResultChip
              key={metric.label}
              metric={metric}
              accent={project.palette.accent}
              primary={project.palette.primary}
              reducedMotion={reducedMotion}
              index={idx}
            />
          ))}
        </div>
      </section>

      {/* Overview + Scene 2: Problem to Solution */}
      <section className="mt-20 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-eyebrow" style={{ color: project.palette.accent }}>
            Executive Summary
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Why this system exists.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {project.overview}
          </p>
        </div>

        <div className="grid gap-6 lg:col-span-8">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.78, ease: APPLE_EASE }}
            className="glass-surface rounded-card p-6 sm:p-8"
          >
            <span className="text-eyebrow text-subtle">01 · The Problem</span>
            <p className="mt-3 text-base leading-relaxed text-ink/90">
              {project.problem}
            </p>
          </motion.div>

          <motion.div
            ref={solutionRef}
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.78, delay: 0.08, ease: APPLE_EASE }}
            className="glass-surface rounded-card p-6 sm:p-8"
            style={{
              borderColor: `color-mix(in srgb, ${project.palette.accent} 38%, var(--border-hairline))`,
            }}
          >
            <span
              className="text-eyebrow"
              style={{ color: project.palette.accent }}
            >
              02 · Engineering Solution
            </span>
            <p className="mt-3 text-base leading-relaxed text-ink/90">
              {project.solution}
            </p>

            <ul className="mt-6 space-y-3 border-t border-hairline pt-5">
              {project.keyFeatures.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: project.palette.accent }}
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Scene 5: Interactive SVG Architecture Diagram (lines draw like flowing liquid) */}
      <section className="mt-24" aria-labelledby="architecture-heading">
        <div className="max-w-2xl">
          <p className="text-eyebrow" style={{ color: project.palette.accent }}>
            System Topology
          </p>
          <h2
            id="architecture-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            Architecture & Data Flow
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {project.architectureSummary}
          </p>
        </div>

        <div className="glass-surface mt-8 overflow-hidden rounded-[28px] p-6 sm:p-8">
          {/* Vector SVG Pipeline Flow with Liquid Path Drawing */}
          <div className="relative">
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 70"
              className="hidden h-14 w-full lg:block"
            >
              <defs>
                <linearGradient
                  id={`arch-grad-${project.slug}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor={project.palette.primary} />
                  <stop offset="50%" stopColor={project.palette.secondary} />
                  <stop offset="100%" stopColor={project.palette.accent} />
                </linearGradient>
              </defs>
              <path
                d="M 110 35 C 240 35, 260 35, 380 35 C 500 35, 520 35, 640 35 C 760 35, 790 35, 890 35"
                fill="none"
                stroke="var(--border-hairline)"
                strokeWidth="3"
                strokeDasharray="6 6"
              />
              <motion.path
                d="M 110 35 C 240 35, 260 35, 380 35 C 500 35, 520 35, 640 35 C 760 35, 790 35, 890 35"
                fill="none"
                stroke={`url(#arch-grad-${project.slug})`}
                strokeWidth="3.5"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                initial={reducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 1 }}
                whileInView={{ strokeDashoffset: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.4, ease: APPLE_EASE }}
              />
            </svg>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.architectureNodes.map((node, idx) => (
                <motion.div
                  key={node.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.72,
                    delay: idx * 0.12,
                    ease: APPLE_EASE,
                  }}
                  className="rounded-2xl border border-hairline bg-elevated/75 p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-subtle">
                      0{idx + 1} · {node.layer.toUpperCase()}
                    </span>
                    <Layers
                      className="h-4 w-4"
                      style={{ color: project.palette.accent }}
                    />
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-ink">
                    {node.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {node.subtitle}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Grouped Tech Stack Pills */}
          <div className="mt-8 grid gap-4 border-t border-hairline pt-6 sm:grid-cols-2 lg:grid-cols-5">
            {Object.entries(project.techStack).map(([group, items]) =>
              items && items.length > 0 ? (
                <div key={group}>
                  <p className="text-eyebrow text-subtle">{group}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-pill border border-hairline bg-surface/80 px-2.5 py-1 text-xs font-medium text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null
            )}
          </div>
        </div>
      </section>

      {/* Scene 4: Demo Video / Live Interactive Frame waking up with light pulse */}
      {(project.links.video || project.links.live) && (
        <motion.section
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: APPLE_EASE }}
          className="mt-24"
          aria-labelledby="demo-spotlight-heading"
        >
          <div
            className="glass-surface relative overflow-hidden rounded-[28px] p-7 sm:p-10"
            style={{
              boxShadow: `0 0 70px -24px ${project.palette.primary}`,
            }}
          >
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <span
                  className="inline-flex items-center gap-1.5 text-eyebrow"
                  style={{ color: project.palette.accent }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Product in Action
                </span>
                <h2
                  id="demo-spotlight-heading"
                  className="mt-2 text-2xl font-semibold tracking-tight text-ink"
                >
                  {project.links.video
                    ? "Watch the real-time voice & workflow walkthrough"
                    : `Try ${project.shortName} live in your browser`}
                </h2>
                <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-muted">
                  {project.links.video
                    ? "Recorded end-to-end demonstrations showing spoken Indic/English streaming, mid-sentence barge-in, and structured NHM clinical record generation."
                    : "Deployed on Vercel with pre-seeded demo workflows so recruiters and engineers can inspect the live interface immediately."}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {project.links.video && (
                  <GooeyButton
                    href={project.links.video}
                    external
                    variant="primary"
                    palette={project.palette}
                  >
                    <PlayCircle className="h-4 w-4" />
                    English Voice Demo
                  </GooeyButton>
                )}
                {project.links.videoSecondary && (
                  <GooeyButton
                    href={project.links.videoSecondary}
                    external
                    variant="secondary"
                  >
                    <PlayCircle className="h-4 w-4" />
                    Tamil Voice Demo
                  </GooeyButton>
                )}
                {project.links.live && (
                  <GooeyButton
                    href={project.links.live}
                    external
                    variant={project.links.video ? "secondary" : "primary"}
                    palette={project.palette}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Live App
                  </GooeyButton>
                )}
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* Scene 3: Staggered Frosted-Glass Screenshots Gallery */}
      {project.screenshots.length > 0 && (
        <section className="mt-24" aria-labelledby="screenshots-heading">
          <p className="text-eyebrow" style={{ color: project.palette.accent }}>
            Visual Evidence
          </p>
          <h2
            id="screenshots-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            Screens & Evaluation Artifacts
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {project.screenshots.map((shot, idx) => {
              const blur = BLUR_PLACEHOLDERS[shot.src];
              return (
                <motion.figure
                  key={shot.src}
                  initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: 0.8,
                    delay: (idx % 2) * 0.1,
                    ease: APPLE_EASE,
                  }}
                  className="glass-surface group overflow-hidden rounded-card p-3.5"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-hairline bg-slate-950/50">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 540px"
                      placeholder={blur ? "blur" : "empty"}
                      blurDataURL={blur}
                      className="object-cover transition-transform duration-700 ease-apple group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="mt-3 px-1.5 pb-1 text-xs leading-relaxed text-muted sm:text-sm">
                    {shot.caption}
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </section>
      )}

      {/* Learnings & Next Steps */}
      <section className="mt-24" aria-labelledby="learnings-heading">
        <div className="glass-surface rounded-[28px] p-7 sm:p-10">
          <p className="text-eyebrow" style={{ color: project.palette.accent }}>
            Engineering Takeaways
          </p>
          <h2
            id="learnings-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-ink"
          >
            What I learned & what comes next
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {project.learnings.map((line, idx) => (
              <div
                key={line}
                className="rounded-2xl border border-hairline bg-elevated/60 p-5"
              >
                <span className="font-mono text-xs font-semibold text-subtle">
                  {idx === project.learnings.length - 1
                    ? "NEXT STEP"
                    : `INSIGHT 0${idx + 1}`}
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {line}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scene 7: Next Project Flood Transition Card */}
      <section className="mt-24" aria-label="Next project">
        <LiquidLink
          href={`/projects/${nextProject.slug}`}
          palette={nextProject.palette}
          sharedSlug={nextProject.slug}
          onPointerEnter={() => setPalette(nextProject.palette)}
          onPointerLeave={() => setPalette(project.palette)}
          className="glass-surface group relative block overflow-hidden rounded-[32px] p-8 transition-transform duration-500 ease-apple hover:-translate-y-1 sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-20 transition-opacity duration-500 group-hover:opacity-55"
            style={{
              background: `linear-gradient(135deg, ${nextProject.palette.primary}, ${nextProject.palette.secondary}, ${nextProject.palette.accent})`,
            }}
          />
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p
                className="text-eyebrow"
                style={{ color: nextProject.palette.accent }}
              >
                Next Case Study · {nextProject.category}
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
                {nextProject.name}
              </h3>
              <p className="mt-2 max-w-[58ch] text-sm text-muted sm:text-base">
                {nextProject.oneLiner}
              </p>
            </div>

            <span className="glass-pill inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-ink transition-transform duration-300 ease-apple group-hover:scale-110">
              <ArrowRight className="h-5 w-5" />
            </span>
          </div>
        </LiquidLink>
      </section>
    </article>
  );
}
