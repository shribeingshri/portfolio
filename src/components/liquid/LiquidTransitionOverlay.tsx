"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLiquid } from "@/components/motion/LiquidContext";

const FLUID_EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];

export function LiquidTransitionOverlay() {
  const { transition, reducedMotion } = useLiquid();

  if (reducedMotion) return null;

  const isVisible = transition.phase !== "idle";
  const { primary, secondary, accent } = transition.palette;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="liquid-wave-curtain"
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[85] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.36, ease: FLUID_EASE } }}
        >
          <motion.svg
            viewBox="0 0 1440 960"
            preserveAspectRatio="none"
            className="h-[130vh] w-full"
            initial={{ y: "100%" }}
            animate={
              transition.phase === "covering"
                ? { y: "-12%", transition: { duration: 0.42, ease: FLUID_EASE } }
                : { y: "-115%", transition: { duration: 0.48, ease: FLUID_EASE } }
            }
          >
            <defs>
              <linearGradient id="liquidWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={primary} />
                <stop offset="52%" stopColor={secondary} />
                <stop offset="100%" stopColor={accent} />
              </linearGradient>
            </defs>
            <motion.path
              fill="url(#liquidWaveGrad)"
              initial={{
                d: "M0,180 C320,40 540,260 880,120 C1150,15 1310,190 1440,110 L1440,960 L0,960 Z",
              }}
              animate={{
                d:
                  transition.phase === "covering"
                    ? "M0,60 C360,120 640,0 960,70 C1200,120 1340,20 1440,55 L1440,960 L0,960 Z"
                    : "M0,0 C360,0 640,0 960,0 C1200,0 1340,0 1440,0 L1440,840 C1160,950 860,760 520,890 C250,980 90,820 0,880 Z",
              }}
              transition={{ duration: 0.46, ease: FLUID_EASE }}
            />
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
