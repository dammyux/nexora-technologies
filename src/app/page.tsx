import React from "react";
import { createMetadata } from "@/lib/seo";
import { HeroArmory } from "@/components/hero-armory/HeroArmory";

export const metadata = createMetadata({
  path: "/",
});

export default function HomePage() {
  return <HeroArmory />;
}
