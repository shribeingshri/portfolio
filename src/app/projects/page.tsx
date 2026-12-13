import type { Metadata } from "next";
import React from "react";
import { ProjectsGalleryClient } from "@/components/projects/ProjectsGalleryClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full-stack, streaming voice AI, computer vision, and ACID ERP engineering projects built by Shriram VS.",
};

export default function ProjectsPage() {
  return <ProjectsGalleryClient />;
}
