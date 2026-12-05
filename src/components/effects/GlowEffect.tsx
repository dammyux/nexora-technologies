import React from "react";
import { cn } from "@/lib/utils";

interface GlowEffectProps {
  className?: string;
}

export function GlowEffect({ className }: GlowEffectProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <div
        className="absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full opacity-30 blur-3xl transition-colors duration-500"
        style={{
          background:
            "radial-gradient(circle, var(--color-primary) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-1/3 right-0 h-72 w-72 rounded-full opacity-20 blur-3xl transition-colors duration-500"
        style={{
          background:
            "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
