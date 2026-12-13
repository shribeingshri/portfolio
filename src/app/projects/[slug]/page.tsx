import type { Metadata } from "next";
import { notFound } from "next/navigation";
import React from "react";
import { PROJECTS, getNextProject, getProjectBySlug } from "@/data/projects";
import { CaseStudyClient } from "@/components/projects/CaseStudyClient";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.name,
    description: project.oneLiner,
    openGraph: {
      title: `${project.name} — Case Study | Shriram VS`,
      description: project.oneLiner,
      images: [{ url: project.coverImage, width: 1600, height: 1000, alt: project.coverAlt }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getNextProject(project.slug);
  return <CaseStudyClient project={project} nextProject={nextProject} />;
}
