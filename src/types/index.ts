export type ThemeId =
  | "mission-control"
  | "product-engineering"
  | "performance-engineering"
  | "digital-strategy"
  | "experience-intelligence"
  | "interface-design"
  | "growth-intelligence";

export type DivisionId = Exclude<ThemeId, "mission-control">;

export interface Division {
  id: DivisionId;
  slug: DivisionId;
  codeName: string;
  heroInspiration: string;
  divisionName: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  missionBrief: string;
  services: {
    title: string;
    description: string;
    deliverables: string[];
  }[];
  outcomes: string[];
  techStack: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  theme: {
    label: string;
    primaryHex: string;
    accentHex: string;
    pattern: "hex-grid" | "impact-grid" | "shield-rings" | "tactical-grid" | "web-mesh" | "crosshair";
  };
  ctaLabel: string;
  featuredCaseStudySlug: string;
  image: string;
  imageAlt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  divisionId: DivisionId;
  divisionName: string;
  summary: string;
  capabilities: string[];
  idealFor: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  divisionId: DivisionId;
  divisionName: string;
  year: string;
  timeline: string;
  summary: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    label: string;
    detail: string;
  }[];
  deliverables: string[];
  techStack: string[];
  gallery: {
    title: string;
    caption: string;
    layout: "architecture" | "metrics" | "interface" | "mobile";
  }[];
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  activities: string[];
  deliverable: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  divisionId: DivisionId;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Process" | "Technical" | "Engagement";
}

export interface NavLink {
  label: string;
  href: string;
}
