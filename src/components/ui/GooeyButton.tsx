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

  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const [blobOrigin, setBlobOrigin] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const updateOrigin = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    setBlobOrigin({ x, y });
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    updateOrigin(e);
    setHovered(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    // Magnetic shift within button proximity (Section 9)
    setMagnet({
      x: Math.max(-7, Math.min(7, dx * 0.16)),
      y: Math.max(-5, Math.min(5, dy * 0.16)),
    });
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    updateOrigin(e);
    setHovered(false);
    setMagnet({ x: 0, y: 0 });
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
      animate={{ x: magnet.x, y: magnet.y }}
      whileHover={reducedMotion ? undefined : { scale: 1.03 }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 175, damping: 21, mass: 1 }}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-pill px-6 py-3.5 text-sm font-medium tracking-tight transition-colors duration-300 ${baseStyles} ${
        disabled ? "pointer-events-none opacity-50" : ""
      } ${className}`}
    >
      {/* Directional pouring liquid blob (Section 6.5) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute h-[260%] w-[220%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-500 ease-apple"
        style={{
          left: `${blobOrigin.x}%`,
          top: `${blobOrigin.y}%`,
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
