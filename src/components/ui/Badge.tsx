import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "accent";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        variant === "default" &&
          "border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]",
        variant === "primary" &&
          "border-[var(--color-primary)]/40 bg-[var(--color-primary)]/15 text-[var(--color-text-primary)]",
        variant === "accent" &&
          "border-[var(--color-accent)]/40 bg-[var(--color-accent)]/15 text-[var(--color-text-primary)]",
        className
      )}
    >
      {children}
    </span>
  );
}
