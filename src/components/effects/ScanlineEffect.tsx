import React from "react";
import { cn } from "@/lib/utils";

export function ScanlineEffect({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("bg-scanlines pointer-events-none absolute inset-0 opacity-50", className)}
    />
  );
}
