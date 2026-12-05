import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  interactive?: boolean;
}

export function Card({
  elevated = false,
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6 transition-all duration-300",
        elevated ? "bg-[var(--color-surface-elevated)]" : "bg-[var(--color-surface)]",
        interactive &&
          "hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:shadow-[0_12px_32px_var(--glow-primary)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
