import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { caseStudies, getCaseStudyBySlug } from "@/data/case-studies";
import { createMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CaseStudyGallery } from "@/components/case-studies/CaseStudyGallery";
import { CTASection } from "@/components/sections/CTASection";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return createMetadata({ title: "Case Study Not Found", path: "/work" });

  return createMetadata({
    title: study.title,
    description: study.summary,
    path: `/work/${study.slug}`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return (
    <>
      <section className="border-b border-[var(--color-border)] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/work"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Selected Work
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="primary">{study.divisionName}</Badge>
            <Badge variant="default">{study.industry}</Badge>
            <Badge variant="default">
              {study.year} • {study.timeline}
            </Badge>
          </div>

          <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-text-muted)]">
            {study.summary}
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {study.results.map((result) => (
              <Card key={result.label} elevated>
                <p className="font-display text-3xl font-bold text-[var(--color-primary)]">
                  {result.metric}
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">
                  {result.label}
                </p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">{result.detail}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">
                The Challenge
              </h2>
              <p className="leading-relaxed text-[var(--color-text-muted)]">{study.challenge}</p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">
                The NEXORA Solution
              </h2>
              <p className="leading-relaxed text-[var(--color-text-muted)]">{study.solution}</p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <Card elevated>
              <h3 className="font-display text-base font-bold text-[var(--color-text-primary)]">
                Key Deliverables
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-text-muted)]">
                {study.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[var(--color-border)] pt-5">
                <h4 className="font-display text-xs font-semibold tracking-widest text-[var(--color-text-muted)] uppercase">
                  Tech Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {study.techStack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <Button href={`/divisions/${study.divisionId}`} variant="secondary" className="w-full">
                  Explore {study.divisionName}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/40 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">
            Architecture &amp; Interface Highlights
          </h2>
          <CaseStudyGallery items={study.gallery} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
