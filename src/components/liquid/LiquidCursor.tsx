"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLiquid } from "@/components/motion/LiquidContext";

export function LiquidCursor() {
  const { cursor, reducedMotion, palette } = useLiquid();
  const [enabled, setEnabled] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);
  const blobRef = useRef<HTMLDivElement | null>(null);
  const tailRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const cursorModeRef = useRef(cursor.mode);

  useEffect(() => {
    cursorModeRef.current = cursor.mode;
  }, [cursor.mode]);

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
      tx: -160,
      ty: -160,
      bx: -160,
      by: -160,
      lx: -160,
      ly: -160,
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

    // Synced to the single GSAP ticker clock (no separate rAF loop)
    // SVG gooey filter is scoped to a tiny 140x140px box centered on the blob!
    const tick = () => {
      pos.bx += (pos.tx - pos.bx) * 0.14;
      pos.by += (pos.ty - pos.by) * 0.14;
      pos.lx += (pos.bx - pos.lx) * 0.18;
      pos.ly += (pos.by - pos.ly) * 0.18;

      const vx = pos.tx - pos.bx;
      const vy = pos.ty - pos.by;
      const speed = Math.min(Math.hypot(vx, vy), 90);
      const angle = Math.atan2(vy, vx) * (180 / Math.PI);

      const isCard = cursorModeRef.current === "card";
      const stretch = isCard ? 1 : 1 + (speed / 90) * 0.4;
      const squash = isCard ? 1 : 1 / Math.sqrt(stretch);

      let blobScale = 1;
      if (isCard) blobScale = 2.3;
      else if (pos.hoverKind === "interactive") blobScale = 1.45;
      else if (pos.hoverKind === "text") blobScale = 0.55;

      const opacity = pos.visible ? 1 : 0;

      // Move the small 140x140 gooey filter stage to the blob center
      if (stageRef.current) {
        stageRef.current.style.opacity = String(opacity);
        stageRef.current.style.transform = `translate3d(${pos.bx - 70}px, ${pos.by - 70}px, 0)`;
      }

      if (blobRef.current) {
        blobRef.current.style.transform = `translate3d(70px, 70px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${
          blobScale * stretch
        }, ${blobScale * squash})`;
      }

      if (tailRef.current) {
        const relX = 70 + (pos.lx - pos.bx);
        const relY = 70 + (pos.ly - pos.by);
        tailRef.current.style.opacity = String(isCard ? 0.5 : 0.78);
        tailRef.current.style.transform = `translate3d(${relX}px, ${relY}px, 0) translate(-50%, -50%) scale(${
          isCard ? 1.2 : 0.62
        })`;
      }

      if (coreRef.current) {
        const coreScale = isCard ? 0 : pos.hoverKind === "text" ? 0.5 : 1;
        coreRef.current.style.opacity = String(opacity);
        coreRef.current.style.transform = `translate3d(${pos.tx}px, ${pos.ty}px, 0) translate(-50%, -50%) scale(${
          pos.hoverKind === "text" ? 0.35 : coreScale
        }, ${pos.hoverKind === "text" ? 2.1 : coreScale})`;
      }

      if (labelRef.current) {
        labelRef.current.style.opacity = isCard && pos.visible ? "1" : "0";
        labelRef.current.style.transform = `translate3d(${pos.bx}px, ${pos.by}px, 0) translate(-50%, -50%) scale(${
          isCard ? 1 : 0.7
        })`;
      }
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const activeColor = cursor.mode === "card" ? cursor.accent : palette.accent;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      <svg className="hidden" width="0" height="0">
        <defs>
          <filter id="apple-liquid-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Scoped 140x140px SVG Gooey Filter Stage (never full-screen!) */}
      <div
        ref={stageRef}
        className="fixed left-0 top-0 h-[140px] w-[140px] opacity-0"
        style={{
          filter: "url(#apple-liquid-goo)",
          willChange: "transform",
        }}
      >
        <div
          ref={tailRef}
          className="absolute left-0 top-0 h-8 w-8 rounded-full transition-colors duration-300"
          style={{ backgroundColor: activeColor, opacity: 0.3 }}
        />
        <div
          ref={blobRef}
          className="absolute left-0 top-0 h-9 w-9 rounded-full transition-colors duration-300"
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
        style={{ backgroundColor: activeColor, willChange: "transform" }}
      />

      {/* Project card "View" label */}
      <div
        ref={labelRef}
        className="fixed left-0 top-0 flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-950 opacity-0 transition-opacity duration-200"
      >
        {cursor.label || "View"}
      </div>
    </div>
  );
}
