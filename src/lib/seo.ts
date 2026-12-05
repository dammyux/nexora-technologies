import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

interface MetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
}

export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  keywords = [],
}: MetadataOptions = {}): Metadata {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} — ${siteConfig.tagline}`;
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      "website design and development company",
      "web application development",
      "UI/UX design agency",
      "website redesign services",
      "performance optimization",
      "SEO and conversion optimization",
      "NEXORA Technologies",
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [
        {
          url: `${siteConfig.url}/og-image.svg`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${siteConfig.url}/og-image.svg`],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
