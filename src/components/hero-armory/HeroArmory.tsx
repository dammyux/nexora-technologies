"use client";

import React from "react";
import { RotateCcw } from "lucide-react";
import { divisions } from "@/data/divisions";
import { useNexoraTheme } from "@/components/theme/ThemeProvider";
import { HeroLocker } from "@/components/hero-armory/HeroLocker";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HeroArmory() {
  const { theme, activeDivision, resetTheme } = useNexoraTheme();

  return (
    <section
      id="armory"
      aria-labelledby="armory-heading"
      className="relative border-y border-[var(--color-border)] bg-[var(--color-background)]/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div id="armory-heading">
            <SectionHeading
              eyebrow="Hero Armory // Choose Your Mission Team"
              title="Choose the right specialist for your mission."
              description="Every digital challenge requires a different combination of strategy, design, engineering, and growth. Select a specialist division to explore how NEXORA approaches your challenge."
            />
          </div>

          {theme !== "mission-control" && activeDivision ? (
            <button
              type="button"
              onClick={resetTheme}
              className="inline-flex min-h-10 shrink-0 items-center gap-2 self-start rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-2 text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)] md:self-end"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
              Active: {activeDivision.divisionName} (Reset)
            </button>
          ) : null}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {divisions.map((division, index) => (
            <HeroLocker key={division.id} division={division} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
