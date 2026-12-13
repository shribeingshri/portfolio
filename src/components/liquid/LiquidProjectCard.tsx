"use client";

import React, { useEffect, useId, useRef, useState } from "react";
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
    qualityTier,
    activeSharedSlug,
  } = useLiquid();

  const rawId = useId();
  const filterId = `liquid-card-disp-${rawId.replace(/:/g, "")}`;

  const cardRef = useRef<HTMLElement | null>(null);
  const turbRef = useRef<SVGFETurbulenceElement | null>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50 });
  const [rippleRing, setRippleRing] = useState<{
    x: number;
    y: number;
    key: number;
  } | null>(null);
  const [hovered, setHovered] = useState(false);

  const rippleEnergyRef = useRef({ scale: 0, phase: 0, target: 0 });

  // Decay displacement ripple smoothly over ~1.2s (Section 0B.5 & 6.4)
  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startDisplacementLoop = () => {
    if (reducedMotion || qualityTier === "low" || rafRef.current) return;

    const tick = () => {
      const state = rippleEnergyRef.current;
      state.scale += (state.target - state.scale) * 0.14;
      state.target *= 0.93; // ~1.2s smooth spring-like decay
      state.phase += 0.018;

      if (dispRef.current) {
        dispRef.current.setAttribute("scale", state.scale.toFixed(2));
      }
      if (turbRef.current) {
        const bfX = (0.012 + Math.sin(state.phase) * 0.002).toFixed(4);
        const bfY = (0.016 + Math.cos(state.phase) * 0.002).toFixed(4);
        turbRef.current.setAttribute("baseFrequency", `${bfX} ${bfY}`);
      }

      if (state.scale > 0.25 || state.target > 0.25) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        if (dispRef.current) dispRef.current.setAttribute("scale", "0");
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    setHovered(true);
    setPalette(project.palette);
    setCursor({
      mode: "card",
      label: "View",
      accent: project.palette.accent,
    });

    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    setRippleRing({ x, y, key: Date.now() });
    rippleEnergyRef.current.target = 18;
    startDisplacementLoop();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1);

    // Subtle 3D tilt (max ~4 deg) + sliding specular sheen
    setTilt({
      rx: (0.5 - ny) * 6.5,
      ry: (nx - 0.5) * 7.5,
      sx: nx * 100,
      sy: ny * 100,
    });

    const velocityBoost = Math.min(16, Math.hypot(e.movementX, e.movementY) * 0.55);
    rippleEnergyRef.current.target = Math.max(
      rippleEnergyRef.current.target,
      6 + velocityBoost
    );
    startDisplacementLoop();
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, sx: 50, sy: 50 });
    rippleEnergyRef.current.target = 0;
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
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
              hovered ? -5 : 0
            }px)`,
        transition: hovered
          ? "transform 180ms cubic-bezier(0.16, 1, 0.3, 1), border-color 350ms"
          : "transform 650ms cubic-bezier(0.16, 1, 0.3, 1), border-color 350ms",
      }}
      className={`glass-surface group relative flex cursor-pointer flex-col overflow-hidden rounded-card p-3.5 sm:p-4 ${
        variant === "featured" ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 lg:p-6" : ""
      }`}
    >
      {/* Inline SVG Water-Surface Displacement Shader (1 WebGL context rule compliant) */}
      {!reducedMotion && qualityTier !== "low" && (
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter id={filterId} x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence
                ref={turbRef}
                type="fractalNoise"
                baseFrequency="0.012 0.016"
                numOctaves={2}
                seed={index + 3}
                result="rippleNoise"
              />
              <feDisplacementMap
                ref={dispRef}
                in="SourceGraphic"
                in2="rippleNoise"
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {/* Idle faint slow glass shimmer + hover project-coloured aura */}
      <div
        aria-hidden="true"
        className="card-idle-shimmer pointer-events-none absolute -inset-24 -z-10 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-65"
        style={{
          background: `radial-gradient(circle at ${tilt.sx}% ${tilt.sy}%, ${project.palette.primary}33, ${project.palette.accent}18, transparent 68%)`,
        }}
      />

      {/* Specular light sheen gliding across glass surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(520px circle at ${tilt.sx}% ${tilt.sy}%, rgba(255,255,255,0.13), transparent 45%)`,
        }}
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
        <div
          className="relative h-full w-full transition-transform duration-700 ease-apple group-hover:scale-[1.025]"
          style={{
            filter:
              !reducedMotion && qualityTier !== "low" && hovered
                ? `url(#${filterId})`
                : undefined,
          }}
        >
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
              boxShadow: `0 0 36px ${project.palette.primary}`,
            }}
          />
        )}

        {/* Top Credibility Badge & GitHub Language Chip */}
        <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-10 flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-pill border border-white/20 bg-slate-950/75 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: project.palette.accent }}
            />
            {project.badge}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-pill border border-white/15 bg-slate-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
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
            <p
              className="text-eyebrow"
              style={{ color: project.palette.accent }}
            >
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
                className="inline-flex items-center gap-1.5 rounded-pill border border-hairline bg-surface/65 px-3 py-1 text-xs text-muted"
              >
                <strong className="font-semibold text-ink">{metric.value}</strong>
                <span className="truncate">{metric.label}</span>
              </span>
            ))}
          </div>

          {/* GitHub Mini Language Bar (Section 0A Extra) */}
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

        {/* Action Links Row (GitHub, Live Demo, Video Demo, Case Study) */}
        <div
          data-external-action="true"
          className="mt-5 flex flex-wrap items-center gap-2 border-t border-hairline pt-4"
        >
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-pill border border-hairline bg-surface/70 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent/50"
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
              className="inline-flex items-center gap-1.5 rounded-pill border border-hairline bg-surface/70 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent/50"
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
              className="inline-flex items-center gap-1.5 rounded-pill border border-hairline bg-surface/70 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent/50"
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
