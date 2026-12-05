import React from "react";
import { notFound } from "next/navigation";
import { getDivisionBySlug } from "@/data/divisions";
import { createMetadata } from "@/lib/seo";
import { DivisionDetailView } from "@/components/sections/DivisionDetailView";

const division = getDivisionBySlug("growth-intelligence");

export const metadata = createMetadata({
  title: division?.divisionName ?? "Growth Intelligence",
  description: division?.shortDescription,
  path: "/divisions/growth-intelligence",
});

export default function GrowthIntelligencePage() {
  if (!division) notFound();
  return <DivisionDetailView division={division} />;
}
