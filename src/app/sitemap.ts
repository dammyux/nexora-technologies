import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { divisions } from "@/data/divisions";
import { caseStudies } from "@/data/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const now = new Date();

  const staticRoutes = ["", "/about", "/services", "/work", "/process", "/faq", "/contact"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })
  );

  const divisionRoutes = divisions.map((division) => ({
    url: `${baseUrl}/divisions/${division.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const caseStudyRoutes = caseStudies.map((study) => ({
    url: `${baseUrl}/work/${study.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...divisionRoutes, ...caseStudyRoutes];
}
