import type { Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "vanguard-quote",
    quote:
      "NEXORA turned a fragmented legacy dashboard into a cohesive Next.js platform in six weeks. Our engineering team finally has a codebase we enjoy shipping in.",
    author: "Elena Vance",
    role: "VP of Product (Concept Case Study)",
    company: "Vanguard Cloud",
    divisionId: "product-engineering",
  },
  {
    id: "kinetix-quote",
    quote:
      "Cutting our mobile LCP from 4.1 seconds to 1.1 seconds immediately lifted checkout completion. Their performance discipline is unmatched.",
    author: "Marcus Thorne",
    role: "Head of E-Commerce (Concept Case Study)",
    company: "Kinetix Gear",
    divisionId: "performance-engineering",
  },
  {
    id: "aegis-quote",
    quote:
      "They didn't just check an accessibility box—they redesigned our entire intake flow so every patient can complete it smoothly on a phone or screen reader.",
    author: "Dr. Priya Nair",
    role: "Director of Digital Experience (Concept Case Study)",
    company: "Aegis Health",
    divisionId: "experience-intelligence",
  },
];
