import type { CaseStudy } from "@/types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "vanguard-cloud-console",
    title: "Vanguard Cloud — Unified Developer Console",
    client: "Vanguard Cloud Systems",
    industry: "B2B Cloud Infrastructure",
    divisionId: "product-engineering",
    divisionName: "Product Engineering",
    year: "2026",
    timeline: "8 Weeks",
    summary:
      "Re-architected a fragmented multi-repo customer portal into a unified Next.js App Router application with real-time deployment telemetry.",
    challenge:
      "Vanguard's customers had to jump between three legacy dashboards with inconsistent navigation, slow client-side data fetching, and brittle state management.",
    solution:
      "Our Product Engineering division designed a modular TypeScript architecture using React Server Components, unified API adapters, and a shared component primitive library.",
    results: [
      { metric: "62%", label: "Faster Feature Delivery", detail: "Measured across first 3 post-launch sprints" },
      { metric: "0.9s", label: "Median Route Transition", detail: "Down from 3.4s on the legacy SPA" },
      { metric: "100%", label: "TypeScript Coverage", detail: "End-to-end typed API contracts" },
    ],
    deliverables: [
      "Next.js App Router platform",
      "Typed REST & webhook integration layer",
      "Modular UI component library",
      "Automated CI/CD & preview environments",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod", "Netlify"],
    gallery: [
      {
        title: "Modular Telemetry Grid",
        caption: "Real-time cluster status cards with zero layout shift during streaming updates.",
        layout: "architecture",
      },
      {
        title: "Unified Command Palette",
        caption: "Keyboard-first navigation across projects, logs, and billing settings.",
        layout: "interface",
      },
    ],
  },
  {
    slug: "kinetix-commerce-acceleration",
    title: "Kinetix Gear — Storefront Speed Overhaul",
    client: "Kinetix Athletic Gear",
    industry: "Direct-to-Consumer E-Commerce",
    divisionId: "performance-engineering",
    divisionName: "Performance Engineering",
    year: "2026",
    timeline: "4 Weeks",
    summary:
      "Eliminated render-blocking scripts and heavy media bottlenecks to bring a high-traffic D2C storefront into the top tier of Core Web Vitals.",
    challenge:
      "Paid social traffic was bouncing on mobile due to a 4.1s Largest Contentful Paint, unoptimized hero imagery, and 18 competing third-party marketing tags.",
    solution:
      "Performance Engineering audited every byte on the critical path, moved third-party scripts off the main thread, implemented responsive AVIF/WebP pipelines, and tuned edge caching.",
    results: [
      { metric: "1.1s", label: "Mobile LCP", detail: "Reduced from 4.1s on 4G connections" },
      { metric: "+28%", label: "Checkout Completion", detail: "Driven by faster product-to-cart transitions" },
      { metric: "99", label: "Lighthouse Performance", detail: "Consistent score across key landing pages" },
    ],
    deliverables: [
      "Critical rendering path optimization",
      "Responsive image & font subsetting pipeline",
      "Third-party script governance plan",
      "Edge cache-control architecture",
    ],
    techStack: ["Next.js RSC", "Web Vitals", "Edge CDN", "AVIF/WebP", "Bundle Analyzer"],
    gallery: [
      {
        title: "Core Web Vitals Telemetry",
        caption: "LCP, INP, and CLS locked firmly in green thresholds across mobile viewports.",
        layout: "metrics",
      },
      {
        title: "Zero-Shift Product Grid",
        caption: "Aspect-ratio locked media containers preventing cumulative layout shift.",
        layout: "mobile",
      },
    ],
  },
  {
    slug: "northstar-fintech-rebrand",
    title: "Northstar — Series B Digital Strategy & Relaunch",
    client: "Northstar Treasury",
    industry: "B2B Fintech",
    divisionId: "digital-strategy",
    divisionName: "Digital Strategy",
    year: "2026",
    timeline: "5 Weeks",
    summary:
      "Clarified enterprise positioning, restructured product navigation, and delivered a decisive flagship web presence ahead of a Series B announcement.",
    challenge:
      "Northstar had expanded from a single tool into a multi-product treasury suite, but their website still read like an early-stage beta tool, confusing enterprise buyers.",
    solution:
      "Digital Strategy led executive positioning workshops, reorganized the sitemap around buyer roles, and authored clear, high-trust product narratives backed by a modular page system.",
    results: [
      { metric: "2.4x", label: "Qualified Demo Requests", detail: "Within 60 days of relaunch" },
      { metric: "42%", label: "Lower Bounce Rate", detail: "On primary solution landing pages" },
      { metric: "5 Wks", label: "Concept to Launch", detail: "Delivered on schedule for press day" },
    ],
    deliverables: [
      "Brand & product messaging architecture",
      "Role-based information architecture",
      "Flagship marketing website",
      "Executive launch playbook",
    ],
    techStack: ["PRD / IA", "Next.js", "TypeScript", "Tailwind CSS", "Structured SEO"],
    gallery: [
      {
        title: "Buyer-Role Navigation",
        caption: "Clear pathways for CFOs, controllers, and technical evaluators.",
        layout: "architecture",
      },
      {
        title: "High-Trust Landing Hierarchy",
        caption: "Concise value proposition paired with immediate security and compliance proof.",
        layout: "interface",
      },
    ],
  },
  {
    slug: "aegis-health-portal",
    title: "Aegis Health — Accessible Patient Intake",
    client: "Aegis Care Network",
    industry: "Digital Health",
    divisionId: "experience-intelligence",
    divisionName: "Experience Intelligence",
    year: "2026",
    timeline: "6 Weeks",
    summary:
      "Redesigned a multi-step patient onboarding flow to achieve full WCAG 2.2 AA compliance and dramatically reduce form abandonment.",
    challenge:
      "Patients using screen readers, keyboard navigation, or older mobile devices struggled with unlabeled inputs, low-contrast error states, and unexpected session timeouts.",
    solution:
      "Experience Intelligence conducted a full accessibility and heuristic audit, rebuilt form controls with clear inline validation, and implemented reduced-motion-safe transitions.",
    results: [
      { metric: "100%", label: "WCAG 2.2 AA Pass", detail: "Verified across automated & manual screen-reader tests" },
      { metric: "+39%", label: "Intake Completion", detail: "Fewer drop-offs at insurance & consent steps" },
      { metric: "0", label: "Critical A11y Defects", detail: "Zero keyboard traps or contrast failures" },
    ],
    deliverables: [
      "WCAG 2.2 AA audit & remediation",
      "Accessible multi-step form system",
      "Clear error-recovery microcopy",
      "Keyboard & screen-reader QA matrix",
    ],
    techStack: ["Semantic HTML", "ARIA", "React Hook Form", "Zod", "WCAG 2.2 AA"],
    gallery: [
      {
        title: "Accessible Form Architecture",
        caption: "Explicit labels, aria-describedby error linking, and high-contrast focus rings.",
        layout: "interface",
      },
      {
        title: "Mobile Touch-Target System",
        caption: "Minimum 44px interactive targets with generous spacing for error-free tapping.",
        layout: "mobile",
      },
    ],
  },
  {
    slug: "pulse-studio-design-system",
    title: "Pulse Studio — Multi-Brand Design System",
    client: "Pulse Media Labs",
    industry: "Creator & Media Software",
    divisionId: "interface-design",
    divisionName: "Interface Design",
    year: "2026",
    timeline: "6 Weeks",
    summary:
      "Built a token-driven, multi-theme UI system and interactive marketing site with fluid Framer Motion transitions.",
    challenge:
      "Pulse operated four creator tools that looked and behaved like completely different products, slowing down UI development and diluting brand recognition.",
    solution:
      "Interface Design created a unified CSS custom-property token architecture supporting instant theme switching, crisp geometric typography, and accessible motion primitives.",
    results: [
      { metric: "48", label: "Reusable UI Primitives", detail: "Shared across web app and marketing site" },
      { metric: "6", label: "Dynamic Theme Modes", detail: "Powered by a single semantic token sheet" },
      { metric: "50%", label: "Faster UI Prototyping", detail: "Eliminated one-off CSS overrides" },
    ],
    deliverables: [
      "Semantic CSS token architecture",
      "Responsive React & Tailwind component kit",
      "Framer Motion interaction guidelines",
      "Interactive flagship website",
    ],
    techStack: ["Tailwind CSS", "CSS Variables", "Framer Motion", "TypeScript", "SVG"],
    gallery: [
      {
        title: "Token-Driven Theme Matrix",
        caption: "Live switching between brand palettes without duplicating component styles.",
        layout: "architecture",
      },
      {
        title: "Kinetic Motion Language",
        caption: "Sub-500ms transitions with automatic prefers-reduced-motion fallbacks.",
        layout: "interface",
      },
    ],
  },
  {
    slug: "strata-b2b-pipeline-engine",
    title: "Strata Logistics — SEO & Conversion Engine",
    client: "Strata Freight Tech",
    industry: "Supply Chain SaaS",
    divisionId: "growth-intelligence",
    divisionName: "Growth Intelligence",
    year: "2026",
    timeline: "5 Weeks",
    summary:
      "Rebuilt search architecture, structured metadata, and high-intent landing pages to turn organic traffic into qualified sales pipeline.",
    challenge:
      "Strata's product pages lacked semantic structure, canonical discipline, and clear conversion paths, leaving high-intent buyers on dead-end pages.",
    solution:
      "Growth Intelligence engineered a clean URL hierarchy, dynamic Open Graph and JSON-LD schema, and conversion-focused landing templates with friction-free inquiry forms.",
    results: [
      { metric: "+115%", label: "Organic Impressions", detail: "In first 90 days post-indexing" },
      { metric: "3.8%", label: "Visitor-to-Lead Rate", detail: "Up from 1.4% baseline" },
      { metric: "100%", label: "SEO Audit Score", detail: "Technical metadata, sitemap & schema verified" },
    ],
    deliverables: [
      "Technical SEO & schema architecture",
      "High-converting solution landing pages",
      "Validated inquiry funnel",
      "Analytics event taxonomy",
    ],
    techStack: ["Next.js Metadata API", "JSON-LD", "Open Graph", "CRO", "Zod"],
    gallery: [
      {
        title: "Conversion Funnel Hierarchy",
        caption: "Clear primary and secondary CTAs aligned with buyer intent.",
        layout: "metrics",
      },
      {
        title: "Structured Search Previews",
        caption: "Rich Open Graph cards and semantic schema across every route.",
        layout: "interface",
      },
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getCaseStudiesByDivision(divisionId: string): CaseStudy[] {
  return caseStudies.filter((study) => study.divisionId === divisionId);
}
