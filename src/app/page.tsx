import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { CrawlingBabyAndRevealScene } from "@/components/home/CrawlingBabyAndRevealScene";
import { FounderStorySection } from "@/components/home/FounderStorySection";
import { FoodPhilosophySection } from "@/components/home/FoodPhilosophySection";
import { RopePullFutureSection } from "@/components/home/RopePullFutureSection";
import { QualityCommitmentSection } from "@/components/home/QualityCommitmentSection";
import { CommunitySection } from "@/components/home/CommunitySection";
import { HomeAnalytics } from "@/components/home/HomeAnalytics";

export default function HomePage() {
  return (
    <>
      <HomeAnalytics />
      <HeroSection />
      <CrawlingBabyAndRevealScene />
      <FounderStorySection />
      <FoodPhilosophySection />
      <RopePullFutureSection />
      <QualityCommitmentSection />
      <CommunitySection />
    </>
  );
}
