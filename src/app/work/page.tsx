import React from "react";
import { createMetadata } from "@/lib/seo";
import { caseStudies } from "@/data/case-studies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyCard } from "@/components/case-studies/CaseStudyCard";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = createMetadata({
  title: "Selected Work & Case Studies",
  description:
    "Review concept case studies from NEXORA Technologies across cloud consoles, e-commerce acceleration, fintech strategy, accessible health portals, and design systems.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-[var(--color-border)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Selected Work"
            title="Six concept missions across six specialist divisions."
            description="Each case study illustrates how NEXORA pairs strategic clarity with modern frontend engineering, Core Web Vitals performance, and WCAG AA accessibility."
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
