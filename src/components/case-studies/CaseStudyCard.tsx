import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface CaseStudyCardProps {
  study: CaseStudy;
}

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  return (
    <Card interactive className="flex h-full flex-col justify-between">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="primary">{study.divisionName}</Badge>
          <span className="font-display text-xs text-[var(--color-text-muted)]">
            {study.year} • {study.timeline}
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium tracking-wider text-[var(--color-accent)] uppercase">
            {study.industry}
          </p>
          <h3 className="font-display text-xl font-bold text-[var(--color-text-primary)]">
            {study.title}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
            {study.summary}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-background)]/60 p-3">
          {study.results.map((result) => (
            <div key={result.label} className="min-w-0">
              <p className="font-display text-base font-bold text-[var(--color-primary)] sm:text-lg">
                {result.metric}
              </p>
              <p className="truncate text-[11px] text-[var(--color-text-muted)]" title={result.label}>
                {result.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
        <span className="text-xs text-[var(--color-text-muted)]">{study.client}</span>
        <Link
          href={`/work/${study.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:underline"
        >
          Read Case Study
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
