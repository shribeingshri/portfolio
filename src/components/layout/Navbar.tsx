"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Menu, Pause, Play, Sparkles, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { LiquidLink } from "@/components/liquid/LiquidLink";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useLiquid } from "@/components/motion/LiquidContext";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Open Source", href: "/open-source" },
  { label: "About", href: "/about" },
  { label: "HireMe", href: "/hire-me" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const {
    triggerSplash,
    ambientPaused,
    toggleAmbientPaused,
    reducedMotion,
    resetPalette,
  } = useLiquid();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [splashToast, setSplashToast] = useState(false);

  useEffect(() => {
    let prev = window.scrollY > 36;
    setScrolled(prev);
    const onScroll = () => {
      const next = window.scrollY > 36;
      if (next !== prev) {
        prev = next;
        setScrolled(next);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogoSplash = () => {
    triggerSplash();
    resetPalette();
    setSplashToast(true);
    window.setTimeout(() => setSplashToast(false), 1400);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5">
      <nav
        aria-label="Primary"
        className={`glass-pill pointer-events-auto flex items-center justify-between gap-2 rounded-pill transition-all duration-500 ease-apple ${
          scrolled
            ? "w-full max-w-[980px] px-3.5 py-2 shadow-xl"
            : "w-full max-w-[1140px] px-4 py-2.5 sm:px-5"
        }`}
      >
        {/* Brand mark + Liquid Splash Easter Egg (Section 9) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleLogoSplash}
            aria-label="Splash liquid background"
            title="Click for a liquid ripple splash"
            className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface/70 text-xs font-bold tracking-tight transition-transform duration-300 ease-apple hover:scale-105 active:scale-95"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full opacity-35 transition-opacity group-hover:opacity-70"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, var(--liquid-3), var(--liquid-1))",
              }}
            />
            <span className="relative z-10">SV</span>
          </button>
          <LiquidLink
            href="/"
            className="hidden text-sm font-semibold tracking-tight text-ink sm:inline-block"
          >
            {PROFILE.name}
          </LiquidLink>
          <AnimatePresence>
            {splashToast && (
              <motion.span
                initial={{ opacity: 0, y: 6, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.92 }}
                className="hidden items-center gap-1 rounded-pill bg-accent-soft px-2.5 py-0.5 text-[11px] font-medium text-accent lg:inline-flex"
              >
                <Sparkles className="h-3 w-3" /> Ripple
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop navigation links with sliding gooey active blob (Section 3 & 6.5) */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href} className="relative">
                <LiquidLink
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative z-10 inline-flex items-center rounded-pill px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-300 ${
                    active ? "text-canvas" : "text-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-liquid-active-blob"
                      transition={{
                        type: "spring",
                        stiffness: 190,
                        damping: 23,
                        mass: 0.95,
                      }}
                      className="absolute inset-0 -z-10 rounded-pill bg-ink shadow-sm"
                    />
                  )}
                  {item.label}
                </LiquidLink>
              </li>
            );
          })}
        </ul>

        {/* Right utilities: GitHub, Ambient Motion Pause (WCAG 2.2.2), Theme Toggle, Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Shriram VS on GitHub"
            title="GitHub (@shribeingshri)"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface/60 text-muted transition-colors duration-200 hover:border-accent/40 hover:text-ink"
          >
            <Github className="h-4 w-4" />
          </a>

          {!reducedMotion && (
            <button
              type="button"
              onClick={toggleAmbientPaused}
              aria-label={
                ambientPaused
                  ? "Play ambient liquid background"
                  : "Pause ambient liquid background"
              }
              title={
                ambientPaused ? "Play ambient liquid" : "Pause ambient liquid"
              }
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface/60 text-muted transition-colors duration-200 hover:border-accent/40 hover:text-ink sm:inline-flex"
            >
              {ambientPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>
          )}

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface/70 text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile frosted drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface pointer-events-auto fixed inset-x-4 top-[74px] z-50 rounded-card p-4 md:hidden"
          >
            <ul className="grid gap-1.5">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <LiquidLink
                      href={item.href}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                        active
                          ? "bg-ink text-canvas"
                          : "text-ink hover:bg-accent-soft"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.href === "/hire-me" && (
                        <span className="inline-flex items-center gap-1.5 text-xs opacity-80">
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                          Fast-lane
                        </span>
                      )}
                    </LiquidLink>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
