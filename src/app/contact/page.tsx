import React from "react";
import { Clock, Mail, MapPin, ShieldCheck } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = createMetadata({
  title: "Start a Project",
  description:
    "Submit a project inquiry to NEXORA Technologies. Share your goals, preferred specialist division, and timeline.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <SectionHeading
              eyebrow="Start a Project"
              title="Brief our mission team."
              description="Tell us what you are building, which specialist division fits best, and your target launch window. We will respond with a clear next step."
            />

            <div className="space-y-4">
              <Card className="flex items-start gap-3.5 p-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-bold text-[var(--color-text-primary)]">
                    Direct Mission Desk
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm text-[var(--color-primary)] hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </Card>

              <Card className="flex items-start gap-3.5 p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-bold text-[var(--color-text-primary)]">
                    Response SLA
                  </p>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Structured discovery response within 1 business day.
                  </p>
                </div>
              </Card>

              <Card className="flex items-start gap-3.5 p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-bold text-[var(--color-text-primary)]">
                    Operating Model
                  </p>
                  <p className="text-sm text-[var(--color-text-muted)]">{siteConfig.location}</p>
                </div>
              </Card>

              <Card className="flex items-start gap-3.5 p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-bold text-[var(--color-text-primary)]">
                    Validated &amp; Spam-Protected
                  </p>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Client + server Zod validation with honeypot protection.
                  </p>
                </div>
              </Card>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
