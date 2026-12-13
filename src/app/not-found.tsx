import React from "react";
import { ArrowLeft } from "lucide-react";
import { GooeyButton } from "@/components/ui/GooeyButton";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[78vh] max-w-content flex-col items-center justify-center px-6 text-center">
      <p className="text-eyebrow text-accent">404 · Page Not Found</p>
      <h1 className="text-section-title mt-3 font-semibold text-ink">
        This wave drifted off course.
      </h1>
      <p className="mt-3 max-w-md text-base text-muted">
        The page you requested doesn&apos;t exist or may have moved. Head back to
        explore featured projects and case studies.
      </p>
      <div className="mt-8">
        <GooeyButton href="/" variant="primary">
          <ArrowLeft className="h-4 w-4" />
          Return Home
        </GooeyButton>
      </div>
    </div>
  );
}
