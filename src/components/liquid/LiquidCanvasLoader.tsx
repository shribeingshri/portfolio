"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Lazy-load WebGL shader module after first paint to keep initial JS & LCP unblocked
const LiquidCanvas = dynamic(
  () => import("./LiquidCanvas").then((mod) => mod.LiquidCanvas),
  { ssr: false }
);

export function LiquidCanvasLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const arm = () => {
      if (!cancelled) setReady(true);
    };

    if ("requestIdleCallback" in window) {
      const id = (
        window as Window & {
          requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
        }
      ).requestIdleCallback(arm, { timeout: 350 });
      return () => {
        cancelled = true;
        (
          window as Window & { cancelIdleCallback?: (id: number) => void }
        ).cancelIdleCallback?.(id);
      };
    }

    const timer = globalThis.setTimeout(arm, 80);
    return () => {
      cancelled = true;
      globalThis.clearTimeout(timer);
    };
  }, []);

  if (!ready) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 22% 18%, color-mix(in srgb, var(--liquid-1) 18%, transparent), transparent 55%), radial-gradient(circle at 78% 72%, color-mix(in srgb, var(--liquid-3) 14%, transparent), transparent 55%)",
        }}
      />
    );
  }

  return <LiquidCanvas />;
}
