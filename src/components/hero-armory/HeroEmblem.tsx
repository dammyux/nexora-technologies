import React from "react";
import type { ThemeId } from "@/types";
import { cn } from "@/lib/utils";

interface HeroEmblemProps {
  divisionId: ThemeId;
  className?: string;
  size?: number;
}

export function HeroEmblem({ divisionId, className, size = 44 }: HeroEmblemProps) {
  const sharedProps = {
    width: size,
    height: size,
    viewBox: "0 0 48 48",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true as const,
    className: cn("shrink-0", className),
  };

  switch (divisionId) {
    case "product-engineering":
      // Original hexagonal reactor core
      return (
        <svg {...sharedProps}>
          <polygon
            points="24,4 41,14 41,34 24,44 7,34 7,14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.75" strokeDasharray="4 3" />
          <polygon
            points="24,15 32,20 32,28 24,33 16,28 16,20"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="24" cy="24" r="3.2" fill="currentColor" />
        </svg>
      );

    case "performance-engineering":
      // Original kinetic impact chevrons
      return (
        <svg {...sharedProps}>
          <rect
            x="6"
            y="6"
            width="36"
            height="36"
            rx="8"
            stroke="currentColor"
            strokeWidth="2"
            strokeOpacity="0.45"
          />
          <path
            d="M14 31L24 19L34 31"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 23L24 11L34 23"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M16 36H32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case "digital-strategy":
      // Original concentric shield-compass
      return (
        <svg {...sharedProps}>
          <circle cx="24" cy="24" r="19" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="24" r="13" stroke="currentColor" strokeWidth="1.75" strokeOpacity="0.7" />
          <circle cx="24" cy="24" r="7" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M24 17L26.2 21.8L31.4 22.4L27.5 26L28.6 31.2L24 28.6L19.4 31.2L20.5 26L16.6 22.4L21.8 21.8L24 17Z"
            fill="currentColor"
          />
        </svg>
      );

    case "experience-intelligence":
      // Original tactical twin-prism reticle
      return (
        <svg {...sharedProps}>
          <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.75" strokeOpacity="0.5" />
          <polygon
            points="15,11 33,11 24,23"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points="15,37 33,37 24,25"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24" r="2.5" fill="currentColor" />
        </svg>
      );

    case "interface-design":
      // Original geometric node-web lattice
      return (
        <svg {...sharedProps}>
          <polygon
            points="24,5 40,14 40,34 24,43 8,34 8,14"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeOpacity="0.55"
          />
          <path
            d="M24 5V43M8 14L40 34M40 14L8 34"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeOpacity="0.65"
          />
          <polygon
            points="24,13 33,18.5 33,29.5 24,35 15,29.5 15,18.5"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="24" cy="24" r="3" fill="currentColor" />
        </svg>
      );

    case "growth-intelligence":
      // Original precision targeting crosshair
      return (
        <svg {...sharedProps}>
          <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1.75" strokeDasharray="3 2" />
          <path
            d="M24 3V12M24 36V45M3 24H12M36 24H45"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="2.75" fill="currentColor" />
        </svg>
      );

    default:
      // NEXORA Mission Control crest
      return (
        <svg {...sharedProps}>
          <polygon
            points="24,4 42,14 42,34 24,44 6,34 6,14"
            stroke="currentColor"
            strokeWidth="2"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <path
            d="M16 32V16L32 32V16"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
