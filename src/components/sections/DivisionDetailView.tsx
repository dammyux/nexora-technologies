"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { Division } from "@/types";
import { divisions } from "@/data/divisions";
import { getCaseStudyBySlug } from "@/data/case-studies";
import { useNexoraTheme } from "@/components/theme/ThemeProvider";
import { HeroEmblem } from "@/components/hero-armory/HeroEmblem";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyCard } from "@/components/case-studies/CaseStudyCard";
import { CTASection } from "@/components/sections/CTASection";
import { GlowEffect } from "@/components/effects/GlowEffect";
import { GridPattern } from "@/components/effects/GridPattern";
import { RevealText } from "@/components/motion/RevealText";

interface DivisionDetailViewProps {
  division: Division;
}

export function DivisionDetailView({ division }: DivisionDetailViewProps) {
  const { setTheme, resetTheme } = useNexoraTheme();
  const prefersReducedMotion = useReducedMotion();
  const showcaseRef = useRef<HTMLDivElement>(null);
  const featuredStudy = getCaseStudyBySlug(division.featuredCaseStudySlug);
  const otherDivisions = divisions.filter((item) => item.id !== division.id);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });
  const rotateX = useTransform(smoothY, [0, 1], [8, -8]);
  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !showcaseRef.current) return;
    const rect = showcaseRef.current.getBoundingClientRect();
    mouseX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    mouseY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  }

  function handlePointerLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  useEffect(() => {
    setTheme(division.id);
  }, [division.id, setTheme]);

  return (
    <>
      {/* Division Hero */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)] py-16 sm:py-24">
        <GridPattern />
        <GlowEffect />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              onClick={() => resetTheme()}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
              Return to Mission Control
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary">{division.codeName}</Badge>
              <Badge variant="accent">{division.heroInspiration}</Badge>
            </div>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <RevealText>
                <p className="font-display text-xs font-semibold tracking-[0.2em] text-[var(--color-primary)] uppercase">
                  Active Theme // {division.theme.label}
                </p>
                <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
                  {division.divisionName}
                </h1>
              </RevealText>

              <RevealText delay={0.05}>
                <p className="text-lg font-medium text-[var(--color-accent)] sm:text-xl">
                  {division.tagline}
                </p>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-text-muted)]">
                  {division.longDescription}
                </p>
              </RevealText>

              <RevealText delay={0.1}>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button href="/contact" size="lg">
                    Brief {division.divisionName}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button href="/#armory" variant="secondary" size="lg">
                    Choose Another Specialist
                  </Button>
                </div>
              </RevealText>
            </div>

            <div
              ref={showcaseRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{ perspective: 1100 }}
              className="lg:col-span-4"
            >
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotateX,
                        rotateY,
                        transformStyle: "preserve-3d",
                      }
                }
              >
                <Card elevated className="relative overflow-hidden p-0 shadow-[0_0_40px_var(--glow-primary)]">
                  <div className="relative h-64 w-full overflow-hidden border-b border-[var(--color-border)] sm:h-72">
                    <Image
                      src={division.image}
                      alt={division.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface-elevated)] via-transparent to-black/40"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3 py-1 backdrop-blur-md">
                      <span className="text-[var(--color-primary)]">
                        <HeroEmblem divisionId={division.id} size={18} />
                      </span>
                      <span className="font-display text-[10px] font-semibold tracking-widest text-white uppercase">
                        {division.heroInspiration}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="font-display text-xs tracking-widest text-[var(--color-text-muted)] uppercase">
                      Mission Brief // Core Mandate
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {division.missionBrief}
                    </p>

                    <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[var(--color-border)] pt-4">
                      {division.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="font-display text-lg font-bold text-[var(--color-primary)]">
                            {metric.value}
                          </p>
                          <p className="text-[11px] leading-tight text-[var(--color-text-muted)]">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Division Services */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Division Capabilities"
            title={`How ${division.divisionName} delivers results.`}
            description="Every engagement combines focused technical execution with clear, measurable deliverables."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {division.services.map((service) => (
              <Card key={service.title} interactive className="flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="font-display text-xl font-bold text-[var(--color-text-primary)]">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {service.description}
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-[var(--color-border)] pt-4 text-xs text-[var(--color-text-muted)]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Business Outcomes & Stack */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/40 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <SectionHeading
              eyebrow="Expected Outcomes"
              title="What this division unlocks for your team."
            />
            <ul className="grid gap-3 sm:grid-cols-2">
              {division.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-sm text-[var(--color-text-primary)]"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <Card elevated className="h-full">
              <div className="flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-[var(--color-primary)]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[var(--color-text-primary)]">
                  Core Tooling &amp; Discipline
                </h3>
              </div>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                Battle-tested technologies and engineering practices used by {division.divisionName}.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {division.techStack.map((tech) => (
                  <Badge key={tech} variant="default">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Case Study */}
      {featuredStudy ? (
        <section className="border-t border-[var(--color-border)] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <SectionHeading
                  eyebrow="Division Proof"
                  title="Featured Mission Case Study"
                  description={`See how ${division.divisionName} applied this exact playbook in a concept client engagement.`}
                />
              </div>
              <div className="lg:col-span-7">
                <CaseStudyCard study={featuredStudy} />
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Switch to Another Division */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/40 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-lg font-bold text-[var(--color-text-primary)]">
            Switch Specialist Division
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {otherDivisions.map((item) => (
              <Link
                key={item.id}
                href={`/divisions/${item.slug}`}
                onClick={() => setTheme(item.id)}
                className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5 transition-colors hover:border-[var(--color-primary)]"
              >
                <span style={{ color: item.theme.primaryHex }}>
                  <HeroEmblem divisionId={item.id} size={24} />
                </span>
                <span className="min-w-0">
                  <span className="font-display block truncate text-xs font-bold text-[var(--color-text-primary)]">
                    {item.divisionName}
                  </span>
                  <span className="block truncate text-[11px] text-[var(--color-text-muted)]">
                    {item.heroInspiration}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={`Deploy ${division.divisionName} on your project.`}
        description={`Share your goals and timeline, and our ${division.divisionName} specialists will prepare a tailored mission brief.`}
      />
    </>
  );
}
