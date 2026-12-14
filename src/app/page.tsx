import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroAndServicesSection } from "@/components/home/IntroAndServicesSection";
import { WhyAndCapabilitiesSection } from "@/components/home/WhyAndCapabilitiesSection";
import { PortfolioAndValuesSection } from "@/components/home/PortfolioAndValuesSection";
import { SolutionsInsightsTestimonialsCTA } from "@/components/home/SolutionsInsightsTestimonialsCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroAndServicesSection />
      <WhyAndCapabilitiesSection />
      <PortfolioAndValuesSection />
      <SolutionsInsightsTestimonialsCTA />
    </>
  );
}
