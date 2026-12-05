import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { processSteps } from "@/data/process";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

export function ProcessSection() {
  return (
    <AnimatedSection className="border-t border-[var(--color-border)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Delivery Protocol"
            title="A disciplined five-stage mission workflow."
            description="Every engagement follows a transparent, milestone-driven process designed to eliminate surprises and ship production-ready work on schedule."
          />
          <Link
            href="/process"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:underline"
          >
            Explore full process
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step) => (
            <Card key={step.number} elevated className="flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-[var(--color-primary)]">
                    {step.number}
                  </span>
                  <span className="rounded-full border border-[var(--color-border)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-text-muted)]">
                    {step.duration}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-[var(--color-text-primary)]">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
                  {step.summary}
                </p>
              </div>
              <p className="mt-4 border-t border-[var(--color-border)] pt-3 text-[11px] font-medium text-[var(--color-accent)]">
                Output: {step.deliverable}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
