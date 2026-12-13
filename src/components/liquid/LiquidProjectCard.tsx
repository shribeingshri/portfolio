"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, PlayCircle, Star } from "lucide-react";
import { ProjectEntry } from "@/data/projects";
import { BLUR_PLACEHOLDERS } from "@/data/blurPlaceholders";
import { useLiquid } from "@/components/motion/LiquidContext";

interface LiquidProjectCardProps {
  project: ProjectEntry;
  priority?: boolean;
  index?: number;
  variant?: "featured" | "grid";
}

export function LiquidProjectCard({
  project,
  priority = false,
  index = 0,
  variant = "grid",
}: LiquidProjectCardProps) {
  const {
    setPalette,
    resetPalette,
    setCursor,
    resetCursor,
    navigateWithLiquid,
    reducedMotion,
    activeSharedSlug,
  } = useLiquid();

  const cardRef = useRef<HTMLElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);

  const [rippleRing, setRippleRing] = useState<{
    x: number;
    y: number;
    key: number;
  } | null>(null);

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    setPalette(project.palette);
    setCursor({
      mode: "card",
      label: "View",
      accent: project.palette.accent,
    });

    if (reducedMotion || !cardRef.current) return;
    cardRef.current.style.willChange = "transform";
    cardRef.current.style.transition =
      "transform 180ms cubic-bezier(0.16, 1, 0.3, 1), border-color 350ms";

    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    setRippleRing({ x, y, key: Date.now() });
  };

  // Zero React state updates on pointermove: mutate transform & sheen directly on DOM refs
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1);

    const rx = (0.5 - ny) * 5.5;
    const ry = (nx - 0.5) * 6.5;
    const sx = (nx * 100).toFixed(1);
    const sy = (ny * 100).toFixed(1);

    cardRef.current.style.transform = `perspective(1200px) rotateX(${rx.toFixed(
      2
    )}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -5px, 0)`;

    if (sheenRef.current) {
      sheenRef.current.style.background = `radial-gradient(500px circle at ${sx}% ${sy}%, rgba(255,255,255,0.14), transparent 45%)`;
    }
    if (auraRef.current) {
      auraRef.current.style.background = `radial-gradient(circle at ${sx}% ${sy}%, ${project.palette.primary}33, ${project.palette.accent}18, transparent 68%)`;
    }
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transition =
        "transform 650ms cubic-bezier(0.16, 1, 0.3, 1), border-color 350ms";
      cardRef.current.style.transform =
        "perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
      cardRef.current.style.willChange = "auto";
    }
    resetCursor();
    resetPalette();
  };

  const handleOpenCaseStudy = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest("[data-external-action='true']")) return;
    navigateWithLiquid(`/projects/${project.slug}`, {
      palette: project.palette,
      sharedSlug: project.slug,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      const target = e.target as HTMLElement;
      if (target.closest("[data-external-action='true']")) return;
      e.preventDefault();
      navigateWithLiquid(`/projects/${project.slug}`, {
        palette: project.palette,
        sharedSlug: project.slug,
      });
    }
  };

  const blurUrl = BLUR_PLACEHOLDERS[project.coverImage];
  const isSharedActive = activeSharedSlug === project.slug;

  return (
    <motion.article
      ref={cardRef}
      data-cursor="card"
      tabIndex={0}
      role="link"
      aria-label={`Open case study for ${project.name}`}
      onClick={handleOpenCaseStudy}
      onKeyDown={handleKeyDown}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.8,
        delay: Math.min(index * 0.08, 0.28),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`glass-surface group relative flex cursor-pointer flex-col overflow-hidden rounded-card p-3.5 sm:p-4 ${
        variant === "featured"
          ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 lg:p-6"
          : ""
      }`}
    >
      {/* Idle faint slow glass shimmer + hover project-coloured aura */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="card-idle-shimmer pointer-events-none absolute -inset-24 -z-10 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-65"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${project.palette.primary}33, ${project.palette.accent}18, transparent 68%)`,
        }}
      />

      {/* Specular light sheen gliding across glass surface */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Frosted-Glass Framed Cover Media (16:10) */}
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-hairline bg-slate-950/60 ${
          variant === "featured" ? "lg:col-span-7" : ""
        }`}
        style={{
          viewTransitionName: isSharedActive ? "project-cover" : undefined,
        }}
      >
        <div className="relative h-full w-full transition-transform duration-700 ease-apple group-hover:scale-[1.025]">
          <Image
            src={project.coverImage}
            alt={project.coverAlt}
            fill
            sizes={
              variant === "featured"
                ? "(max-width: 1024px) 100vw, 58vw"
                : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
            }
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            placeholder={blurUrl ? "blur" : "empty"}
            blurDataURL={blurUrl}
            className="object-cover"
          />
        </div>

        {/* Radiating entry water ripple ring */}
        {rippleRing && !reducedMotion && (
          <motion.span
            key={rippleRing.key}
            aria-hidden="true"
            initial={{ scale: 0.15, opacity: 0.65 }}
            animate={{ scale: 3.4, opacity: 0 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
            style={{
              left: `${rippleRing.x}%`,
              top: `${rippleRing.y}%`,
              borderColor: project.palette.accent,
              boxShadow: `0 0 28px ${project.palette.primary}`,
            }}
          />
        )}

        {/* Top Credibility Badge & GitHub Language Chip (no redundant backdrop-filter inside card) */}
        <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-white/20 bg-slate-950/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: project.palette.accent }}
            />
            {project.badge}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-pill border border-white/15 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-200">
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor:
                  project.githubMeta.languages[0]?.color || project.palette.accent,
              }}
            />
            {project.githubMeta.primaryLanguage}
            {project.githubMeta.stars > 0 && (
              <span className="ml-1 inline-flex items-center gap-0.5 text-amber-300">
                <Star className="h-3 w-3 fill-current" />
                {project.githubMeta.stars}
              </span>
            )}
          </span>
        </div>
      </div>

      {/* Content Column */}
      <div
        className={`flex flex-1 flex-col justify-between pt-5 ${
          variant === "featured" ? "lg:col-span-5 lg:pt-0" : "px-1.5 pb-1.5"
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-eyebrow" style={{ color: project.palette.accent }}>
              {project.category}
            </p>
            <span className="font-mono text-xs text-subtle">{project.year}</span>
          </div>

          <h3 className="mt-2 flex items-center justify-between gap-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            <span>{project.name}</span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-subtle transition-transform duration-300 ease-apple group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
            {project.oneLiner}
          </p>

          {/* Key Measurable Outcomes Chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            {project.results.slice(0, 2).map((metric) => (
              <span
                key={metric.label}
                className="inline-flex items-center gap-1.5 rounded-pill border border-hairline bg-elevated/70 px-3 py-1 text-xs text-muted"
              >
                <strong className="font-semibold text-ink">{metric.value}</strong>
                <span className="truncate">{metric.label}</span>
              </span>
            ))}
          </div>

          {/* GitHub Mini Language Bar */}
          <div
            aria-label="Repository language distribution"
            className="mt-4 flex h-1.5 w-full overflow-hidden rounded-full bg-hairline"
          >
            {project.githubMeta.languages.map((lang) => (
              <span
                key={lang.name}
                title={`${lang.name}: ${lang.pct}%`}
                style={{
                  width: `${lang.pct}%`,
                  backgroundColor: lang.color,
                }}
              />
            ))}
          </div>
        </div>

        {/* Action Links Row */}
        <div
          data-external-action="true"
          className="mt-5 flex flex-wrap items-center gap-2 border-t border-hairline pt-4"
        >
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-pill border border-hairline bg-elevated/70 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent/50"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>

          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-pill border border-hairline bg-elevated/70 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent/50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}

          {project.links.video && (
            <a
              href={project.links.video}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-pill border border-hairline bg-elevated/70 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent/50"
            >
              <PlayCircle className="h-3.5 w-3.5" />
              Video Demo
            </a>
          )}

          <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-accent">
            Case study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
