import type { Metadata } from "next";
import React from "react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { GooeyButton } from "@/components/ui/GooeyButton";
import { LiquidLink } from "@/components/liquid/LiquidLink";

export const metadata: Metadata = {
  title: "HireMe — Recruiter Fast-Lane",
  description:
    "One-screen recruiter overview for Shriram VS: availability, time zones, target engineering roles, proof of impact, and instant PDF resume download.",
};

export default function HireMePage() {
  return (
    <div className="mx-auto max-w-content px-6 pt-32 pb-24 sm:px-8 sm:pt-36">
      {/* Top Status & Fast Actions Header */}
      <div className="glass-surface rounded-[32px] p-7 sm:p-11">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 rounded-pill border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-500">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            {PROFILE.availability}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {PROFILE.location} (On-site / Hybrid / Remote)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-accent" />
              {PROFILE.timezone}
            </span>
          </div>
        </div>

        <h1 className="text-section-title mt-6 max-w-3xl font-semibold text-ink">
          Recruiter fast-lane: everything you need in 45 seconds.
        </h1>
        <p className="mt-3 max-w-[64ch] text-base leading-relaxed text-muted">
          B.E. Computer Science undergraduate at CMR Institute of Technology,
          Bengaluru (8.5 CGPA, Class of 2028) with shipped full-stack, streaming
          voice AI, and ACID ERP systems.
        </p>

        {/* Primary CTA Strip */}
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <GooeyButton
            href={PROFILE.resumeUrl}
            download="Shriram_VS_Resume.pdf"
            variant="primary"
          >
            <Download className="h-4 w-4" />
            Download Resume (PDF)
          </GooeyButton>

          <GooeyButton href={PROFILE.bookCallUrl} variant="secondary">
            <Calendar className="h-4 w-4" />
            Book a 15-minute call
          </GooeyButton>

          <GooeyButton href={`mailto:${PROFILE.email}`} variant="ghost">
            <Mail className="h-4 w-4" />
            {PROFILE.email}
          </GooeyButton>
        </div>

        {/* Three Bullet Strengths With Concrete Proof */}
        <div className="mt-11 grid gap-5 border-t border-hairline pt-9 md:grid-cols-3">
          {PROFILE.hireMeStrengths.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-2xl border border-hairline bg-elevated/65 p-5"
            >
              <span className="font-mono text-xs font-semibold text-accent">
                0{idx + 1} · PROOF OF CRAFT
              </span>
              <h2 className="mt-2 text-base font-semibold tracking-tight text-ink">
                {item.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                {item.proof}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Grid: Role Types & Direct Verification Links */}
        <div className="mt-8 grid gap-6 border-t border-hairline pt-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-eyebrow text-subtle">Target Roles</p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {PROFILE.targetRoles.map((role) => (
                <li
                  key={role}
                  className="flex items-center gap-2 text-sm font-medium text-ink"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill inline-flex items-center gap-2 rounded-pill px-4 py-2 text-xs font-semibold text-ink hover:border-accent/50"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub (@shribeingshri)
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill inline-flex items-center gap-2 rounded-pill px-4 py-2 text-xs font-semibold text-ink hover:border-accent/50"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>

            <LiquidLink
              href="/projects/proof-research"
              className="apple-link text-xs font-semibold text-accent"
            >
              Inspect 1st-Prize Gardenia 2K26 Case Study
              <ArrowRight className="h-3.5 w-3.5" />
            </LiquidLink>
          </div>
        </div>
      </div>
    </div>
  );
}
