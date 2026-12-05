"use client";

import dynamic from "next/dynamic";

const ThemedWebGLBackdrop = dynamic(
  () => import("@/components/three/ThemedWebGLBackdrop").then((mod) => mod.ThemedWebGLBackdrop),
  { ssr: false }
);

export function ThemedWebGLBackdropLoader() {
  return <ThemedWebGLBackdrop />;
}
