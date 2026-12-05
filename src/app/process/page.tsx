import React from "react";
import { CheckCircle2 } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { processSteps } from "@/data/process";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = createMetadata({
  title: "Our Process",
  description:
    "Discover NEXORA Technologies' five-stage delivery process from Mission Brief & Discovery through Design Systems, Engineering, QA Hardening, and Launch.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <section className="border-b border-[var(--color-border)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Delivery Process"
            title="Predictable, transparent execution from brief to launch."
            description="We combine structured product discovery, token-driven design systems, modular engineering, and strict QA to deliver high-performing websites on time."
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
          {processSteps.map((step) => (
            <Card key={step.number} elevated className="p-6 sm:p-8">
              <div className="grid gap-6 md:grid-cols-12">
                <div className="space-y-3 md:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-3xl font-bold text-[var(--color-primary)]">
                      {step.number}
                    </span>
                    <Badge variant="accent">{step.duration}</Badge>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">
                    {step.title}
                  </h2>
                  <p className="text-sm font-medium text-[var(--color-primary)]">
                    Key Output: {step.deliverable}
                  </p>
                </div>

                <div className="space-y-4 md:col-span-7">
                  <p className="text-base leading-relaxed text-[var(--color-text-muted)]">
                    {step.summary}
                  </p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {step.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-2 text-sm text-[var(--color-text-primary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                          aria-hidden="true"
                        />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
