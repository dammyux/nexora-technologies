import React from "react";
import { createMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { HeroArmory } from "@/components/hero-armory/HeroArmory";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = createMetadata({
  title: "Services & Capabilities",
  description:
    "Explore NEXORA Technologies' digital services across product engineering, performance optimization, digital strategy, UX accessibility, interface design, and growth.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-[var(--color-border)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Capabilities Overview"
            title="Digital services engineered for measurable business growth."
            description="Whether you need a flagship marketing site, a full-stack web application, or a focused performance and accessibility overhaul, NEXORA pairs senior craft with clear delivery."
          />
        </div>
      </section>

      <ServicesSection />
      <HeroArmory />
      <CTASection />
    </>
  );
}
