import type { NavLink } from "@/types";

export const siteConfig = {
  name: "NEXORA Technologies",
  shortName: "NEXORA",
  tagline: "Engineering ambitious digital experiences.",
  headline: "Build digital products that move your business forward.",
  subheadline:
    "NEXORA Technologies designs and develops high-performing websites, web applications, and digital experiences for ambitious brands.",
  description:
    "NEXORA Technologies is a digital product, engineering, and design agency helping startups, e-commerce brands, and growing businesses build fast, accessible, conversion-focused web experiences.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://nexora-technologies.netlify.app",
  email: "missions@nexora-tech.example",
  location: "Remote-First • North America & Europe",
  disclaimer:
    "Unofficial, non-commercial fan-inspired concept project. NEXORA Technologies is a fictional company created as an interactive UI/UX and frontend engineering showcase. Not affiliated with, endorsed by, or sponsored by Marvel Entertainment, The Walt Disney Company, or any rights holder. All UI emblems, layouts, and visual assets are original.",
};

export const primaryNavLinks: NavLink[] = [
  { label: "Armory", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export const footerLinks = {
  company: [
    { label: "About NEXORA", href: "/about" },
    { label: "Our Process", href: "/process" },
    { label: "Selected Work", href: "/work" },
    { label: "Services Overview", href: "/services" },
    { label: "FAQ", href: "/faq" },
    { label: "Start a Project", href: "/contact" },
  ],
  divisions: [
    { label: "Product Engineering", href: "/divisions/product-engineering" },
    { label: "Performance Engineering", href: "/divisions/performance-engineering" },
    { label: "Digital Strategy", href: "/divisions/digital-strategy" },
    { label: "Experience Intelligence", href: "/divisions/experience-intelligence" },
    { label: "Interface Design", href: "/divisions/interface-design" },
    { label: "Growth Intelligence", href: "/divisions/growth-intelligence" },
  ],
};
