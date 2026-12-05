import React from "react";
import { notFound } from "next/navigation";
import { getDivisionBySlug } from "@/data/divisions";
import { createMetadata } from "@/lib/seo";
import { DivisionDetailView } from "@/components/sections/DivisionDetailView";

const division = getDivisionBySlug("performance-engineering");

export const metadata = createMetadata({
  title: division?.divisionName ?? "Performance Engineering",
  description: division?.shortDescription,
  path: "/divisions/performance-engineering",
});

export default function PerformanceEngineeringPage() {
  if (!division) notFound();
  return <DivisionDetailView division={division} />;
}
