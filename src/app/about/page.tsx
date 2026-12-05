import React from "react";
import { Compass, Cpu, Eye, Gauge } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = createMetadata({
  title: "About NEXORA Technologies",
  description:
    "Learn about NEXORA Technologies, our six specialist divisions, and our engineering-first approach to digital products.",
  path: "/about",
});

const principles = [
  {
    icon: Cpu,
    title: "One Codebase, Six Identities",
    description:
      "Rather than duplicating templates, NEXORA demonstrates how semantic CSS tokens and modular React components can power six distinct brand experiences cleanly.",
  },
  {
    icon: Gauge,
    title: "Performance by Default",
    description:
      "Every route is engineered for fast initial loads, minimal layout shift, and lean client bundles—because speed is a core feature, not a post-launch patch.",
  },
  {
    icon: Eye,
    title: "Accessible for Everyone",
    description:
      "Keyboard navigation, visible focus states, WCAG AA contrast across all six themes, and reduced-motion support are baked into every component.",
  },
  {
    icon: Compass,
    title: "Business Outcomes First",
    description:
      "The Hero Armory is an interactive metaphor, while every division focuses on real digital services: architecture, speed, strategy, UX, UI, and growth.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[var(--color-border)] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About NEXORA"
            title="Engineering ambitious digital experiences."
            description="NEXORA Technologies is a fictional full-service digital product and engineering company designed as an interactive UI/UX and frontend architecture showcase."
          />

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/#armory">Explore the Hero Armory</Button>
            <Button href="/contact" variant="secondary">
              Start a Project
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Engineering Principles"
            title="How we design and build."
            description="Every decision in the NEXORA platform reflects modern production standards."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} elevated className="space-y-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-primary)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-[var(--color-text-primary)]">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {item.description}
                  </p>
                </Card>
              );
            })}
          </div>

          <Card className="mt-12 border-[var(--color-primary)]/40 bg-[var(--color-surface)] p-6 sm:p-8">
            <h2 className="font-display text-lg font-bold text-[var(--color-text-primary)]">
              Concept Project Notice
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
              {siteConfig.disclaimer}
            </p>
          </Card>
        </div>
      </section>

      <CTASection />
    </>
  );
}
