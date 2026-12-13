"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

export type QualityTier = "high" | "mid" | "low";

export interface LiquidPalette {
  primary: string;
  secondary: string;
  accent: string;
}

export const DEFAULT_PALETTE: LiquidPalette = {
  primary: "#4f46e5",
  secondary: "#7c3aed",
  accent: "#06b6d4",
};

interface TransitionState {
  phase: "idle" | "covering" | "revealing";
  palette: LiquidPalette;
}

interface CursorState {
  mode: "default" | "card" | "magnetic" | "text";
  label: string;
  accent: string;
}

interface LiquidContextValue {
  palette: LiquidPalette;
  setPalette: (palette: LiquidPalette) => void;
  resetPalette: () => void;
  qualityTier: QualityTier;
  downgradeQualityTier: () => void;
  reducedMotion: boolean;
  ambientPaused: boolean;
  toggleAmbientPaused: () => void;
  splashCount: number;
  triggerSplash: () => void;
  cursor: CursorState;
  setCursor: (next: Partial<CursorState>) => void;
  resetCursor: () => void;
  transition: TransitionState;
  activeSharedSlug: string | null;
  navigateWithLiquid: (
    href: string,
    opts?: { palette?: LiquidPalette; sharedSlug?: string }
  ) => void;
}

const LiquidContext = createContext<LiquidContextValue | null>(null);

export function LiquidProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [palette, setPaletteState] = useState<LiquidPalette>(DEFAULT_PALETTE);
  const [qualityTier, setQualityTier] = useState<QualityTier>("high");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ambientPaused, setAmbientPaused] = useState(false);
  const [splashCount, setSplashCount] = useState(0);
  const [activeSharedSlug, setActiveSharedSlug] = useState<string | null>(null);

  const [cursor, setCursorState] = useState<CursorState>({
    mode: "default",
    label: "",
    accent: DEFAULT_PALETTE.accent,
  });

  const [transition, setTransition] = useState<TransitionState>({
    phase: "idle",
    palette: DEFAULT_PALETTE,
  });

  const navTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);

  // Detect prefers-reduced-motion & device hardware quality tier
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);

    const cores = navigator.hardwareConcurrency || 4;
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;
    const isMobile = window.matchMedia("(pointer: coarse)").matches;
    let hasWebGL = false;
    try {
      const c = document.createElement("canvas");
      hasWebGL = !!(c.getContext("webgl") || c.getContext("experimental-webgl"));
    } catch {
      hasWebGL = false;
    }

    if (!hasWebGL || cores <= 2 || mem <= 2) {
      setQualityTier("low");
    } else if (isMobile || cores <= 4 || mem <= 4) {
      setQualityTier("mid");
    } else {
      setQualityTier("high");
    }

    return () => mq.removeEventListener("change", syncMotion);
  }, []);

  const downgradeQualityTier = useCallback(() => {
    setQualityTier((prev) => {
      if (prev === "high") return "mid";
      if (prev === "mid") return "low";
      return "low";
    });
  }, []);

  // Sync CSS custom properties for active liquid identity
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--liquid-1", palette.primary);
    root.style.setProperty("--liquid-2", palette.secondary);
    root.style.setProperty("--liquid-3", palette.accent);
  }, [palette]);

  // Reset cursor and route focus when pathname updates
  useEffect(() => {
    setCursorState({
      mode: "default",
      label: "",
      accent: DEFAULT_PALETTE.accent,
    });

    if (transition.phase === "covering") {
      setTransition((prev) => ({ ...prev, phase: "revealing" }));
      if (revealTimerRef.current) window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = window.setTimeout(() => {
        setTransition((prev) => ({ ...prev, phase: "idle" }));
        setActiveSharedSlug(null);
        const heading = document.querySelector<HTMLElement>("main h1");
        if (heading) {
          if (!heading.hasAttribute("tabindex")) {
            heading.setAttribute("tabindex", "-1");
          }
          heading.focus({ preventScroll: true });
        }
      }, 480);
    }
  }, [pathname, transition.phase]);

  const setPalette = useCallback((next: LiquidPalette) => {
    setPaletteState(next);
  }, []);

  const resetPalette = useCallback(() => {
    setPaletteState(DEFAULT_PALETTE);
  }, []);

  const toggleAmbientPaused = useCallback(() => {
    setAmbientPaused((prev) => !prev);
  }, []);

  const triggerSplash = useCallback(() => {
    setSplashCount((c) => c + 1);
  }, []);

  const setCursor = useCallback((next: Partial<CursorState>) => {
    setCursorState((prev) => ({ ...prev, ...next }));
  }, []);

  const resetCursor = useCallback(() => {
    setCursorState({
      mode: "default",
      label: "",
      accent: palette.accent,
    });
  }, [palette.accent]);

  const navigateWithLiquid = useCallback(
    (href: string, opts?: { palette?: LiquidPalette; sharedSlug?: string }) => {
      if (href === pathname) return;

      const targetPalette = opts?.palette ?? palette;
      if (opts?.palette) {
        setPaletteState(opts.palette);
      }

      if (reducedMotion) {
        router.push(href);
        return;
      }

      if (opts?.sharedSlug) {
        setActiveSharedSlug(opts.sharedSlug);
      }

      setTransition({ phase: "covering", palette: targetPalette });

      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
      navTimerRef.current = window.setTimeout(() => {
        const docWithVT = document as Document & {
          startViewTransition?: (cb: () => void) => { finished: Promise<void> };
        };
        if (opts?.sharedSlug && typeof docWithVT.startViewTransition === "function") {
          docWithVT.startViewTransition(() => {
            router.push(href);
          });
        } else {
          router.push(href);
        }
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

        if (revealTimerRef.current) window.clearTimeout(revealTimerRef.current);
        revealTimerRef.current = window.setTimeout(() => {
          setTransition((prev) =>
            prev.phase === "covering" ? { ...prev, phase: "revealing" } : prev
          );
          window.setTimeout(() => {
            setTransition((prev) => ({ ...prev, phase: "idle" }));
            setActiveSharedSlug(null);
          }, 480);
        }, 520);
      }, 360);
    },
    [palette, pathname, reducedMotion, router]
  );

  const value = useMemo<LiquidContextValue>(
    () => ({
      palette,
      setPalette,
      resetPalette,
      qualityTier,
      downgradeQualityTier,
      reducedMotion,
      ambientPaused,
      toggleAmbientPaused,
      splashCount,
      triggerSplash,
      cursor,
      setCursor,
      resetCursor,
      transition,
      activeSharedSlug,
      navigateWithLiquid,
    }),
    [
      palette,
      setPalette,
      resetPalette,
      qualityTier,
      downgradeQualityTier,
      reducedMotion,
      ambientPaused,
      toggleAmbientPaused,
      splashCount,
      triggerSplash,
      cursor,
      setCursor,
      resetCursor,
      transition,
      activeSharedSlug,
      navigateWithLiquid,
    ]
  );

  return <LiquidContext.Provider value={value}>{children}</LiquidContext.Provider>;
}

export function useLiquid() {
  const ctx = useContext(LiquidContext);
  if (!ctx) {
    throw new Error("useLiquid must be used within a LiquidProvider");
  }
  return ctx;
}
