import React from "react";
import { createMetadata } from "@/lib/seo";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = createMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about NEXORA Technologies, our Hero Armory theme system, timelines, tech stack, and accessibility standards.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <>
      <FAQSection />
      <CTASection />
    </>
  );
}
