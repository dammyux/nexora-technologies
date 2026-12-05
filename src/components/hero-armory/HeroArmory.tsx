"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { ArrowRight, RotateCcw, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { divisions } from "@/data/divisions";
import { siteConfig } from "@/data/site";
import type { Division } from "@/types";
import { useNexoraTheme } from "@/components/theme/ThemeProvider";
import { HeroLocker } from "@/components/hero-armory/HeroLocker";
import { HeroEmblem } from "@/components/hero-armory/HeroEmblem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GridPattern } from "@/components/effects/GridPattern";
import { ThemePreloader } from "@/components/three/ThemePreloader";
import type { CameraPreset } from "@/components/three/HeroArmorStage";
import { cn } from "@/lib/utils";

const HeroArmorStage = dynamic(
  () => import("@/components/three/HeroArmorStage").then((mod) => mod.HeroArmorStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center text-xs text-[var(--color-text-muted)]">
        Initializing 3D WebGL Armor Stage...
      </div>
    ),
  }
);

const CAMERA_PRESETS: { id: CameraPreset; label: string }[] = [
  { id: "auto", label: "Auto 360°" },
  { id: "front", label: "Front" },
  { id: "upper", label: "Upper" },
  { id: "side", label: "Side" },
  { id: "lower", label: "Lower" },
];

export function HeroArmory() {
  const router = useRouter();
  const { theme, activeDivision, setTheme, resetTheme } = useNexoraTheme();
  const [inspectedDivision, setInspectedDivision] = useState<Division | null>(null);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("auto");
  const [preloadingDivision, setPreloadingDivision] = useState<Division | null>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setInspectedDivision(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLaunchDivision = useCallback(() => {
    if (!inspectedDivision) return;
    setTheme(inspectedDivision.id);
    setPreloadingDivision(inspectedDivision);
    setInspectedDivision(null);
  }, [inspectedDivision, setTheme]);

  const handlePreloadComplete = useCallback(() => {
    if (!preloadingDivision) return;
    const slug = preloadingDivision.slug;
    setPreloadingDivision(null);
    router.push(`/divisions/${slug}`);
  }, [preloadingDivision, router]);

  return (
    <section
      id="armory"
      aria-labelledby="armory-heading"
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-center overflow-hidden py-6 sm:py-8 lg:py-6"
    >
      <GridPattern />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Mission Control Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-5 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="primary">NEXORA Technologies • 3D WebGL Armory</Badge>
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
              Inspect the 3D armor. Transform the mission.
            </h1>
            <p className="text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
              {siteConfig.subheadline} Click any hero locker to bring the 3D armor forward, rotate
              through every angle, and launch that division&apos;s themed experience.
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
            <HeroLocker
              key={division.id}
              division={division}
              index={index}
              onInspect={(div) => {
                setCameraPreset("auto");
                setInspectedDivision(div);
              }}
            />
          ))}
        </div>
      </div>

      {/* Live 3D Armor Inspection Stage Modal */}
      <AnimatePresence>
        {inspectedDivision ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="inspector-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="relative grid w-full max-w-5xl overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-primary)] bg-[var(--color-surface)] shadow-[0_0_60px_var(--glow-primary)] lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setInspectedDivision(null)}
                aria-label="Close 3D armor inspection"
                className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-background)]/80 text-[var(--color-text-primary)] hover:border-[var(--color-primary)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Left: Live Interactive 3D WebGL Armor Canvas */}
              <div className="bg-tech-grid relative h-[360px] border-b border-[var(--color-border)] bg-[var(--color-background)] sm:h-[440px] lg:col-span-7 lg:h-[520px] lg:border-r lg:border-b-0">
                <HeroArmorStage division={inspectedDivision} preset={cameraPreset} />

                {/* Camera Angle Controls */}
                <div className="absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-center justify-center gap-1.5">
                  {CAMERA_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setCameraPreset(preset.id)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-md transition-colors",
                        cameraPreset === preset.id
                          ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-primary-contrast)]"
                          : "border-white/15 bg-black/65 text-white/85 hover:border-white/40"
                      )}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Armor Telemetry & Enter Division CTA */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-background)]"
                      style={{ color: inspectedDivision.theme.primaryHex }}
                    >
                      <HeroEmblem divisionId={inspectedDivision.id} size={28} />
                    </div>
                    <div>
                      <p className="font-display text-[11px] font-semibold tracking-[0.18em] text-[var(--color-primary)] uppercase">
                        {inspectedDivision.codeName}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {inspectedDivision.heroInspiration} • Drag to rotate 360°
                      </p>
                    </div>
                  </div>

                  <h2
                    id="inspector-title"
                    className="font-display text-2xl font-bold text-[var(--color-text-primary)] sm:text-3xl"
                  >
                    {inspectedDivision.divisionName}
                  </h2>

                  <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {inspectedDivision.missionBrief}
                  </p>

                  <div className="grid grid-cols-3 gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-background)]/70 p-3">
                    {inspectedDivision.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-display text-base font-bold text-[var(--color-primary)]">
                          {metric.value}
                        </p>
                        <p className="text-[10px] text-[var(--color-text-muted)]">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 pt-4">
                  <button
                    type="button"
                    onClick={handleLaunchDivision}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-primary-contrast)] shadow-[0_0_24px_var(--glow-primary)] transition-all hover:brightness-110"
                  >
                    <span>Launch {inspectedDivision.divisionName}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectedDivision(null)}
                    className="inline-flex min-h-10 w-full items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                  >
                    Back to Armory Showroom
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Themed Preloader Transition */}
      <AnimatePresence>
        {preloadingDivision ? (
          <ThemePreloader division={preloadingDivision} onComplete={handlePreloadComplete} />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
