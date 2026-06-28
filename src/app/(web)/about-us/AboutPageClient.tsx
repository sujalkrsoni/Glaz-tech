"use client";

import DynamicHeroSection from "@/app/(web)/sections/DynamicHeroSection";
import WhyGlazTechSection from "@/app/(web)/about-us/components/WhyGlazTechSection";
import AboutUsContentSection from "@/app/(web)/about-us/components/AboutUsContentSection";
import VideoSection from "@/app/(web)/sections/VideoSection";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <DynamicHeroSection
        pageName="About Us"
        description="Discover who we are, what we build, and how we deliver world-class aluminium and glass solutions designed for modern architecture."
        backgroundImage="/assets/image/hero1.png"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        ctaButton={{ text: "Learn More", href: "#why-glaz" }}
      />
      <AboutUsContentSection />
      <WhyGlazTechSection />
      <VideoSection />
    </div>
  );
}
