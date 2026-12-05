import React from "react";
import { notFound } from "next/navigation";
import { getDivisionBySlug } from "@/data/divisions";
import { createMetadata } from "@/lib/seo";
import { DivisionDetailView } from "@/components/sections/DivisionDetailView";

const division = getDivisionBySlug("digital-strategy");

export const metadata = createMetadata({
  title: division?.divisionName ?? "Digital Strategy",
  description: division?.shortDescription,
  path: "/divisions/digital-strategy",
});

export default function DigitalStrategyPage() {
  if (!division) notFound();
  return <DivisionDetailView division={division} />;
}
