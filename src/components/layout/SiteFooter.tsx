"use client";

import React from "react";
import Link from "next/link";
import { footerLinks, siteConfig } from "@/data/site";
import { useNexoraTheme } from "@/components/theme/ThemeProvider";
import { HeroEmblem } from "@/components/hero-armory/HeroEmblem";

export function SiteFooter() {
  const { theme, resetTheme } = useNexoraTheme();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="text-[var(--color-primary)]">
                <HeroEmblem divisionId={theme} size={34} />
              </span>
              <div>
                <span className="font-display block text-base font-bold tracking-[0.16em] text-[var(--color-text-primary)] uppercase">
                  {siteConfig.name}
                </span>
                <span className="block text-xs text-[var(--color-text-muted)]">
                  {siteConfig.tagline}
                </span>
              </div>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-[var(--color-text-muted)]">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[var(--color-text-muted)]">
              <span>{siteConfig.location}</span>
              <span aria-hidden="true">•</span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-[var(--color-primary)] hover:underline"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display mb-4 text-xs font-semibold tracking-[0.18em] text-[var(--color-text-primary)] uppercase">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-xs font-semibold tracking-[0.18em] text-[var(--color-text-primary)] uppercase">
                Specialist Divisions
              </h3>
              {theme !== "mission-control" ? (
                <button
                  type="button"
                  onClick={resetTheme}
                  className="text-xs font-medium text-[var(--color-primary)] hover:underline"
                >
                  Reset Theme
                </button>
              ) : null}
            </div>
            <ul className="grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {footerLinks.divisions.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 space-y-3 border-t border-[var(--color-border)] pt-8 text-xs leading-relaxed text-[var(--color-text-muted)]">
          <p className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-background)]/60 p-4">
            <strong className="text-[var(--color-text-primary)]">Concept Disclaimer:</strong>{" "}
            {siteConfig.disclaimer}
          </p>
          <div className="flex flex-col justify-between gap-2 pt-2 sm:flex-row sm:items-center">
            <p>© 2026 {siteConfig.name}. Portfolio Concept Showcase.</p>
            <p>Built with Next.js App Router, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
