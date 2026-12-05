"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Division } from "@/types";
import { HeroEmblem } from "@/components/hero-armory/HeroEmblem";

interface ThemePreloaderProps {
  division: Division;
  onComplete: () => void;
}

export function ThemePreloader({ division, onComplete }: ThemePreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      const timer = setTimeout(onComplete, 180);
      return () => clearTimeout(timer);
    }

    const start = performance.now();
    const duration = 1150;
    let frameId = 0;

    function tick(now: number) {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        onComplete();
      }
    }

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--color-background)]/98 px-6 backdrop-blur-2xl"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-96 w-96 rounded-full opacity-35 blur-3xl"
        style={{ background: division.theme.primaryHex }}
      />

      <div className="relative flex w-full max-w-md flex-col items-center text-center">
        <div
          className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-[var(--color-surface-elevated)] shadow-[0_0_40px_var(--glow-primary)]"
          style={{ color: division.theme.primaryHex }}
        >
          <HeroEmblem divisionId={division.id} size={46} />
        </div>

        <p className="font-display mt-6 text-xs font-semibold tracking-[0.25em] text-[var(--color-primary)] uppercase">
          {division.codeName} {"//"} Initializing Suit Theme
        </p>
        <h2 className="font-display mt-2 text-2xl font-bold text-[var(--color-text-primary)] sm:text-3xl">
          {division.divisionName}
        </h2>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Transforming NEXORA interface into {division.theme.label}...
        </p>

        <div className="mt-8 h-2 w-full overflow-hidden rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]">
          <div
            className="h-full transition-all duration-75"
            style={{
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${division.theme.primaryHex}, ${division.theme.accentHex})`,
            }}
          />
        </div>
        <span className="font-display mt-2 text-xs font-semibold text-[var(--color-text-muted)]">
          {progress}%
        </span>
      </div>
    </motion.div>
  );
}
