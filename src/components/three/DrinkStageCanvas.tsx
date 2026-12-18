"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { useDrinkTheme } from "@/context/DrinkThemeContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { BottleAssembly } from "./BottleAssembly";

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StudioLighting({
  accentHex,
  secondaryHex,
}: {
  accentHex: string;
  secondaryHex: string;
}) {
  const rimLeftRef = useRef<THREE.SpotLight>(null);
  const rimRightRef = useRef<THREE.SpotLight>(null);
  const targetA = useRef(new THREE.Color(accentHex));
  const targetB = useRef(new THREE.Color(secondaryHex));

  useEffect(() => {
    targetA.current.set(accentHex);
    targetB.current.set(secondaryHex);
  }, [accentHex, secondaryHex]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (rimLeftRef.current) {
      rimLeftRef.current.color.lerp(targetA.current, 1 - Math.exp(-6 * dt));
    }
    if (rimRightRef.current) {
      rimRightRef.current.color.lerp(targetB.current, 1 - Math.exp(-6 * dt));
    }
  });

  return (
    <>
      <ambientLight intensity={0.28} color="#d8e2ff" />
      {/* Cool overhead architectural key */}
      <directionalLight position={[2.5, 6, 4]} intensity={1.8} color="#f5f8ff" />
      {/* Neon reactive left rim */}
      <spotLight
        ref={rimLeftRef}
        position={[-5.2, 2.4, -1.8]}
        intensity={48}
        distance={16}
        angle={0.58}
        penumbra={0.8}
        color={accentHex}
      />
      {/* Neon reactive right rim */}
      <spotLight
        ref={rimRightRef}
        position={[5.2, -0.8, -1.5]}
        intensity={36}
        distance={16}
        angle={0.62}
        penumbra={0.85}
        color={secondaryHex}
      />
      {/* Fixed world-space Lightformer studio strips for crisp glass/metal reflections */}
      <Environment resolution={256}>
        <group rotation={[0, 0, 0]}>
          {/* Top cool linear tube */}
          <Lightformer
            form="rect"
            intensity={2.8}
            position={[0, 5.5, 1.5]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[6, 1.2, 1]}
            color="#e2e8f0"
          />
          {/* Left bright specular rib */}
          <Lightformer
            form="rect"
            intensity={4.2}
            position={[-4.5, 0.6, 2.2]}
            rotation={[0, Math.PI / 2.4, 0]}
            scale={[1.1, 6.5, 1]}
            color={accentHex}
          />
          {/* Right warm/secondary edge strip */}
          <Lightformer
            form="rect"
            intensity={3.4}
            position={[4.6, 0.2, 1.8]}
            rotation={[0, -Math.PI / 2.4, 0]}
            scale={[0.9, 5.5, 1]}
            color={secondaryHex}
          />
          {/* Subtle front fill */}
          <Lightformer
            form="ring"
            intensity={1.1}
            position={[0, 0.5, 5.5]}
            scale={[4, 4, 1]}
            color="#ffffff"
          />
        </group>
      </Environment>
    </>
  );
}

function VesselFallback({ accentHex }: { accentHex: string }) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center opacity-70"
      aria-hidden="true"
    >
      <div
        className="h-[360px] w-[140px] rounded-t-[44px] rounded-b-[18px] border border-white/20"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${accentHex}33, rgba(13,13,20,0.92) 72%)`,
          boxShadow: `0 0 80px -10px ${accentHex}55`,
        }}
      />
    </div>
  );
}

export function DrinkStageCanvas({
  dragEulerRef,
}: {
  dragEulerRef: React.MutableRefObject<{
    yaw: number;
    pitch: number;
    velYaw: number;
    velPitch: number;
    isDragging: boolean;
  }>;
}) {
  const { activeDrink, scrollRef, setSceneReady, resetTrigger } =
    useDrinkTheme();
  const reducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (resetTrigger > 0) {
      dragEulerRef.current.yaw = 0;
      dragEulerRef.current.pitch = 0;
      dragEulerRef.current.velYaw = 0;
      dragEulerRef.current.velPitch = 0;
    }
  }, [resetTrigger, dragEulerRef]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      <WebGLErrorBoundary
        fallback={<VesselFallback accentHex={activeDrink.accentHex} />}
      >
        <Canvas
          dpr={isMobile ? [1, 1.35] : [1, 1.75]}
          camera={{ position: [0, 0.15, 6.2], fov: 36, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.12,
          }}
        >
          <StudioLighting
            accentHex={activeDrink.accentHex}
            secondaryHex={activeDrink.secondaryHex}
          />
          <BottleAssembly
            drink={activeDrink}
            scrollRef={scrollRef}
            dragEulerRef={dragEulerRef}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
            onFirstFrame={() => setSceneReady(true)}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
