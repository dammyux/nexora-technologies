import React from "react";
import { ArrowRight, Layers, ShieldCheck, Zap } from "lucide-react";
import { siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { RevealText } from "@/components/motion/RevealText";
import { GlowEffect } from "@/components/effects/GlowEffect";
import { GridPattern } from "@/components/effects/GridPattern";
import { ScanlineEffect } from "@/components/effects/ScanlineEffect";
import { HeroArmory } from "@/components/hero-armory/HeroArmory";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = createMetadata({
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* Hero / Mission Control Intro */}
      <section className="relative overflow-hidden py-16 sm:py-24 lg:py-28">
        <GridPattern />
        <ScanlineEffect />
        <GlowEffect />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <RevealText>
              <Badge variant="primary" className="mb-6">
                NEXORA Technologies • Digital Product &amp; Engineering Studio
              </Badge>
            </RevealText>

            <RevealText delay={0.05}>
              <h1 className="font-display text-3xl leading-tight font-bold tracking-tight text-[var(--color-text-primary)] sm:text-5xl lg:text-6xl">
                {siteConfig.headline}
              </h1>
            </RevealText>

            <RevealText delay={0.1}>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-xl">
                {siteConfig.subheadline}
              </p>
            </RevealText>

            <RevealText delay={0.15}>
              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button href="/contact" size="lg">
                  Start a Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/services" variant="secondary" size="lg">
                  Explore Our Capabilities
                </Button>
              </div>
            </RevealText>

            <RevealText delay={0.2}>
              <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-4 border-t border-[var(--color-border)] pt-8 text-left sm:grid-cols-3">
                <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]/75 p-4">
                  <Zap className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                  <div>
                    <dt className="font-display text-sm font-bold text-[var(--color-text-primary)]">
                      6 Specialist Themes
                    </dt>
                    <dd className="mt-0.5 text-xs text-[var(--color-text-muted)]">
                      One unified token-driven architecture.
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]/75 p-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                  <div>
                    <dt className="font-display text-sm font-bold text-[var(--color-text-primary)]">
                      WCAG AA Accessible
                    </dt>
                    <dd className="mt-0.5 text-xs text-[var(--color-text-muted)]">
                      Keyboard, contrast &amp; reduced-motion ready.
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]/75 p-4">
                  <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                  <div>
                    <dt className="font-display text-sm font-bold text-[var(--color-text-primary)]">
                      Production Next.js
                    </dt>
                    <dd className="mt-0.5 text-xs text-[var(--color-text-muted)]">
                      TypeScript, App Router &amp; Netlify-ready.
                    </dd>
                  </div>
                </div>
              </dl>
            </RevealText>
          </div>
        </div>
      </section>

      {/* Hero Armory Selection */}
      <HeroArmory />

      {/* Core Services */}
      <ServicesSection />

      {/* Selected Work */}
      <WorkSection limit={3} />

      {/* Delivery Process */}
      <ProcessSection />

      {/* Partner Perspectives */}
      <TestimonialsSection />

      {/* Quick FAQ */}
      <FAQSection limit={4} />

      {/* Final CTA */}
      <CTASection />
    </>
  );
}
