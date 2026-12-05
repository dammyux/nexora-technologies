"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, RotateCcw, Shield } from "lucide-react";
import { divisions } from "@/data/divisions";
import { useNexoraTheme } from "@/components/theme/ThemeProvider";
import { HeroEmblem } from "@/components/hero-armory/HeroEmblem";
import { cn } from "@/lib/utils";

export function ThemeSwitcher() {
  const { theme, activeDivision, setTheme, resetTheme } = useNexoraTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Switch active specialist division theme"
        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)]"
      >
        <span
          className="h-2 w-2 rounded-full bg-[var(--color-primary)] shadow-[0_0_8px_var(--color-primary)]"
          aria-hidden="true"
        />
        <span className="hidden max-w-[140px] truncate sm:inline">
          {activeDivision ? activeDivision.divisionName : "Mission Control"}
        </span>
        <span className="sm:hidden">{activeDivision ? "Specialist" : "Armory"}</span>
        <ChevronDown
          className={cn("h-3.5 w-3.5 text-[var(--color-text-muted)] transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="listbox"
          aria-label="Specialist Divisions"
          className="absolute right-0 z-50 mt-2 w-72 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-2 shadow-[var(--shadow-lg)]"
        >
          <div className="mb-1.5 flex items-center justify-between px-2.5 py-1">
            <span className="font-display text-[11px] font-semibold tracking-widest text-[var(--color-text-muted)] uppercase">
              Active Theme
            </span>
            {theme !== "mission-control" ? (
              <button
                type="button"
                onClick={() => {
                  resetTheme();
                  setOpen(false);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-primary)] hover:underline"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            ) : null}
          </div>

          <button
            type="button"
            role="option"
            aria-selected={theme === "mission-control"}
            onClick={() => {
              resetTheme();
              setOpen(false);
            }}
            className={cn(
              "flex w-full items-center gap-3 rounded-[var(--radius-md)] px-2.5 py-2 text-left text-sm transition-colors",
              theme === "mission-control"
                ? "bg-[var(--color-primary)]/15 text-[var(--color-text-primary)]"
                : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
            )}
          >
            <Shield className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">Mission Control (Default)</p>
              <p className="truncate text-xs text-[var(--color-text-muted)]">Armory Overview</p>
            </div>
          </button>

          <div className="my-1.5 border-t border-[var(--color-border)]" />

          <div className="space-y-1">
            {divisions.map((division) => {
              const isSelected = theme === division.id;
              return (
                <div
                  key={division.id}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-[var(--radius-md)] px-2.5 py-2 text-sm transition-colors",
                    isSelected
                      ? "bg-[var(--color-primary)]/15 text-[var(--color-text-primary)]"
                      : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
                  )}
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setTheme(division.id);
                      setOpen(false);
                    }}
                    className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                  >
                    <span style={{ color: division.theme.primaryHex }}>
                      <HeroEmblem divisionId={division.id} size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-[var(--color-text-primary)]">
                        {division.divisionName}
                      </span>
                      <span className="block truncate text-[11px] text-[var(--color-text-muted)]">
                        {division.heroInspiration}
                      </span>
                    </span>
                  </button>
                  <Link
                    href={`/divisions/${division.slug}`}
                    onClick={() => {
                      setTheme(division.id);
                      setOpen(false);
                    }}
                    className="shrink-0 rounded px-2 py-1 text-[11px] font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)]/15"
                  >
                    View
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
