import type { Metadata } from "next";
import Image from "next/image";
import React from "react";
import { ArrowRight, GraduationCap, Languages, MapPin, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { BLUR_PLACEHOLDERS } from "@/data/blurPlaceholders";
import { GooeyButton } from "@/components/ui/GooeyButton";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Shriram VS — Computer Science undergraduate at CMRIT Bengaluru (8.5 CGPA), hackathon winner, full-stack & AI engineer, and former theatre VP.",
};

const VALUES = [
  {
    title: "AI proposes, deterministic code verifies.",
    body: "Whether building clinical ASHA voice workflows or anti-scam classifiers, I pair probabilistic ML models with strict schema contracts, negation rules, and audit trails.",
  },
  {
    title: "Database invariants beat UI wishful thinking.",
    body: "From Decimal.js zero-float GST accounting to MySQL FOR UPDATE row locks and SHA-256 sequence chains, correctness lives in the data layer.",
  },
  {
    title: "Calm interfaces earn instant trust.",
    body: "Directing 150-participant stage productions taught me pacing and restraint: remove visual clutter so the single important action feels effortless.",
  },
];

export default function AboutPage() {
  const avatarBlur = BLUR_PLACEHOLDERS[PROFILE.avatar];

  return (
    <div className="mx-auto max-w-content px-6 pt-32 pb-28 sm:px-8 sm:pt-36">
      <div className="grid items-start gap-12 lg:grid-cols-12">
        {/* Left Portrait & Quick Facts */}
        <div className="lg:col-span-4">
          <div className="glass-surface overflow-hidden rounded-[28px] p-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-[20px] border border-hairline">
              <Image
                src={PROFILE.avatar}
                alt={`${PROFILE.name} portrait`}
                fill
                priority
                sizes="(max-width: 1024px) 380px, 340px"
                placeholder={avatarBlur ? "blur" : "empty"}
                blurDataURL={avatarBlur}
                className="object-cover"
              />
            </div>

            <div className="mt-4 space-y-2.5 px-1 pb-1">
              <div className="flex items-center gap-2 text-xs font-medium text-muted">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                <span>{PROFILE.location} · IST (UTC+5:30)</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-muted">
                <GraduationCap className="h-3.5 w-3.5 text-accent" />
                <span>B.E. CSE · CMRIT (2024 – 2028) · 8.5 CGPA</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-muted">
                <Languages className="h-3.5 w-3.5 text-accent" />
                <span>
                  {PROFILE.spokenLanguages.map((l) => l.name).join(" · ")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Narrative */}
        <div className="lg:col-span-8">
          <p className="text-eyebrow text-accent">About Shriram VS</p>
          <h1 className="text-section-title mt-3 font-semibold text-ink">
            Engineering software that stays calm when reality gets noisy.
          </h1>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {PROFILE.aboutStory.map((paragraph) => (
              <p key={paragraph} className="max-w-[65ch]">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Currently Lines (Blueprint Section 8) */}
          <div className="glass-surface mt-10 rounded-card p-6 sm:p-7">
            <div className="flex items-center gap-2 text-eyebrow text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Currently</span>
            </div>
            <dl className="mt-4 space-y-3.5">
              {PROFILE.currently.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-1 sm:grid-cols-[110px_1fr] sm:gap-4"
                >
                  <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                    {item.label}
                  </dt>
                  <dd className="text-sm leading-relaxed text-muted">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Engineering Principles */}
      <section className="mt-20" aria-labelledby="values-heading">
        <p className="text-eyebrow text-accent">How I Work</p>
        <h2
          id="values-heading"
          className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
        >
          Three principles behind every repository
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {VALUES.map((val, idx) => (
            <div key={val.title} className="glass-surface rounded-card p-6">
              <span className="font-mono text-xs font-semibold text-subtle">
                0{idx + 1}
              </span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">
                {val.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {val.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Spoken Languages */}
      <section className="mt-20 grid gap-8 lg:grid-cols-12" aria-labelledby="education-heading">
        <div className="lg:col-span-8">
          <p className="text-eyebrow text-accent">Academic Foundation</p>
          <h2
            id="education-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-ink"
          >
            Education
          </h2>
          <div className="mt-6 space-y-4">
            {PROFILE.education.map((ed) => (
              <div
                key={ed.degree}
                className="glass-surface flex flex-col justify-between gap-3 rounded-card p-6 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="text-base font-semibold text-ink">{ed.degree}</h3>
                  <p className="mt-0.5 text-sm text-muted">{ed.school}</p>
                  <p className="mt-1 font-mono text-xs text-subtle">{ed.period}</p>
                </div>
                <span className="self-start rounded-pill bg-accent-soft px-3.5 py-1.5 font-mono text-xs font-semibold text-accent sm:self-center">
                  {ed.metric}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4">
          <p className="text-eyebrow text-accent">Multilingual</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
            Languages Known
          </h2>
          <div className="glass-surface mt-6 space-y-3.5 rounded-card p-6">
            {PROFILE.spokenLanguages.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center justify-between border-b border-hairline pb-3 last:border-none last:pb-0"
              >
                <span className="text-sm font-semibold text-ink">{lang.name}</span>
                <span className="text-xs text-muted">{lang.proficiency}</span>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <GooeyButton href="/hire-me" variant="primary" className="w-full">
              View Recruiter Fast-Lane
              <ArrowRight className="h-4 w-4" />
            </GooeyButton>
          </div>
        </div>
      </section>
    </div>
  );
}
