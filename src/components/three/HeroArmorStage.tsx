"use client";

import React, { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { Division } from "@/types";
import { HeroArmorModel } from "@/components/three/HeroArmorModel";

export type CameraPreset = "auto" | "front" | "upper" | "side" | "lower";

const CAMERA_POSITIONS: Record<Exclude<CameraPreset, "auto">, [number, number, number]> = {
  front: [0, 0.35, 4.4],
  upper: [0.4, 3.1, 3.2],
  side: [4.2, 0.4, 0.8],
  lower: [0.2, -1.35, 3.8],
};

function CameraRig({ preset }: { preset: CameraPreset }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0.35, 4.4));
  const clockRef = useRef(0);

  useFrame((_, delta) => {
    if (preset === "auto") {
      clockRef.current += delta * 0.55;
      const t = clockRef.current;
      // Smoothly sweeps through front -> side -> upper -> lower -> front
      targetPos.current.set(
        Math.sin(t) * 4.1,
        0.4 + Math.sin(t * 0.7) * 1.45,
        Math.cos(t) * 4.1
      );
      camera.position.lerp(targetPos.current, 0.04);
      camera.lookAt(0, 0.1, 0);
      return;
    }

    const [x, y, z] = CAMERA_POSITIONS[preset];
    targetPos.current.set(x, y, z);
    camera.position.lerp(targetPos.current, 0.08);
    camera.lookAt(0, 0.1, 0);
  });

  return null;
}

interface HeroArmorStageProps {
  division: Division;
  preset: CameraPreset;
}

export function HeroArmorStage({ division, preset }: HeroArmorStageProps) {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0.35, 4.4], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
        <pointLight
          position={[-3, 2, 3]}
          intensity={3.5}
          color={division.theme.primaryHex}
        />
        <pointLight
          position={[3, -1, -2]}
          intensity={2.8}
          color={division.theme.accentHex}
        />

        <CameraRig preset={preset} />

        <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.18}>
          <HeroArmorModel
            divisionId={division.id}
            primaryColor={division.theme.primaryHex}
            accentColor={division.theme.accentHex}
            autoRotate={preset === "auto"}
          />
        </Float>

        <Sparkles
          count={45}
          scale={5.2}
          size={2.2}
          speed={0.4}
          color={division.theme.accentHex}
        />

        <ContactShadows
          position={[0, -1.75, 0]}
          opacity={0.55}
          scale={6}
          blur={2.2}
          far={4}
          color={division.theme.primaryHex}
        />

        <OrbitControls
          enablePan={false}
          minDistance={2.6}
          maxDistance={6.5}
          enableDamping
          dampingFactor={0.07}
        />
      </Canvas>
    </div>
  );
}
