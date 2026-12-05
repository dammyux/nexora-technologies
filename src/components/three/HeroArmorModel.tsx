"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { DivisionId } from "@/types";

interface HeroArmorModelProps {
  divisionId: DivisionId;
  primaryColor: string;
  accentColor: string;
  autoRotate?: boolean;
}

const SUIT_PALETTES: Record<
  DivisionId,
  { primary: string; secondary: string; glow: string; scale: [number, number, number] }
> = {
  "product-engineering": {
    primary: "#b91c1c",
    secondary: "#eab308",
    glow: "#38bdf8",
    scale: [1, 1, 1],
  },
  "performance-engineering": {
    primary: "#15803d",
    secondary: "#1e293b",
    glow: "#a3e635",
    scale: [1.22, 1.08, 1.18],
  },
  "digital-strategy": {
    primary: "#1d4ed8",
    secondary: "#dc2626",
    glow: "#93c5fd",
    scale: [1.04, 1.02, 1.02],
  },
  "experience-intelligence": {
    primary: "#18181b",
    secondary: "#e11d48",
    glow: "#fb7185",
    scale: [0.92, 1, 0.92],
  },
  "interface-design": {
    primary: "#dc2626",
    secondary: "#2563eb",
    glow: "#38bdf8",
    scale: [0.96, 1, 0.96],
  },
  "growth-intelligence": {
    primary: "#6b21a8",
    secondary: "#1e1b4b",
    glow: "#d8b4fe",
    scale: [0.98, 1.02, 0.96],
  },
};

