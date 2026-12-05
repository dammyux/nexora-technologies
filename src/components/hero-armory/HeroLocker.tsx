"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Division } from "@/types";
import { useNexoraTheme } from "@/components/theme/ThemeProvider";
import { HeroEmblem } from "@/components/hero-armory/HeroEmblem";
import { cn } from "@/lib/utils";

interface HeroLockerProps {
  division: Division;
  index: number;
}

export function HeroLocker({ division, index }: HeroLockerProps) {
  const { theme, setTheme } = useNexoraTheme();
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const isActive = theme === division.id;

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 240, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 240, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [10, -10]);
  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);
  const glowX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const glowY = useTransform(smoothY, [0, 1], ["0%", "100%"]);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${glowX} ${glowY}, ${division.theme.primaryHex}38, transparent 70%)`;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, x)));
    mouseY.set(Math.max(0, Math.min(1, y)));
  }

  function handlePointerLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  return (
    <motion.div
      ref={cardRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.article
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className={cn(
          "group relative flex h-[320px] flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border bg-[var(--color-surface)] transition-colors duration-300 sm:h-[340px] lg:h-[290px] xl:h-[325px]",
          isActive
            ? "border-[var(--color-primary)] shadow-[0_0_36px_var(--glow-primary)]"
            : "border-[var(--color-border)] hover:border-[var(--color-primary)]"
        )}
      >
        {/* 3D Armor Visual Backdrop */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ transform: prefersReducedMotion ? undefined : "translateZ(12px)" }}
        >
          <Image
            src={division.image}
            alt={division.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={index < 3}
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-108"
          />
          {/* Cinematic vignette so HUD text remains high-contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/65"
          />
          {/* Subtle scanlines */}
          <div aria-hidden="true" className="bg-scanlines absolute inset-0 opacity-35" />
        </div>

        {/* Mouse-tracking 3D spotlight */}
        {!prefersReducedMotion ? (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: spotlight }}
          />
        ) : null}

        {/* Top Accent Laser Bar */}
        <div
          aria-hidden="true"
          className="relative z-10 h-1 w-full opacity-85"
          style={{
            background: `linear-gradient(90deg, transparent, ${division.theme.primaryHex}, ${division.theme.accentHex}, transparent)`,
          }}
        />

        {/* Top HUD Bar */}
        <div
          className="relative z-10 flex items-start justify-between gap-2 px-4 pt-3.5"
          style={{ transform: prefersReducedMotion ? undefined : "translateZ(30px)" }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-white/15 bg-black/65 backdrop-blur-md"
              style={{ color: division.theme.primaryHex }}
            >
              <HeroEmblem divisionId={division.id} size={24} />
            </div>
            <div>
              <span className="font-display block text-[10px] font-semibold tracking-[0.16em] text-white/75 uppercase">
                {division.codeName}
              </span>
              <span
                className="inline-block text-[11px] font-semibold"
                style={{ color: division.theme.accentHex }}
              >
                {division.heroInspiration}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setTheme(division.id);
            }}
            aria-pressed={isActive}
            aria-label={`Preview ${division.divisionName} theme`}
            className={cn(
              "inline-flex min-h-8 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md transition-colors",
              isActive
                ? "border-[var(--color-primary)] bg-[var(--color-primary)]/25 text-white"
                : "border-white/20 bg-black/55 text-white/85 hover:border-white/50 hover:text-white"
            )}
          >
            {isActive ? (
              <>
                <Check className="h-3 w-3" aria-hidden="true" />
                Active
              </>
            ) : (
              <>
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Preview
              </>
            )}
          </button>
        </div>

        {/* Bottom HUD Info + Full-Locker Clickable Link */}
        <div
          className="relative z-10 mt-auto space-y-2.5 p-4"
          style={{ transform: prefersReducedMotion ? undefined : "translateZ(38px)" }}
        >
          <div>
            <h2 className="font-display text-lg font-bold text-white sm:text-xl">
              {division.divisionName}
            </h2>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/80">
              {division.shortDescription}
            </p>
          </div>

          <Link
            href={`/divisions/${division.slug}`}
            onClick={() => setTheme(division.id)}
            className="inline-flex min-h-10 w-full items-center justify-between rounded-[var(--radius-md)] px-3.5 py-2 text-xs font-semibold text-white shadow-lg transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
            style={{ backgroundColor: division.theme.primaryHex }}
          >
            <span>Activate {division.divisionName}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </motion.article>
    </motion.div>
  );
}
