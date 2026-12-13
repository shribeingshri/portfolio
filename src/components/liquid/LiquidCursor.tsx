"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLiquid } from "@/components/motion/LiquidContext";

export function LiquidCursor() {
  const { cursor, reducedMotion, palette } = useLiquid();
  const [enabled, setEnabled] = useState(false);

  const coreRef = useRef<HTMLDivElement | null>(null);
  const blobRef = useRef<HTMLDivElement | null>(null);
  const tailRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const pos = {
      tx: -120,
      ty: -120,
      bx: -120,
      by: -120,
      lx: -120,
      ly: -120,
      visible: false,
      hoverKind: "none" as "none" | "interactive" | "text",
    };

    const onMove = (e: PointerEvent) => {
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      pos.visible = true;

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-cursor='card']")) {
        pos.hoverKind = "none";
      } else if (target.closest("a, button, [role='button'], summary, label")) {
        pos.hoverKind = "interactive";
      } else if (target.closest("input, textarea, p, li")) {
        pos.hoverKind = "text";
      } else {
        pos.hoverKind = "none";
      }
    };

    const onLeave = () => {
      pos.visible = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    let rafId = 0;
    const tick = () => {
      rafId = window.requestAnimationFrame(tick);

      // Section 6.2: 0.12 lerp smoothing for main blob, 0.075 for metaball tail
      pos.bx += (pos.tx - pos.bx) * 0.13;
      pos.by += (pos.ty - pos.by) * 0.13;
      pos.lx += (pos.bx - pos.lx) * 0.16;
      pos.ly += (pos.by - pos.ly) * 0.16;

      const vx = pos.tx - pos.bx;
      const vy = pos.ty - pos.by;
      const speed = Math.min(Math.hypot(vx, vy), 90);
      const angle = Math.atan2(vy, vx) * (180 / Math.PI);

      const isCard = cursor.mode === "card";
      const stretch = isCard ? 1 : 1 + (speed / 90) * 0.42;
      const squash = isCard ? 1 : 1 / Math.sqrt(stretch);

      let blobScale = 1;
      if (isCard) blobScale = 2.35;
      else if (pos.hoverKind === "interactive") blobScale = 1.48;
      else if (pos.hoverKind === "text") blobScale = 0.55;

      const opacity = pos.visible ? 1 : 0;

      if (coreRef.current) {
        const coreScale = isCard ? 0 : pos.hoverKind === "text" ? 0.5 : 1;
        coreRef.current.style.opacity = String(opacity);
        coreRef.current.style.transform = `translate3d(${pos.tx}px, ${pos.ty}px, 0) translate(-50%, -50%) scale(${
          pos.hoverKind === "text" ? 0.35 : coreScale
        }, ${pos.hoverKind === "text" ? 2.1 : coreScale})`;
      }

      if (blobRef.current) {
        blobRef.current.style.opacity = String(opacity);
        blobRef.current.style.transform = `translate3d(${pos.bx}px, ${pos.by}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${
          blobScale * stretch
        }, ${blobScale * squash})`;
      }

      if (tailRef.current) {
        tailRef.current.style.opacity = String(isCard ? opacity * 0.5 : opacity * 0.78);
        tailRef.current.style.transform = `translate3d(${pos.lx}px, ${pos.ly}px, 0) translate(-50%, -50%) scale(${
          isCard ? 1.2 : 0.62
        })`;
      }

      if (labelRef.current) {
        labelRef.current.style.opacity = isCard && pos.visible ? "1" : "0";
        labelRef.current.style.transform = `translate3d(${pos.bx}px, ${pos.by}px, 0) translate(-50%, -50%) scale(${
          isCard ? 1 : 0.7
        })`;
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, cursor.mode]);

  if (!enabled) return null;

  const activeColor = cursor.mode === "card" ? cursor.accent : palette.accent;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* SVG Gooey Metaball Filter (Section 2 & 6.2) */}
      <svg className="hidden" width="0" height="0">
        <defs>
          <filter id="apple-liquid-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Metaball filtered layer */}
      <div
        className="fixed inset-0"
        style={{ filter: "url(#apple-liquid-goo)" }}
      >
        <div
          ref={tailRef}
          className="fixed left-0 top-0 h-8 w-8 rounded-full opacity-0 transition-colors duration-300"
          style={{
            backgroundColor: activeColor,
            opacity: 0.3,
          }}
        />
        <div
          ref={blobRef}
          className="fixed left-0 top-0 h-9 w-9 rounded-full opacity-0 transition-colors duration-300"
          style={{
            backgroundColor:
              cursor.mode === "card"
                ? activeColor
                : `color-mix(in srgb, ${activeColor} 38%, transparent)`,
          }}
        />
      </div>

      {/* Crisp center dot */}
      <div
        ref={coreRef}
        className="fixed left-0 top-0 h-2 w-2 rounded-full opacity-0 transition-colors duration-200"
        style={{ backgroundColor: activeColor }}
      />

      {/* Project card "View" pill label */}
      <div
        ref={labelRef}
        className="fixed left-0 top-0 flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-950 opacity-0 transition-opacity duration-200"
      >
        {cursor.label || "View"}
      </div>
    </div>
  );
}
