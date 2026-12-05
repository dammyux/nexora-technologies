import React from "react";
import { notFound } from "next/navigation";
import { getDivisionBySlug } from "@/data/divisions";
import { createMetadata } from "@/lib/seo";
import { DivisionDetailView } from "@/components/sections/DivisionDetailView";

const division = getDivisionBySlug("product-engineering");

export const metadata = createMetadata({
  title: division?.divisionName ?? "Product Engineering",
  description: division?.shortDescription,
  path: "/divisions/product-engineering",
});

export default function ProductEngineeringPage() {
  if (!division) notFound();
  return <DivisionDetailView division={division} />;
}