export function HeroArmorModel({
  divisionId,
  primaryColor,
  accentColor,
  autoRotate = true,
}: HeroArmorModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const palette = SUIT_PALETTES[divisionId];

  const primaryMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: palette.primary,
        metalness: divisionId === "performance-engineering" ? 0.35 : 0.82,
        roughness: divisionId === "experience-intelligence" ? 0.45 : 0.22,
      }),
    [palette.primary, divisionId]
  );

  const secondaryMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: palette.secondary,
        metalness: 0.78,
        roughness: 0.25,
      }),
    [palette.secondary]
  );

  const darkFrameMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0f172a",
        metalness: 0.85,
        roughness: 0.35,
      }),
    []
  );

  const glowMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: palette.glow,
        emissive: palette.glow,
        emissiveIntensity: 2.4,
        roughness: 0.1,
      }),
    [palette.glow]
  );

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.45;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.8;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.15, 0]} scale={palette.scale}>
      {/* Armored Pedestal */}
      <mesh position={[0, -1.65, 0]} material={darkFrameMat}>
        <cylinderGeometry args={[1.15, 1.32, 0.18, 32]} />
      </mesh>
      <mesh position={[0, -1.55, 0]} rotation={[Math.PI / 2, 0, 0]} material={glowMat}>
        <torusGeometry args={[1.08, 0.025, 16, 48]} />
      </mesh>

      {/* Helmet / Head */}
      <group position={[0, 1.28, 0]}>
        <mesh material={primaryMat}>
          <boxGeometry args={[0.42, 0.48, 0.44]} />
        </mesh>
        {/* Faceplate */}
        <mesh position={[0, -0.02, 0.19]} material={secondaryMat}>
          <boxGeometry args={[0.32, 0.36, 0.1]} />
        </mesh>
        {/* Glowing Eyes / Visor */}
        <mesh position={[-0.08, 0.04, 0.245]} material={glowMat}>
          <boxGeometry args={[0.1, 0.035, 0.02]} />
        </mesh>
        <mesh position={[0.08, 0.04, 0.245]} material={glowMat}>
          <boxGeometry args={[0.1, 0.035, 0.02]} />
        </mesh>
      </group>

      {/* Neck */}
      <mesh position={[0, 0.98, 0]} material={darkFrameMat}>
        <cylinderGeometry args={[0.13, 0.16, 0.18, 16]} />
      </mesh>

      {/* Torso / Chestplate */}
      <group position={[0, 0.46, 0]}>
        <mesh material={primaryMat}>
          <boxGeometry args={[0.88, 0.82, 0.48]} />
        </mesh>
        {/* Collar / Chest Trim */}
        <mesh position={[0, 0.28, 0.22]} material={secondaryMat}>
          <boxGeometry args={[0.72, 0.16, 0.1]} />
        </mesh>
        {/* Chest Reactor / Core */}
        <mesh position={[0, 0.06, 0.26]} rotation={[Math.PI / 2, 0, 0]} material={glowMat}>
          <cylinderGeometry args={[0.14, 0.14, 0.05, 24]} />
        </mesh>
        {/* Abdomen / Waist */}
        <mesh position={[0, -0.46, 0]} material={darkFrameMat}>
          <boxGeometry args={[0.66, 0.26, 0.4]} />
        </mesh>
        <mesh position={[0, -0.58, 0]} material={secondaryMat}>
          <boxGeometry args={[0.72, 0.14, 0.44]} />
        </mesh>
      </group>

      {/* Left & Right Shoulder Pauldrons + Arms + Gauntlets */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.64, 0.68, 0]}>
          {/* Pauldron */}
          <mesh rotation={[0, 0, side * -0.22]} material={secondaryMat}>
            <boxGeometry args={[0.36, 0.34, 0.44]} />
          </mesh>
          {/* Upper Arm */}
          <mesh position={[side * 0.05, -0.34, 0]} material={darkFrameMat}>
            <cylinderGeometry args={[0.13, 0.11, 0.46, 16]} />
          </mesh>
          {/* Forearm Gauntlet */}
          <mesh position={[side * 0.07, -0.78, 0.06]} rotation={[-0.18, 0, 0]} material={primaryMat}>
            <boxGeometry args={[0.24, 0.48, 0.26]} />
          </mesh>
          {/* Gauntlet Emitter */}
          <mesh position={[side * 0.07, -0.78, 0.2]} material={glowMat}>
            <boxGeometry args={[0.08, 0.2, 0.03]} />
          </mesh>
        </group>
      ))}

      {/* Left & Right Legs + Boots */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.24, -0.45, 0]}>
          {/* Thigh */}
          <mesh position={[0, -0.18, 0]} material={primaryMat}>
            <boxGeometry args={[0.28, 0.56, 0.32]} />
          </mesh>
          {/* Knee */}
          <mesh position={[0, -0.5, 0.04]} material={secondaryMat}>
            <boxGeometry args={[0.26, 0.16, 0.32]} />
          </mesh>
          {/* Shin */}
          <mesh position={[0, -0.84, 0]} material={primaryMat}>
            <boxGeometry args={[0.25, 0.54, 0.3]} />
          </mesh>
          {/* Boot */}
          <mesh position={[0, -1.12, 0.06]} material={secondaryMat}>
            <boxGeometry args={[0.28, 0.16, 0.44]} />
          </mesh>
        </group>
      ))}

      {/* Division-Specific 3D Gear */}
      {divisionId === "digital-strategy" ? (
        // 3D Vibranium-Style Shield mounted on left arm
        <group position={[-0.86, 0.02, 0.15]} rotation={[0, -0.55, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={secondaryMat}>
            <cylinderGeometry args={[0.66, 0.66, 0.06, 40]} />
          </mesh>
          <mesh position={[0.035, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={primaryMat}>
            <cylinderGeometry args={[0.42, 0.42, 0.02, 32]} />
          </mesh>
          <mesh position={[0.045, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={glowMat}>
            <torusGeometry args={[0.66, 0.02, 12, 48]} />
          </mesh>
        </group>
      ) : null}

      {divisionId === "growth-intelligence" ? (
        // 3D Compound Energy Bow held in left hand
        <group position={[-0.82, 0.05, 0.2]} rotation={[0, 0.2, 0.15]}>
          <mesh material={secondaryMat}>
            <torusGeometry args={[0.72, 0.035, 12, 36, Math.PI * 1.15]} />
          </mesh>
          <mesh position={[-0.1, 0, 0]} material={glowMat}>
            <cylinderGeometry args={[0.01, 0.01, 1.36, 8]} />
          </mesh>
        </group>
      ) : null}

      {/* Orbiting Holographic Telemetry Ring */}
      <mesh ref={ringRef} position={[0, 0.35, -0.25]}>
        <torusGeometry args={[1.42, 0.014, 12, 64]} />
        <meshStandardMaterial
          color={primaryColor}
          emissive={accentColor}
          emissiveIntensity={1.6}
          transparent
          opacity={0.75}
        />
      </mesh>
    </group>
  );
}
