"use client";

import React from "react";
import { RotateCcw } from "lucide-react";
import { divisions } from "@/data/divisions";
import { siteConfig } from "@/data/site";
import { useNexoraTheme } from "@/components/theme/ThemeProvider";
import { HeroLocker } from "@/components/hero-armory/HeroLocker";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlowEffect } from "@/components/effects/GlowEffect";
import { GridPattern } from "@/components/effects/GridPattern";

export function HeroArmory() {
  const { theme, activeDivision, resetTheme } = useNexoraTheme();

  return (
    <section
      id="armory"
      aria-labelledby="armory-heading"
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-center overflow-hidden py-6 sm:py-8 lg:py-6"
    >
      <GridPattern />
      <GlowEffect className="opacity-75" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Mission Control Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-5 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="primary">NEXORA Technologies • 3D Armory Showroom</Badge>
              {theme !== "mission-control" && activeDivision ? (
                <button
                  type="button"
                  onClick={resetTheme}
                  className="inline-flex min-h-7 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)]"
                >
                  <RotateCcw className="h-3 w-3 text-[var(--color-primary)]" aria-hidden="true" />
                  Theme: {activeDivision.divisionName} (Reset)
                </button>
              ) : null}
            </div>

            <h1
              id="armory-heading"
              className="font-display text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl lg:text-4xl"
            >
              Choose your specialist armor to transform the mission.
            </h1>
            <p className="text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
              {siteConfig.subheadline} Select any 3D locker below to activate that division&apos;s
              complete visual theme and capabilities.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <Button href="/services" variant="secondary" size="sm">
              Capabilities
            </Button>
            <Button href="/contact" size="sm">
              Start a Project
            </Button>
          </div>
        </div>

        {/* 3D Hero Armory Lockers Grid (6 Lockers in Single Screen) */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {divisions.map((division, index) => (
            <HeroLocker key={division.id} division={division} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
