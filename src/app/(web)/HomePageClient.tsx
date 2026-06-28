"use client";

import HeroSection from "@/app/(web)/sections/HeroSection";
import AboutUsSection from "@/app/(web)/sections/AboutUsSection";
import VideoSection from "@/app/(web)/sections/VideoSection";
import WhatWeOfferSection from "@/app/(web)/sections/WhatWeOfferSection";
import VisionIntelligenceSection from "@/app/(web)/sections/VisionIntelligenceSection";
import ProjectsSection from "@/app/(web)/sections/ProjectsSection";
import OurBrandsSection from "@/app/(web)/sections/OurBrandsSection";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <AboutUsSection />
      <VideoSection />
      <WhatWeOfferSection />
      <VisionIntelligenceSection />
      <ProjectsSection />
      <OurBrandsSection />
    </div>
  );
}
