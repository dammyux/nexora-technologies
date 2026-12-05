import React from "react";
import { notFound } from "next/navigation";
import { getDivisionBySlug } from "@/data/divisions";
import { createMetadata } from "@/lib/seo";
import { DivisionDetailView } from "@/components/sections/DivisionDetailView";

const division = getDivisionBySlug("experience-intelligence");

export const metadata = createMetadata({
  title: division?.divisionName ?? "Experience Intelligence",
  description: division?.shortDescription,
  path: "/divisions/experience-intelligence",
});

export default function ExperienceIntelligencePage() {
  if (!division) notFound();
  return <DivisionDetailView division={division} />;
}
