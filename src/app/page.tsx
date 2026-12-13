import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedWorkSection } from "@/components/home/FeaturedWorkSection";
import { SkillsCloudSection } from "@/components/home/SkillsCloudSection";
import { TimelineSection } from "@/components/home/TimelineSection";
import { AboutTeaserAndCTA } from "@/components/home/AboutTeaserAndCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedWorkSection />
      <SkillsCloudSection />
      <TimelineSection />
      <AboutTeaserAndCTA />
    </>
  );
}
