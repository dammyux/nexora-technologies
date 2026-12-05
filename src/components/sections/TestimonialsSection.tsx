import React from "react";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

export function TestimonialsSection() {
  return (
    <AnimatedSection className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/40 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Concept Partner Perspectives"
          title="Built for teams that care about speed, clarity, and craft."
          description="Illustrative partner feedback from our concept case studies demonstrating the business outcomes NEXORA targets."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between">
              <div className="space-y-4">
                <Quote className="h-7 w-7 text-[var(--color-primary)] opacity-80" aria-hidden="true" />
                <blockquote className="text-sm leading-relaxed text-[var(--color-text-primary)]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
              <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                <p className="font-display text-sm font-bold text-[var(--color-text-primary)]">
                  {item.author}
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  {item.role} • {item.company}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
