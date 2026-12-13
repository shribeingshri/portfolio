"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/profile";
import { useLiquid } from "@/components/motion/LiquidContext";

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function FloatingSkillOrb({
  label,
  index,
  reducedMotion,
}: {
  label: string;
  index: number;
  reducedMotion: boolean;
}) {
  const [repel, setRepel] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = cx - e.clientX;
    const dy = cy - e.clientY;
    setRepel({
      x: Math.max(-10, Math.min(10, dx * 0.22)),
      y: Math.max(-8, Math.min(8, dy * 0.22)),
    });
  };

  return (
    <motion.span
      initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.94 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.72,
        delay: index * 0.055,
        ease: APPLE_EASE,
      }}
      onPointerMove={handleMove}
      onPointerLeave={() => setRepel({ x: 0, y: 0 })}
      animate={
        reducedMotion
          ? undefined
          : {
              x: repel.x,
              y: repel.y,
            }
      }
      className="glass-pill inline-flex cursor-default items-center gap-2 rounded-pill px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:border-accent/50"
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full"
        style={{
          background:
            index % 3 === 0
              ? "var(--liquid-1)"
              : index % 3 === 1
              ? "var(--liquid-2)"
              : "var(--liquid-3)",
        }}
      />
      {label}
    </motion.span>
  );
}

export function SkillsCloudSection() {
  const { reducedMotion } = useLiquid();

  let globalIndex = 0;

  return (
    <section
      className="cv-section py-24 sm:py-32"
      aria-labelledby="skills-section-heading"
    >
      <div className="mx-auto max-w-content px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-eyebrow text-accent">Core Stack · Focused 14</p>
          <h2
            id="skills-section-heading"
            className="text-section-title mt-3 font-semibold text-ink"
          >
            Tools I ship with daily.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Curated down to the technologies powering my deployed systems—from
            typed React and Next.js interfaces to transactional PostgreSQL schemas
            and real-time FastAPI ML pipelines.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((cat, catIdx) => (
            <motion.div
              key={cat.id}
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.78,
                delay: catIdx * 0.07,
                ease: APPLE_EASE,
              }}
              className={`glass-surface rounded-card p-6 ${
                cat.id === "frontend" || cat.id === "ai" ? "lg:col-span-1" : ""
              }`}
            >
              <p className="text-eyebrow text-subtle">{cat.label}</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {cat.items.map((item) => {
                  const idx = globalIndex++;
                  return (
                    <FloatingSkillOrb
                      key={item}
                      label={item}
                      index={idx}
                      reducedMotion={reducedMotion}
                    />
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
