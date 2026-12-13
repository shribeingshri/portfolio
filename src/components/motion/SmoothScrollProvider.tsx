"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useLiquid } from "./LiquidContext";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const { reducedMotion } = useLiquid();
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const updateNativeProgress = () => {
      if (!progressRef.current) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressRef.current.style.transform = `scaleX(${ratio})`;
    };

    if (reducedMotion) {
      window.addEventListener("scroll", updateNativeProgress, { passive: true });
      updateNativeProgress();
      return () => window.removeEventListener("scroll", updateNativeProgress);
    }

    // Section 5.5: Lenis lerp 0.09 synced directly to GSAP's ticker
    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", (e: { progress: number }) => {
      ScrollTrigger.update();
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${e.progress || 0})`;
      }
    });

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Refresh ScrollTrigger & reset scroll position on route change
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return (
    <>
      {/* Thin top accent scroll progress bar (Section 9) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0"
          style={{
            background:
              "linear-gradient(90deg, var(--liquid-1), var(--liquid-2), var(--liquid-3))",
          }}
        />
      </div>
      {children}
    </>
  );
}
