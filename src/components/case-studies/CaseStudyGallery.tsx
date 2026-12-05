import React from "react";
import type { CaseStudy } from "@/types";
import { Card } from "@/components/ui/Card";

interface CaseStudyGalleryProps {
  items: CaseStudy["gallery"];
}

export function CaseStudyGallery({ items }: CaseStudyGalleryProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((item, idx) => (
        <Card key={item.title} elevated className="overflow-hidden p-0">
          <div className="bg-tech-grid relative flex h-52 items-center justify-center border-b border-[var(--color-border)] bg-[var(--color-background)] p-6">
            <div className="w-full max-w-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-md)]">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <span className="font-display text-[10px] tracking-widest text-[var(--color-text-muted)] uppercase">
                  BLUEPRINT // 0{idx + 1}
                </span>
              </div>

              {item.layout === "metrics" ? (
                <div className="grid grid-cols-3 gap-2">
                  <div className="h-14 rounded bg-[var(--color-primary)]/20 p-2">
                    <div className="h-2 w-8 rounded bg-[var(--color-primary)]" />
                    <div className="mt-2 h-4 w-12 rounded bg-white/20" />
                  </div>
                  <div className="h-14 rounded bg-[var(--color-surface-elevated)] p-2">
                    <div className="h-2 w-10 rounded bg-[var(--color-accent)]" />
                    <div className="mt-2 h-4 w-10 rounded bg-white/15" />
                  </div>
                  <div className="h-14 rounded bg-[var(--color-surface-elevated)] p-2">
                    <div className="h-2 w-8 rounded bg-white/40" />
                    <div className="mt-2 h-4 w-12 rounded bg-white/15" />
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="h-3 w-2/3 rounded bg-[var(--color-primary)]/40" />
                  <div className="h-2.5 w-full rounded bg-white/10" />
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="h-10 rounded border border-[var(--color-border)] bg-[var(--color-surface-elevated)]" />
                    <div className="h-10 rounded border border-[var(--color-border)] bg-[var(--color-surface-elevated)]" />
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="p-5">
            <h3 className="font-display text-base font-bold text-[var(--color-text-primary)]">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">{item.caption}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
