"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { LiquidPalette, useLiquid } from "@/components/motion/LiquidContext";

interface GooeyButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  download?: boolean | string;
  type?: "button" | "submit";
  disabled?: boolean;
  palette?: LiquidPalette;
  className?: string;
  ariaLabel?: string;
}

export function GooeyButton({
  children,
  href,
  onClick,
  variant = "primary",
  external = false,
  download,
  type = "button",
  disabled = false,
  palette,
  className = "",
  ariaLabel,
}: GooeyButtonProps) {
  const { navigateWithLiquid, reducedMotion } = useLiquid();
  const ref = useRef<HTMLDivElement | null>(null);
  const blobRef = useRef<HTMLSpanElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const updateOriginDOM = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    const blob = blobRef.current;
    if (!el || !blob) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    blob.style.left = `${x.toFixed(1)}%`;
    blob.style.top = `${y.toFixed(1)}%`;
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    updateOriginDOM(e);
    setHovered(true);
    if (ref.current && !reducedMotion) {
      ref.current.style.willChange = "transform";
    }
  };

  // Zero React state updates on pointermove: mutate transform directly on ref
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const mx = Math.max(-7, Math.min(7, (e.clientX - cx) * 0.16));
    const my = Math.max(-5, Math.min(5, (e.clientY - cy) * 0.16));
    ref.current.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    updateOriginDOM(e);
    setHovered(false);
    if (ref.current) {
      ref.current.style.transform = "translate3d(0, 0, 0)";
      ref.current.style.willChange = "auto";
    }
  };

  const handleInternalClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (
      external ||
      download ||
      !href ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("#") ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    navigateWithLiquid(href, { palette });
  };

  const baseStyles =
    variant === "primary"
      ? "bg-ink text-canvas border border-transparent shadow-lg"
      : variant === "secondary"
      ? "glass-pill text-ink hover:border-accent/40"
      : "text-ink border border-hairline hover:border-accent/40";

  const blobFill =
    variant === "primary"
      ? "linear-gradient(135deg, var(--liquid-1), var(--liquid-2), var(--liquid-3))"
      : "var(--color-accent-soft)";

  const inner = (
    <motion.div
      ref={ref}
      whileHover={reducedMotion ? undefined : { scale: 1.03 }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 175, damping: 21, mass: 1 }}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-pill px-6 py-3.5 text-sm font-medium tracking-tight transition-[transform,colors] duration-200 ease-apple ${baseStyles} ${
        disabled ? "pointer-events-none opacity-50" : ""
      } ${className}`}
    >
      <span
        ref={blobRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[260%] w-[220%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-500 ease-apple"
        style={{
          background: blobFill,
          transform: `translate(-50%, -50%) scale(${hovered ? 1 : 0})`,
        }}
      />
      <span
        className={`relative z-10 inline-flex items-center gap-2 transition-colors duration-300 ${
          variant === "primary" && hovered ? "text-white" : ""
        }`}
      >
        {children}
      </span>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={handleInternalClick}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        download={download}
        aria-label={ariaLabel}
        className="inline-block rounded-pill"
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className="inline-block rounded-pill"
    >
      {inner}
    </button>
  );
}
