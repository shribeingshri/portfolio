"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, GitBranch, Github, Pin, RefreshCw, Star } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { GITHUB_CONTRIBUTIONS } from "@/data/contributions";
import { GooeyButton } from "@/components/ui/GooeyButton";
import { LiquidLink } from "@/components/liquid/LiquidLink";
import { useLiquid } from "@/components/motion/LiquidContext";

interface LiveGitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function OpenSourceClient() {
  const { reducedMotion } = useLiquid();
  const [liveRepos, setLiveRepos] = useState<LiveGitHubRepo[] | null>(null);
  const [syncState, setSyncState] = useState<"cached" | "live">("cached");

  // Auto-fetch latest public repos from GitHub API so new work appears without redeploying (Section 0A)
  useEffect(() => {
    let cancelled = false;
    fetch(
      `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=30&sort=updated`
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: LiveGitHubRepo[] | null) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setLiveRepos(data);
          setSyncState("live");
        }
      })
      .catch(() => {
        /* graceful fallback to verified build-time project metadata */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Group 365 contribution days into 53 weekly columns
  const weeks = useMemo(() => {
    const cols: { date: string; level: number }[][] = [];
    for (let i = 0; i < GITHUB_CONTRIBUTIONS.length; i += 7) {
      cols.push(GITHUB_CONTRIBUTIONS.slice(i, i + 7));
    }
    return cols;
  }, []);

  const pinnedProjects = PROJECTS.filter((p) => p.githubMeta.pinned);

  const extraLiveRepos = useMemo(() => {
    if (!liveRepos) return [];
    const knownRepoNames = new Set(
      PROJECTS.map((p) => p.githubMeta.repoName.toLowerCase())
    );
    return liveRepos.filter(
      (r) =>
        !knownRepoNames.has(r.name.toLowerCase()) &&
        r.name.toLowerCase() !== "portfolio"
    );
  }, [liveRepos]);

  const cellColor = (level: number) => {
    if (level <= 0) return "var(--border-hairline)";
    if (level === 1) return "color-mix(in srgb, var(--liquid-1) 42%, transparent)";
    if (level === 2) return "color-mix(in srgb, var(--liquid-2) 65%, transparent)";
    if (level === 3) return "var(--liquid-2)";
    return "var(--liquid-3)";
  };

  return (
    <div className="mx-auto max-w-content px-6 pt-32 pb-28 sm:px-8 sm:pt-36">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-eyebrow text-accent">
            Open Source · @{PROFILE.githubUsername}
          </p>
          <h1 className="text-section-title mt-3 font-semibold text-ink">
            Code, tests, and architecture in the open.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Public repositories spanning full-stack TypeScript monorepos, streaming
            FastAPI voice backends, reproducible ML training suites, and Chrome
            Manifest V3 security tooling.
          </p>
        </div>

        <GooeyButton href={PROFILE.github} external variant="primary">
          <Github className="h-4 w-4" />
          Visit GitHub Profile
        </GooeyButton>
      </div>

      {/* Liquid-Palette GitHub Contribution Graph */}
      <motion.section
        initial={reducedMotion ? false : { opacity: 0, y: 22 }}
        animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.82, ease: APPLE_EASE }}
        className="glass-surface mt-12 rounded-[28px] p-6 sm:p-8"
        aria-labelledby="contrib-graph-heading"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="contrib-graph-heading"
              className="text-base font-semibold text-ink sm:text-lg"
            >
              Contribution Activity
            </h2>
            <p className="text-xs text-muted">
              52-week commit heatmap synced from github.com/{PROFILE.githubUsername}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-hairline bg-surface/80 px-3 py-1 font-mono text-[11px] text-muted">
            <RefreshCw className="h-3 w-3 text-accent" />
            {syncState === "live" ? "Live GitHub API Connected" : "Verified Snapshot"}
          </span>
        </div>

        <div className="mt-6 overflow-x-auto pb-2">
          <div className="inline-flex gap-[4px]">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[4px]">
                {week.map((day) => (
                  <span
                    key={day.date}
                    title={`${day.date} · Level ${day.level}`}
                    className="h-3 w-3 rounded-[3px] transition-transform duration-200 hover:scale-125"
                    style={{ backgroundColor: cellColor(day.level) }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-[11px] text-subtle">
          <span>{PROJECTS.length + 1} public repositories · 600+ automated tests across flagship suites</span>
          <div className="flex items-center gap-1.5">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((lvl) => (
              <span
                key={lvl}
                className="h-2.5 w-2.5 rounded-[2px]"
                style={{ backgroundColor: cellColor(lvl) }}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </motion.section>

      {/* Pinned Repositories Spotlight */}
      <section className="mt-16" aria-labelledby="pinned-repos-heading">
        <div className="flex items-center gap-2">
          <Pin className="h-4 w-4 text-accent" />
          <h2
            id="pinned-repos-heading"
            className="text-xl font-semibold tracking-tight text-ink"
          >
            Pinned on GitHub
          </h2>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {pinnedProjects.map((proj, idx) => (
            <motion.div
              key={proj.slug}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.78, delay: idx * 0.08, ease: APPLE_EASE }}
              className="glass-surface flex flex-col justify-between rounded-card p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={proj.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-link font-mono text-base font-semibold text-ink"
                  >
                    {proj.githubMeta.repoName}
                    <ArrowUpRight className="h-4 w-4 opacity-60" />
                  </a>
                  <span className="rounded-pill bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                    Pinned
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {proj.oneLiner}
                </p>

                {/* Language bar */}
                <div className="mt-5 flex h-1.5 w-full overflow-hidden rounded-full bg-hairline">
                  {proj.githubMeta.languages.map((l) => (
                    <span
                      key={l.name}
                      style={{ width: `${l.pct}%`, backgroundColor: l.color }}
                    />
                  ))}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-3 text-xs text-muted">
                  {proj.githubMeta.languages.map((l) => (
                    <span key={l.name} className="inline-flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: l.color }}
                      />
                      {l.name} ({l.pct}%)
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-hairline pt-4 text-xs">
                <LiquidLink
                  href={`/projects/${proj.slug}`}
                  palette={proj.palette}
                  className="font-semibold text-accent hover:underline"
                >
                  Read Case Study
                </LiquidLink>
                {proj.links.live && (
                  <a
                    href={proj.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted hover:text-ink"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Live App
                  </a>
                )}
                {proj.githubMeta.stars > 0 && (
                  <span className="ml-auto inline-flex items-center gap-1 text-amber-400">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {proj.githubMeta.stars}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Complete Public Repository Directory */}
      <section className="mt-16" aria-labelledby="all-repos-heading">
        <div className="flex items-center gap-2">
          <GitBranch className="h-4 w-4 text-accent" />
          <h2
            id="all-repos-heading"
            className="text-xl font-semibold tracking-tight text-ink"
          >
            All Engineered Repositories
          </h2>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((proj) => (
            <div
              key={proj.slug}
              className="glass-surface flex flex-col justify-between rounded-card p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={proj.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate font-mono text-sm font-semibold text-ink hover:text-accent"
                  >
                    {proj.githubMeta.repoName}
                  </a>
                  <span className="shrink-0 font-mono text-[11px] text-subtle">
                    {proj.githubMeta.primaryLanguage}
                  </span>
                </div>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">
                  {proj.oneLiner}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3 text-xs">
                <LiquidLink
                  href={`/projects/${proj.slug}`}
                  palette={proj.palette}
                  className="font-medium text-accent hover:underline"
                >
                  Case study
                </LiquidLink>
                <a
                  href={proj.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted hover:text-ink"
                >
                  Repo <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}

          {/* Auto-discovered brand new GitHub repos pushed after deployment */}
          {extraLiveRepos.map((repo) => (
            <div
              key={repo.id}
              className="glass-surface flex flex-col justify-between rounded-card p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate font-mono text-sm font-semibold text-ink hover:text-accent"
                  >
                    {repo.name}
                  </a>
                  <span className="rounded-pill bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent">
                    New
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {repo.description || "Recently pushed public repository on GitHub."}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3 text-xs text-muted">
                <span>{repo.language || "Code"}</span>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-ink"
                >
                  View on GitHub <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
