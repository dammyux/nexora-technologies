import type { ServiceItem } from "@/types";

export const servicesList: ServiceItem[] = [
  {
    id: "web-apps",
    title: "Custom Websites & Web Applications",
    divisionId: "product-engineering",
    divisionName: "Product Engineering",
    summary:
      "Full-stack Next.js and TypeScript applications engineered for long-term maintainability, clean APIs, and effortless scaling.",
    capabilities: [
      "Next.js App Router & React Server Components",
      "TypeScript architecture & modular UI systems",
      "Third-party API, CRM, and payment integrations",
      "Automated CI/CD and Netlify edge deployments",
    ],
    idealFor: "Startups launching v1 products and companies replacing brittle legacy sites.",
  },
  {
    id: "speed-cwv",
    title: "Performance & Core Web Vitals",
    divisionId: "performance-engineering",
    divisionName: "Performance Engineering",
    summary:
      "Deep performance diagnostics and engineering upgrades that slash load times and lock Core Web Vitals into the green.",
    capabilities: [
      "LCP, INP, and CLS profiling & remediation",
      "JavaScript bundle reduction & code splitting",
      "Responsive image & font loading pipelines",
      "Edge caching and static/ISR rendering strategies",
    ],
    idealFor: "E-commerce stores and high-traffic platforms losing conversions to slow pages.",
  },
  {
    id: "strategy-roadmaps",
    title: "Digital Strategy & Product Roadmaps",
    divisionId: "digital-strategy",
    divisionName: "Digital Strategy",
    summary:
      "Structured discovery sprints that align brand positioning, information architecture, and technical scope before a line of code is written.",
    capabilities: [
      "MVP scoping & phased delivery roadmaps",
      "Brand messaging & value proposition clarity",
      "Sitemap & user-journey architecture",
      "Technical stack & vendor evaluation",
    ],
    idealFor: "Founders and marketing leaders planning a major relaunch or new digital product.",
  },
  {
    id: "ux-a11y",
    title: "UX Research & Accessibility Audits",
    divisionId: "experience-intelligence",
    divisionName: "Experience Intelligence",
    summary:
      "Inclusive, trust-building user experiences validated against WCAG 2.2 AA standards, keyboard flows, and real-world usability.",
    capabilities: [
      "WCAG 2.2 AA accessibility audits & fixes",
      "Keyboard navigation & screen-reader verification",
      "Form UX, validation, and error-recovery design",
      "Heuristic usability & funnel friction reviews",
    ],
    idealFor: "Organizations committed to inclusive design, compliance, and higher form completion.",
  },
  {
    id: "ui-design-systems",
    title: "Interface Design & Design Systems",
    divisionId: "interface-design",
    divisionName: "Interface Design",
    summary:
      "Distinctive, mobile-first visual systems and interactive component libraries powered by semantic design tokens and purposeful motion.",
    capabilities: [
      "Multi-theme CSS token & Tailwind architectures",
      "Mobile-first responsive layouts (320px to 4K)",
      "Custom SVG iconography & visual direction",
      "Accessible Framer Motion micro-interactions",
    ],
    idealFor: "Brands ready to stand out from generic templates with a cohesive visual identity.",
  },
  {
    id: "seo-cro",
    title: "Technical SEO & Conversion Optimization",
    divisionId: "growth-intelligence",
    divisionName: "Growth Intelligence",
    summary:
      "Search-ready site architecture, structured metadata, and conversion-focused page hierarchies built to turn traffic into pipeline.",
    capabilities: [
      "Semantic HTML, metadata & Open Graph systems",
      "Dynamic sitemaps, robots.txt & JSON-LD schema",
      "Landing page conversion & CTA optimization",
      "Privacy-first event tracking architecture",
    ],
    idealFor: "B2B and D2C teams focused on organic visibility and measurable lead generation.",
  },
];
