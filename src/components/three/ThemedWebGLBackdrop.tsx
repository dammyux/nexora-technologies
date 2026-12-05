"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { useNexoraTheme } from "@/components/theme/ThemeProvider";

const THEME_COLORS: Record<string, { primary: string; accent: string }> = {
  "mission-control": { primary: "#22d3ee", accent: "#818cf8" },
  "product-engineering": { primary: "#e63946", accent: "#f4b942" },
  "performance-engineering": { primary: "#22c55e", accent: "#a3e635" },
  "digital-strategy": { primary: "#3b82f6", accent: "#ef4444" },
  "experience-intelligence": { primary: "#f43f5e", accent: "#cbd5e1" },
  "interface-design": { primary: "#ef4444", accent: "#38bdf8" },
  "growth-intelligence": { primary: "#a855f7", accent: "#d8b4fe" },
};

function AmbientRings({ primary, accent }: { primary: string; accent: string }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (outerRef.current) {
      outerRef.current.rotation.z += delta * 0.08;
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        state.pointer.y * 0.22 + 0.4,
        0.04
      );
      outerRef.current.rotation.y = THREE.MathUtils.lerp(
        outerRef.current.rotation.y,
        state.pointer.x * 0.22,
        0.04
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.z -= delta * 0.12;
    }
  });

  return (
    <group position={[0, 0, -3]}>
      <mesh ref={outerRef}>
        <torusGeometry args={[4.2, 0.015, 12, 80]} />
        <meshBasicMaterial color={primary} transparent opacity={0.22} />
      </mesh>
      <mesh ref={innerRef} rotation={[0.6, 0.3, 0]}>
        <torusGeometry args={[2.8, 0.012, 12, 64]} />
        <meshBasicMaterial color={accent} transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

export function ThemedWebGLBackdrop() {
  const { theme } = useNexoraTheme();
  const prefersReducedMotion = useReducedMotion();
  const colors = THEME_COLORS[theme] ?? THEME_COLORS["mission-control"];

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-65"
    >
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
        <AmbientRings primary={colors.primary} accent={colors.accent} />
        <Sparkles count={40} scale={10} size={1.6} speed={0.25} color={colors.primary} />
      </Canvas>
    </div>
  );
}
