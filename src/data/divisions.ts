import type { Division, DivisionId } from "@/types";

export const divisions: Division[] = [
  {
    id: "product-engineering",
    slug: "product-engineering",
    codeName: "UNIT-01 // MK-ARCHITECT",
    heroInspiration: "Iron Man-Inspired",
    divisionName: "Product Engineering",
    tagline: "Precision-engineered websites and full-stack web applications.",
    shortDescription:
      "Build fast, scalable websites and web applications with a strong technical foundation.",
    longDescription:
      "Our Product Engineering division architects resilient digital platforms from the ground up. Using modern React, Next.js, TypeScript, and modular API integrations, we turn complex product requirements into clean, maintainable software built to scale with your business.",
    missionBrief:
      "Deploy modular frontend and full-stack architecture that eliminates technical debt, accelerates feature velocity, and integrates seamlessly with your business systems.",
    services: [
      {
        title: "Custom Web Applications",
        description:
          "Interactive SaaS dashboards, customer portals, and internal tools built with Next.js App Router and TypeScript.",
        deliverables: ["Type-safe React architecture", "API & webhook integrations", "Automated CI/CD"],
      },
      {
        title: "Marketing & Flagship Websites",
        description:
          "High-craft company websites engineered for instant page loads, editorial clarity, and effortless future expansion.",
        deliverables: ["Component design system", "SEO-ready App Router", "CMS-ready data layer"],
      },
      {
        title: "System Integrations & Modernization",
        description:
          "Migrate legacy frontends to modern, maintainable codebases connected cleanly to payments, CRMs, and analytics.",
        deliverables: ["Legacy code audit", "Incremental migration plan", "Zero-downtime cutover"],
      },
    ],
    outcomes: [
      "Clean, modular TypeScript codebase your team can own and extend",
      "Faster release cycles through reusable UI primitives",
      "Reliable third-party integrations without brittle glue code",
      "Production-grade deployment pipelines on modern edge hosting",
    ],
    techStack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "REST / GraphQL", "Netlify"],
    metrics: [
      { label: "Target Build Reliability", value: "99.9%" },
      { label: "Type Coverage", value: "100%" },
      { label: "Component Reuse", value: "3.4x" },
    ],
    theme: {
      label: "Crimson & Gold Reactor",
      primaryHex: "#E63946",
      accentHex: "#F4B942",
      pattern: "hex-grid",
    },
    ctaLabel: "Explore Product Engineering",
    featuredCaseStudySlug: "vanguard-cloud-console",
    image: "/images/heroes/product-engineering.jpg",
    imageAlt: "3D-rendered crimson and gold mechanized exo-suit armor in a holographic armory bay",
  },
  {
    id: "performance-engineering",
    slug: "performance-engineering",
    codeName: "UNIT-02 // GAMMA-CORE",
    heroInspiration: "Hulk-Inspired",
    divisionName: "Performance Engineering",
    tagline: "Raw speed, Core Web Vitals mastery, and rock-solid reliability.",
    shortDescription:
      "Maximize speed, scalability, Core Web Vitals, and infrastructure resilience under heavy load.",
    longDescription:
      "Slow websites silently tax every marketing dollar you spend. Our Performance Engineering division strips away render-blocking bloat, optimizes asset delivery, and hardens your web architecture so pages snap into view even on constrained mobile networks.",
    missionBrief:
      "Eliminate latency bottlenecks across rendering, bundling, fonts, and media so your site consistently hits top Core Web Vitals scores.",
    services: [
      {
        title: "Core Web Vitals Optimization",
        description:
          "Targeted engineering to bring LCP, INP, and CLS firmly into the green across mobile and desktop.",
        deliverables: ["LCP & INP profiling", "Bundle & code-split audit", "Layout-shift elimination"],
      },
      {
        title: "Edge Caching & Asset Pipelines",
        description:
          "Smart image optimization, font subsetting, and edge caching strategies that cut time-to-first-byte.",
        deliverables: ["Next/Image & AVIF/WebP pipeline", "CDN cache headers", "Critical CSS tuning"],
      },
      {
        title: "Scalability & Load Readiness",
        description:
          "Prepare high-traffic launches and seasonal spikes with resilient rendering strategies and lean client bundles.",
        deliverables: ["SSR/ISR strategy", "Third-party script governance", "Synthetic monitoring"],
      },
    ],
    outcomes: [
      "Sub-second perceived page transitions and crisp interaction responsiveness",
      "Higher search rankings driven by strong Core Web Vitals",
      "Lower bounce rates on mobile and emerging-market connections",
      "Leaner JavaScript payloads that reduce battery and CPU strain",
    ],
    techStack: ["Lighthouse", "Web Vitals", "Next.js RSC", "Edge CDN", "Bundle Analyzer", "Perfetto"],
    metrics: [
      { label: "Target Lighthouse Perf", value: "98+" },
      { label: "LCP Target", value: "< 1.2s" },
      { label: "CLS Target", value: "0.00" },
    ],
    theme: {
      label: "Gamma Kinetic",
      primaryHex: "#22C55E",
      accentHex: "#A3E635",
      pattern: "impact-grid",
    },
    ctaLabel: "Explore Performance Engineering",
    featuredCaseStudySlug: "kinetix-commerce-acceleration",
    image: "/images/heroes/performance-engineering.jpg",
    imageAlt: "3D-rendered emerald and obsidian gamma-infused armored titan in a containment bay",
  },
  {
    id: "digital-strategy",
    slug: "digital-strategy",
    codeName: "UNIT-03 // AEGIS-COMMAND",
    heroInspiration: "Captain America-Inspired",
    divisionName: "Digital Strategy",
    tagline: "Disciplined roadmaps, brand positioning, and technical leadership.",
    shortDescription:
      "Align brand positioning, product roadmaps, and execution into one decisive digital plan.",
    longDescription:
      "Great engineering fails if it solves the wrong problem. Our Digital Strategy division partners with founders and leadership teams to clarify messaging, prioritize MVP scope, structure information architecture, and guide projects from concept to launch with zero guesswork.",
    missionBrief:
      "Establish a clear, defensible product roadmap and brand narrative that unites design, engineering, and business goals.",
    services: [
      {
        title: "Product & MVP Roadmapping",
        description:
          "Define what belongs in v1 versus v2 so you ship high-impact value quickly without over-engineering.",
        deliverables: ["Scope prioritization matrix", "Technical ADR briefs", "Phased release plan"],
      },
      {
        title: "Brand & Messaging Architecture",
        description:
          "Craft clear, confident value propositions and page narratives that resonate with buyers within five seconds.",
        deliverables: ["Positioning framework", "Homepage copy architecture", "Audience personas"],
      },
      {
        title: "Information Architecture & Audits",
        description:
          "Restructure complex sites into intuitive navigation flows that guide visitors naturally toward conversion.",
        deliverables: ["Sitemap & user flows", "Content hierarchy model", "Stakeholder alignment"],
      },
    ],
    outcomes: [
      "Clear alignment between executive vision and engineering execution",
      "Faster time-to-market by cutting low-value scope early",
      "Sharper positioning that differentiates you from generic competitors",
      "Documented architectural decisions that age gracefully",
    ],
    techStack: ["PRD / DRD / ADR", "IA Mapping", "Competitive Audits", "User Flows", "KPI Frameworks"],
    metrics: [
      { label: "Discovery Sprint", value: "1-2 Wks" },
      { label: "Scope Clarity", value: "100%" },
      { label: "Launch Predictability", value: "High" },
    ],
    theme: {
      label: "Vanguard Shield",
      primaryHex: "#3B82F6",
      accentHex: "#EF4444",
      pattern: "shield-rings",
    },
    ctaLabel: "Explore Digital Strategy",
    featuredCaseStudySlug: "northstar-fintech-rebrand",
    image: "/images/heroes/digital-strategy.svg",
    imageAlt: "3D-shaded navy and crimson tactical super-soldier armor with circular energy shield",
  },
  {
    id: "experience-intelligence",
    slug: "experience-intelligence",
    codeName: "UNIT-04 // TACTICAL-UX",
    heroInspiration: "Black Widow-Inspired",
    divisionName: "Experience Intelligence",
    tagline: "Human-centered UX, WCAG accessibility, and trust-first architecture.",
    shortDescription:
      "Uncover friction through UX research, WCAG accessibility audits, and security-conscious design.",
    longDescription:
      "Every confusing form, hidden focus ring, or ambiguous error state erodes user trust. Experience Intelligence combines rigorous usability analysis, inclusive accessibility engineering, and privacy-respecting interaction design so every visitor can succeed effortlessly.",
    missionBrief:
      "Identify and eliminate usability friction, accessibility barriers, and trust leaks across every critical user journey.",
    services: [
      {
        title: "WCAG 2.2 Accessibility Engineering",
        description:
          "Comprehensive audits and remediation for keyboard navigation, screen readers, contrast ratios, and reduced motion.",
        deliverables: ["WCAG AA compliance audit", "ARIA & semantic HTML fixes", "Keyboard & focus testing"],
      },
      {
        title: "UX Heuristic & Funnel Audits",
        description:
          "Pinpoint exactly where users hesitate, abandon forms, or misread navigation across desktop and mobile.",
        deliverables: ["Heuristic evaluation", "Friction & drop-off map", "Prioritized UX fixes"],
      },
      {
        title: "Trust & Security-Conscious Flows",
        description:
          "Design transparent consent, validation, and error-recovery states that make users feel safe and in control.",
        deliverables: ["Form UX & validation specs", "Error-state copywriting", "Privacy-first patterns"],
      },
    ],
    outcomes: [
      "Inclusive experiences usable by keyboard, screen reader, and assistive tech",
      "Higher form completion rates through clear inline validation",
      "Reduced legal and compliance risk around digital accessibility",
      "Stronger brand credibility through calm, predictable UI behavior",
    ],
    techStack: ["WCAG 2.2 AA", "Semantic HTML", "ARIA", "Screen Readers", "Heuristic Analysis"],
    metrics: [
      { label: "Contrast Standard", value: "4.5:1+" },
      { label: "Keyboard Coverage", value: "100%" },
      { label: "Reduced Motion", value: "Native" },
    ],
    theme: {
      label: "Stealth Crimson",
      primaryHex: "#F43F5E",
      accentHex: "#CBD5E1",
      pattern: "tactical-grid",
    },
    ctaLabel: "Explore Experience Intelligence",
    featuredCaseStudySlug: "aegis-health-portal",
    image: "/images/heroes/experience-intelligence.jpg",
    imageAlt: "3D-rendered matte-black and crimson stealth espionage armor with glowing wrist gauntlets",
  },
  {
    id: "interface-design",
    slug: "interface-design",
    codeName: "UNIT-05 // KINETIC-UI",
    heroInspiration: "Spider-Man-Inspired",
    divisionName: "Interface Design",
    tagline: "Expressive UI systems, fluid motion, and mobile-first craft.",
    shortDescription:
      "Craft responsive interfaces, scalable design systems, and purposeful motion that feel alive.",
    longDescription:
      "Your interface is your product’s handshake. Our Interface Design division builds cohesive, token-driven design systems and responsive layouts with crisp typography, tactile micro-interactions, and purposeful motion that guide attention without getting in the way.",
    missionBrief:
      "Deliver a distinctive, mobile-first visual system and interactive component library that scales across every screen size.",
    services: [
      {
        title: "Token-Driven Design Systems",
        description:
          "Semantic color, typography, spacing, and elevation tokens that power multi-theme, consistent interfaces.",
        deliverables: ["CSS variable token architecture", "Reusable UI component kit", "Usage guidelines"],
      },
      {
        title: "Responsive UI & Visual Direction",
        description:
          "Editorial, high-contrast layouts crafted mobile-first for phones, tablets, laptops, and widescreen displays.",
        deliverables: ["Mobile-first page templates", "Custom SVG iconography", "Dark/themed UI craft"],
      },
      {
        title: "Purposeful Motion & Micro-Interactions",
        description:
          "Smooth Framer Motion transitions, scroll reveals, and interactive feedback that respect reduced-motion preferences.",
        deliverables: ["Page & state transitions", "Interactive card states", "Motion spec & timing"],
      },
    ],
    outcomes: [
      "A memorable, custom visual identity that never looks like a generic template",
      "Consistent visual polish across mobile, tablet, and desktop breakpoints",
      "Faster frontend development with ready-to-compose UI primitives",
      "Delightful micro-interactions that reinforce spatial orientation",
    ],
    techStack: ["Tailwind CSS", "CSS Tokens", "Framer Motion", "SVG Craft", "Responsive Grids"],
    metrics: [
      { label: "Breakpoints", value: "5 Tiers" },
      { label: "Transition Budget", value: "< 600ms" },
      { label: "Design Tokens", value: "25+" },
    ],
    theme: {
      label: "Kinetic Web",
      primaryHex: "#EF4444",
      accentHex: "#38BDF8",
      pattern: "web-mesh",
    },
    ctaLabel: "Explore Interface Design",
    featuredCaseStudySlug: "pulse-studio-design-system",
    image: "/images/heroes/interface-design.svg",
    imageAlt: "3D-shaded crimson and electric-blue nano-web cybernetic armor with glowing eye lenses",
  },
  {
    id: "growth-intelligence",
    slug: "growth-intelligence",
    codeName: "UNIT-06 // PRECISION-TARGET",
    heroInspiration: "Hawkeye-Inspired",
    divisionName: "Growth Intelligence",
    tagline: "Technical SEO, analytics clarity, and conversion optimization.",
    shortDescription:
      "Turn traffic into pipeline with technical SEO, structured data, and conversion-focused UX.",
    longDescription:
      "Launching a beautiful website is only half the mission—it has to be found and it has to convert. Growth Intelligence pairs technical SEO architecture, schema markup, and conversion rate optimization to turn qualified visitors into measurable inquiries.",
    missionBrief:
      "Lock onto high-intent search visibility and engineer clear conversion paths that turn visitors into qualified leads.",
    services: [
      {
        title: "Technical SEO Architecture",
        description:
          "Clean URL structures, canonicals, XML sitemaps, Open Graph metadata, and JSON-LD structured data.",
        deliverables: ["Metadata & OG framework", "JSON-LD schema markup", "Sitemap & robots.txt"],
      },
      {
        title: "Conversion Rate Optimization (CRO)",
        description:
          "Sharpen CTAs, social proof placement, and landing-page hierarchy to increase qualified inquiries.",
        deliverables: ["Landing page hierarchy", "CTA & funnel optimization", "Form friction reduction"],
      },
      {
        title: "Measurement & Attribution Readiness",
        description:
          "Privacy-friendly event tracking plans and clean analytics hooks so you know which channels actually convert.",
        deliverables: ["KPI & event taxonomy", "Conversion goal setup", "Reporting blueprint"],
      },
    ],
    outcomes: [
      "Stronger organic search indexing and rich social link previews",
      "Higher visitor-to-inquiry conversion rates on core landing pages",
      "Clear visibility into user journeys and high-performing pages",
      "Zero wasted ad spend on confusing or slow destination pages",
    ],
    techStack: ["Technical SEO", "JSON-LD", "Open Graph", "CRO", "Analytics Events", "A/B Frameworks"],
    metrics: [
      { label: "SEO Readiness", value: "100%" },
      { label: "Metadata Coverage", value: "All Routes" },
      { label: "Conversion Focus", value: "High" },
    ],
    theme: {
      label: "Apex Target",
      primaryHex: "#A855F7",
      accentHex: "#C084FC",
      pattern: "crosshair",
    },
    ctaLabel: "Explore Growth Intelligence",
    featuredCaseStudySlug: "strata-b2b-pipeline-engine",
    image: "/images/heroes/growth-intelligence.jpg",
    imageAlt: "3D-rendered deep-purple and obsidian tactical marksman armor with glowing energy bow",
  },
];

export function getDivisionBySlug(slug: string): Division | undefined {
  return divisions.find((division) => division.slug === slug);
}

export function isDivisionId(value: string): value is DivisionId {
  return divisions.some((division) => division.id === value);
}
