import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyCard } from "@/components/case-studies/CaseStudyCard";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

export function WorkSection({ limit = 3 }: { limit?: number }) {
  const displayed = caseStudies.slice(0, limit);

  return (
    <AnimatedSection className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/40 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Concept missions engineered for measurable impact."
            description="Explore how our specialist divisions solve real-world challenges across speed, architecture, accessibility, and conversion."
          />
          <Link
            href="/work"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:underline"
          >
            View all case studies
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayed.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
