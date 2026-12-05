import React from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GridPattern } from "@/components/effects/GridPattern";

export default function NotFoundPage() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden py-20">
      <GridPattern />
      <div className="relative mx-auto max-w-lg px-4 text-center">
        <p className="font-display text-sm font-semibold tracking-[0.25em] text-[var(--color-primary)] uppercase">
          Error 404 // Sector Not Found
        </p>
        <h1 className="font-display mt-3 text-4xl font-bold text-[var(--color-text-primary)] sm:text-5xl">
          Mission coordinates missing.
        </h1>
        <p className="mt-4 text-base text-[var(--color-text-muted)]">
          The page or specialist division you requested could not be located. Return to Mission
          Control to select a division.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button href="/" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Mission Control
          </Button>
        </div>
      </div>
    </section>
  );
}
