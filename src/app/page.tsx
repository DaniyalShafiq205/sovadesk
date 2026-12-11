import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { RevenueLeakSection } from "@/components/RevenueLeakSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { RoiCalculatorSection } from "@/components/RoiCalculatorSection";
import { BentoGridSection } from "@/components/BentoGridSection";
import { PricingSection } from "@/components/PricingSection";
import { FaqSection } from "@/components/FaqSection";
import { PilotFormSection } from "@/components/PilotFormSection";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Footer } from "@/components/Footer";
import { FloatingWhatsAppPill } from "@/components/FloatingWhatsAppPill";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <HeroSection />
        <RevenueLeakSection />
        <HowItWorksSection />
        <RoiCalculatorSection />
        <BentoGridSection />
        <PricingSection />
        <FaqSection />
        <PilotFormSection />
      </main>
      <Footer />
      <FloatingWhatsAppPill />
      <RevealOnScroll />
    </>
  );
}
