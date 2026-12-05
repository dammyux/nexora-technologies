import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { servicesList } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { AnimatedSection } from "@/components/motion/AnimatedSection";

export function ServicesSection() {
  return (
    <AnimatedSection className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Capabilities"
            title="Full-spectrum digital services, built for outcomes."
            description="From custom Next.js web applications to Core Web Vitals tuning and conversion architecture, each capability is backed by a dedicated specialist division."
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:underline"
          >
            View all services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service) => (
            <Card key={service.id} interactive className="flex h-full flex-col justify-between">
              <div className="space-y-4">
                <Badge variant="accent">{service.divisionName}</Badge>
                <h3 className="font-display text-xl font-bold text-[var(--color-text-primary)]">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {service.summary}
                </p>
                <ul className="space-y-2 pt-2 text-xs text-[var(--color-text-muted)]">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                <Link
                  href={`/divisions/${service.divisionId}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:underline"
                >
                  Explore {service.divisionName}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
