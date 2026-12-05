"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { primaryNavLinks, siteConfig } from "@/data/site";
import { useNexoraTheme } from "@/components/theme/ThemeProvider";
import { HeroEmblem } from "@/components/hero-armory/HeroEmblem";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { MobileNav } from "@/components/layout/MobileNav";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, activeDivision, resetTheme } = useNexoraTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-background)]/85 backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-primary-contrast)]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-[var(--radius-sm)] text-[var(--color-text-primary)] transition-opacity hover:opacity-90"
        >
          <span className="text-[var(--color-primary)]">
            <HeroEmblem divisionId={theme} size={32} />
          </span>
          <div>
            <span className="font-display block text-sm font-bold tracking-[0.16em] uppercase sm:text-base">
              {siteConfig.shortName}
            </span>
            <span className="block text-[10px] tracking-[0.18em] text-[var(--color-text-muted)] uppercase">
              {activeDivision ? activeDivision.divisionName : "Technologies"}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {primaryNavLinks.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {activeDivision && pathname !== "/" ? (
            <Link
              href="/"
              onClick={() => resetTheme()}
              className="hidden items-center gap-1.5 rounded-full border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-text-primary)] xl:inline-flex"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Return to Mission Control
            </Link>
          ) : null}

          <ThemeSwitcher />

          <div className="hidden sm:block">
            <Button href="/contact" size="sm">
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
