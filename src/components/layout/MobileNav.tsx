"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { primaryNavLinks } from "@/data/site";
import { divisions } from "@/data/divisions";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-navigation-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)]"
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
      </button>

      {open ? (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto border-t border-[var(--color-border)] bg-[var(--color-background)]/98 p-6 backdrop-blur-xl"
        >
          <nav aria-label="Mobile navigation" className="space-y-6">
            <ul className="space-y-2">
              {primaryNavLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex min-h-11 items-center rounded-[var(--radius-md)] px-4 text-base font-medium transition-colors",
                        isActive
                          ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
                          : "text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-[var(--color-border)] pt-5">
              <p className="font-display mb-3 px-4 text-xs font-semibold tracking-widest text-[var(--color-text-muted)] uppercase">
                Specialist Divisions
              </p>
              <ul className="space-y-1.5">
                {divisions.map((division) => (
                  <li key={division.id}>
                    <Link
                      href={`/divisions/${division.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex min-h-11 items-center justify-between rounded-[var(--radius-md)] px-4 text-sm text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
                    >
                      <span>{division.divisionName}</span>
                      <span className="text-xs text-[var(--color-primary)]">{division.heroInspiration}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Button href="/contact" size="lg" className="w-full" onClick={() => setOpen(false)}>
                Start a Project
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
