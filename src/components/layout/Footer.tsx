"use client";

import React from "react";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { LiquidLink } from "@/components/liquid/LiquidLink";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface/35 backdrop-blur-md">
      <div className="mx-auto max-w-content px-6 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-medium tracking-wide text-muted">
                {PROFILE.location} · IST (UTC+5:30)
              </span>
            </div>
            <p className="mt-3 text-xl font-semibold tracking-tight text-ink">
              {PROFILE.name}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              {PROFILE.subline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="text-eyebrow text-subtle">Navigate</p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                <li>
                  <LiquidLink href="/" className="apple-link hover:text-ink">
                    Home
                  </LiquidLink>
                </li>
                <li>
                  <LiquidLink href="/projects" className="apple-link hover:text-ink">
                    Projects
                  </LiquidLink>
                </li>
                <li>
                  <LiquidLink href="/open-source" className="apple-link hover:text-ink">
                    Open Source
                  </LiquidLink>
                </li>
                <li>
                  <LiquidLink href="/about" className="apple-link hover:text-ink">
                    About
                  </LiquidLink>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-eyebrow text-subtle">Recruiters</p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                <li>
                  <LiquidLink href="/hire-me" className="apple-link hover:text-ink">
                    HireMe Fast-Lane
                  </LiquidLink>
                </li>
                <li>
                  <a
                    href={PROFILE.resumeUrl}
                    download="Shriram_VS_Resume.pdf"
                    className="apple-link hover:text-ink"
                  >
                    <Download className="h-3.5 w-3.5" /> Resume (PDF)
                  </a>
                </li>
                <li>
                  <LiquidLink href="/contact" className="apple-link hover:text-ink">
                    Contact
                  </LiquidLink>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-eyebrow text-subtle">Direct</p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-link hover:text-ink"
                  >
                    <Github className="h-3.5 w-3.5" /> GitHub
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-link hover:text-ink"
                  >
                    <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="apple-link hover:text-ink"
                  >
                    <Mail className="h-3.5 w-3.5" /> Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js, TypeScript, Lenis, GSAP & WebGL.
          </p>
          <p>{PROFILE.replyPromise}</p>
        </div>
      </div>
    </footer>
  );
}
