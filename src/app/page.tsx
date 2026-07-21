"use client";

import React, { useState } from "react";
import { GlowingBackground } from "@/presentation/components/ui/GlowingBackground";
import { Navbar } from "@/presentation/components/layout/Navbar";
import { Footer } from "@/presentation/components/layout/Footer";
import { HeroSection } from "@/presentation/components/features/HeroSection";
import { ServicesSection } from "@/presentation/components/features/ServicesSection";
import { AIAgentSandbox } from "@/presentation/components/features/AIAgentSandbox";
import { TechStackSection } from "@/presentation/components/features/TechStackSection";
import { CaseStudiesSection } from "@/presentation/components/features/CaseStudiesSection";
import { CultureSection } from "@/presentation/components/features/CultureSection";
import { BlogSection } from "@/presentation/components/features/BlogSection";
import { CareersSection } from "@/presentation/components/features/CareersSection";
import { ContactSection } from "@/presentation/components/features/ContactSection";
import { AIEstimatorModal } from "@/presentation/components/features/AIEstimatorModal";

export default function Home() {
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [estimateSummary, setEstimateSummary] = useState<string>("");

  const handleOpenContactWithEstimate = (summary: string) => {
    setEstimateSummary(summary);
    const contactElement = document.getElementById("contact");
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToContact = () => {
    const contactElement = document.getElementById("contact");
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative bg-axivare-bg min-h-screen selection:bg-axivare-primary selection:text-white">
      {/* Dynamic Radial Ambient Background */}
      <GlowingBackground />

      {/* Main Navigation Header */}
      <Navbar
        onOpenEstimator={() => setIsEstimatorOpen(true)}
        onOpenContact={handleScrollToContact}
      />

      {/* Page Sections */}
      <main className="relative z-10">
        <HeroSection
          onOpenEstimator={() => setIsEstimatorOpen(true)}
          onOpenContact={handleScrollToContact}
        />

        <ServicesSection
          onSelectServiceForEstimate={(serviceTitle) => {
            setIsEstimatorOpen(true);
          }}
        />

        <AIAgentSandbox />

        <TechStackSection />

        <CaseStudiesSection />

        <CultureSection />

        <BlogSection />

        <CareersSection />

        <ContactSection prefilledEstimate={estimateSummary} />
      </main>

      {/* Enterprise Footer */}
      <Footer />

      {/* AI Project Estimator Interactive Modal */}
      <AIEstimatorModal
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        onProceedToQuote={handleOpenContactWithEstimate}
      />
    </div>
  );
}
