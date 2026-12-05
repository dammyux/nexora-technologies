import React from "react";
import { notFound } from "next/navigation";
import { getDivisionBySlug } from "@/data/divisions";
import { createMetadata } from "@/lib/seo";
import { DivisionDetailView } from "@/components/sections/DivisionDetailView";

const division = getDivisionBySlug("interface-design");

export const metadata = createMetadata({
  title: division?.divisionName ?? "Interface Design",
  description: division?.shortDescription,
  path: "/divisions/interface-design",
});

export default function InterfaceDesignPage() {
  if (!division) notFound();
  return <DivisionDetailView division={division} />;
}
