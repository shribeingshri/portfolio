"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useLiquid } from "@/components/motion/LiquidContext";

export function ThemeToggle() {
  const { reducedMotion } = useLiquid();
  const [resolvedDark, setResolvedDark] = useState(true);
  const [stretching, setStretching] = useState(false);

  useEffect(() => {
    const computeRenderedScheme = () => {
      const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
      const stored = meta?.content;
      if (stored === "dark") return true;
      if (stored === "light") return false;
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    };

    const sync = () => setResolvedDark(computeRenderedScheme());
    sync();

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  // Two-state toggle reverting to system default when target matches OS preference
  // (per Modern Web Guidance dark-mode-toggle specification)
  const toggleTheme = () => {
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const targetDark = !resolvedDark;
    const targetLiteral = targetDark ? "dark" : "light";
    const systemLiteral = systemDark ? "dark" : "light";

    let meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "color-scheme";
      document.head.appendChild(meta);
    }

    try {
      if (targetLiteral === systemLiteral) {
        localStorage.removeItem("color-scheme");
        meta.content = "light dark";
        document.documentElement.removeAttribute("data-theme");
      } else {
        localStorage.setItem("color-scheme", targetLiteral);
        meta.content = targetLiteral;
        document.documentElement.setAttribute("data-theme", targetLiteral);
      }
    } catch {
      meta.content = targetLiteral;
      document.documentElement.setAttribute("data-theme", targetLiteral);
    }

    setResolvedDark(targetDark);
    if (!reducedMotion) {
      setStretching(true);
      window.setTimeout(() => setStretching(false), 260);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={resolvedDark ? "Switch to light theme" : "Switch to dark theme"}
      title={resolvedDark ? "Switch to light theme" : "Switch to dark theme"}
      className="relative inline-flex h-9 w-[60px] items-center rounded-pill border border-hairline bg-surface/80 p-1 transition-colors duration-300 hover:border-accent/40"
    >
      <Sun
        aria-hidden="true"
        className="ml-1.5 h-3.5 w-3.5 text-amber-500/80 transition-opacity"
      />
      <Moon
        aria-hidden="true"
        className="ml-auto mr-1.5 h-3.5 w-3.5 text-indigo-300/80 transition-opacity"
      />
      {/* Elongating liquid knob (Section 6.5) */}
      <motion.span
        aria-hidden="true"
        animate={{
          x: resolvedDark ? 24 : 0,
          scaleX: stretching ? 1.28 : 1,
          scaleY: stretching ? 0.86 : 1,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 20, mass: 0.9 }}
        className="absolute left-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-ink text-canvas shadow-sm"
      >
        {resolvedDark ? (
          <Moon className="h-3.5 w-3.5" />
        ) : (
          <Sun className="h-3.5 w-3.5" />
        )}
      </motion.span>
    </button>
  );
}
