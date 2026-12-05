import type { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Mission Brief & Discovery",
    duration: "Week 1",
    summary:
      "We audit your current digital footprint, clarify business goals, map target users, and lock down the exact scope needed for a high-impact launch.",
    activities: [
      "Stakeholder alignment & goal workshop",
      "Technical, UX, and SEO baseline audit",
      "Competitive positioning review",
      "MVP vs. Phase 2 scope definition",
    ],
    deliverable: "Mission Brief, PRD & Architecture Plan",
  },
  {
    number: "02",
    title: "Architecture & Design System",
    duration: "Weeks 2–3",
    summary:
      "We establish the information architecture, semantic design tokens, typography, and responsive component primitives before building full pages.",
    activities: [
      "Sitemap & critical user-flow mapping",
      "Tokenized color, type & spacing system",
      "Mobile-first wireframe & UI prototypes",
      "Accessibility & contrast verification",
    ],
    deliverable: "Interactive Design System & Page Specs",
  },
  {
    number: "03",
    title: "Modular Engineering & Motion",
    duration: "Weeks 3–5",
    summary:
      "Our engineers build clean, type-safe Next.js components with responsive grids, accessible interactions, and smooth reduced-motion-aware animations.",
    activities: [
      "TypeScript & Next.js App Router build",
      "Responsive layout implementation",
      "Form validation & API integration",
      "Framer Motion transitions & reveals",
    ],
    deliverable: "Staging Preview & Component Library",
  },
  {
    number: "04",
    title: "Performance, A11y & QA Hardening",
    duration: "Week 6",
    summary:
      "Every route is stress-tested across devices, screen readers, keyboard navigation, and Core Web Vitals benchmarks before a single DNS record changes.",
    activities: [
      "Lighthouse & Core Web Vitals tuning",
      "Keyboard-only & screen-reader QA",
      "Cross-browser & mobile device testing",
      "SEO metadata, sitemap & schema check",
    ],
    deliverable: "QA Sign-Off & Launch Readiness Report",
  },
  {
    number: "05",
    title: "Launch & Growth Intelligence",
    duration: "Ongoing",
    summary:
      "We deploy cleanly to edge hosting, verify production telemetry, and equip your team with documentation and growth experiments for continuous improvement.",
    activities: [
      "Zero-downtime production deployment",
      "Post-launch CWV & form verification",
      "Conversion & analytics review",
      "Roadmap handoff or iterative retainer",
    ],
    deliverable: "Production Site & Growth Playbook",
  },
];
