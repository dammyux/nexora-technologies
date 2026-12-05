import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlowEffect } from "@/components/effects/GlowEffect";

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTASection({
  title = "Ready to launch your next digital mission?",
  description = "Tell us what you are building and which goals matter most. Our team will map out the right combination of strategy, design, and engineering.",
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
  secondaryLabel = "Explore Capabilities",
  secondaryHref = "/services",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] py-16 sm:py-24">
      <GlowEffect className="opacity-60" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-display text-xs font-semibold tracking-[0.2em] text-[var(--color-primary)] uppercase">
          Mission Briefing
        </p>
        <h2 className="font-display mt-3 text-2xl font-bold text-[var(--color-text-primary)] sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
          {description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={primaryHref} size="lg">
            {primaryLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button href={secondaryHref} variant="secondary" size="lg">
            {secondaryLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
