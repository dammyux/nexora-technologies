"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Division } from "@/types";
import { useNexoraTheme } from "@/components/theme/ThemeProvider";
import { HeroEmblem } from "@/components/hero-armory/HeroEmblem";
import { cn } from "@/lib/utils";

interface HeroLockerProps {
  division: Division;
  index: number;
}

export function HeroLocker({ division, index }: HeroLockerProps) {
  const { theme, setTheme } = useNexoraTheme();
  const prefersReducedMotion = useReducedMotion();
  const isActive = theme === division.id;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border bg-[var(--color-surface)] p-6 transition-all duration-300",
        isActive
          ? "border-[var(--color-primary)] shadow-[0_0_32px_var(--glow-primary)]"
          : "border-[var(--color-border)] hover:border-[var(--color-primary)]"
      )}
      style={
        {
          "--locker-primary": division.theme.primaryHex,
          "--locker-accent": division.theme.accentHex,
        } as React.CSSProperties
      }
    >
      {/* Subtle division color glow on hover/active */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full blur-3xl transition-opacity duration-300",
          isActive ? "opacity-30" : "opacity-0 group-hover:opacity-25 group-focus-within:opacity-25"
        )}
        style={{ background: division.theme.primaryHex }}
      />

      {/* Top corner tactical accent line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 opacity-80 transition-opacity group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${division.theme.primaryHex}, ${division.theme.accentHex}, transparent)`,
        }}
      />

      <div className="relative space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-[var(--radius-md)] border border-white/10 bg-[var(--color-surface-elevated)] transition-transform duration-300 group-hover:scale-105"
            style={{ color: division.theme.primaryHex }}
          >
            <HeroEmblem divisionId={division.id} size={34} />
          </div>

          <div className="text-right">
            <span className="font-display block text-[10px] font-semibold tracking-[0.18em] text-[var(--color-text-muted)] uppercase">
              {division.codeName}
            </span>
            <span
              className="mt-1 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium"
              style={{ color: division.theme.accentHex }}
            >
              {division.heroInspiration}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-xl font-bold text-[var(--color-text-primary)]">
            {division.divisionName}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
            {division.shortDescription}
          </p>
        </div>

        <ul className="space-y-1.5 border-t border-white/10 pt-4 text-xs text-[var(--color-text-muted)]">
          {division.services.slice(0, 2).map((service) => (
            <li key={service.title} className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: division.theme.primaryHex }}
                aria-hidden="true"
              />
              <span>{service.title}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-6 flex flex-wrap items-center gap-2.5 pt-2">
        <Link
          href={`/divisions/${division.slug}`}
          onClick={() => setTheme(division.id)}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-[var(--radius-md)] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
          style={{ backgroundColor: division.theme.primaryHex }}
        >
          <span>{division.ctaLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={() => setTheme(division.id)}
          aria-pressed={isActive}
          aria-label={`Preview ${division.divisionName} theme`}
          className={cn(
            "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3 py-2 text-xs font-semibold transition-colors",
            isActive
              ? "border-[var(--color-primary)] bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
              : "border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-text-primary)]"
          )}
        >
          {isActive ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Active
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Theme
            </>
          )}
        </button>
      </div>
    </motion.article>
  );
}
