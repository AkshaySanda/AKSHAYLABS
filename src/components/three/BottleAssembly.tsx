"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { DrinkSpec } from "@/data/drinks";
import { ScrollState } from "@/context/DrinkThemeContext";
import {
  createBottleLabelTextures,
  createRadialGlowTexture,
} from "./labelTexture";

interface BottleAssemblyProps {
  drink: DrinkSpec;
  scrollRef: React.MutableRefObject<ScrollState>;
  dragEulerRef: React.MutableRefObject<{
    yaw: number;
    pitch: number;
    velYaw: number;
    velPitch: number;
    isDragging: boolean;
  }>;
  reducedMotion: boolean;
  isMobile: boolean;
  onFirstFrame: () => void;
}

const TARGET_COLOR = new THREE.Color();
const TARGET_EMISSIVE = new THREE.Color();
const TARGET_GLASS = new THREE.Color();
const TARGET_CAP = new THREE.Color();
const DUMMY = new THREE.Object3D();

export function BottleAssembly({
  drink,
  scrollRef,
  dragEulerRef,
  reducedMotion,
  isMobile,
  onFirstFrame,
}: BottleAssemblyProps) {
  const { size } = useThree();
  const firstFrameFired = useRef(false);

  // Refs for direct 60fps imperative transforms (zero React re-renders)
  const stageGroupRef = useRef<THREE.Group>(null);
  const bottleRootRef = useRef<THREE.Group>(null);
  const glassShellRef = useRef<THREE.Group>(null);
  const liquidCoreRef = useRef<THREE.Mesh>(null);
  const collarRef = useRef<THREE.Mesh>(null);
  const capGroupRef = useRef<THREE.Group>(null);
  const explodeOrbsRef = useRef<THREE.Group>(null);
  const rocksGlassGroupRef = useRef<THREE.Group>(null);
  const iceCubeRef = useRef<THREE.Mesh>(null);
  const dropletsRef = useRef<THREE.InstancedMesh>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);

  // Material refs for smooth interruptible color/emissive damping
  const glassMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const liquidMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const capMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const accentRingMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const labelMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const rocksLiquidMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const floorGlowMatRef = useRef<THREE.MeshBasicMaterial>(null);

  // Procedural lathe geometries for bottle shell, liquid, and signature rocks glass
  const {
    bottleGeo,
    liquidGeo,
    rocksGlassGeo,
    rocksLiquidGeo,
    glowTexture,
  } = useMemo(() => {
    const bottlePoints = [
      new THREE.Vector2(0.0, -1.66),
      new THREE.Vector2(0.54, -1.66),
      new THREE.Vector2(0.62, -1.58),
      new THREE.Vector2(0.64, -1.42),
      new THREE.Vector2(0.64, 0.56),
      new THREE.Vector2(0.62, 0.68),
      new THREE.Vector2(0.5, 0.85),
      new THREE.Vector2(0.32, 1.02),
      new THREE.Vector2(0.215, 1.14),
      new THREE.Vector2(0.21, 1.62),
      new THREE.Vector2(0.245, 1.67),
      new THREE.Vector2(0.245, 1.74),
      new THREE.Vector2(0.19, 1.74),
      new THREE.Vector2(0.18, 1.14),
      new THREE.Vector2(0.56, 0.62),
      new THREE.Vector2(0.57, -1.36),
      new THREE.Vector2(0.0, -1.39),
    ];
    const bGeo = new THREE.LatheGeometry(bottlePoints, isMobile ? 44 : 64);
    bGeo.computeVertexNormals();

    const liquidPoints = [
      new THREE.Vector2(0.0, -1.35),
      new THREE.Vector2(0.555, -1.33),
      new THREE.Vector2(0.56, 0.55),
      new THREE.Vector2(0.49, 0.72),
      new THREE.Vector2(0.2, 0.82),
      new THREE.Vector2(0.0, 0.8),
    ];
    const lGeo = new THREE.LatheGeometry(liquidPoints, isMobile ? 36 : 52);
    lGeo.computeVertexNormals();

    const tumblerPoints = [
      new THREE.Vector2(0.0, -0.52),
      new THREE.Vector2(0.39, -0.52),
      new THREE.Vector2(0.43, -0.45),
      new THREE.Vector2(0.46, 0.42),
      new THREE.Vector2(0.435, 0.42),
      new THREE.Vector2(0.405, -0.34),
      new THREE.Vector2(0.0, -0.35),
    ];
    const rgGeo = new THREE.LatheGeometry(tumblerPoints, isMobile ? 32 : 48);
    rgGeo.computeVertexNormals();

    const rLiqPoints = [
      new THREE.Vector2(0.0, -0.33),
      new THREE.Vector2(0.395, -0.32),
      new THREE.Vector2(0.42, 0.16),
      new THREE.Vector2(0.0, 0.15),
    ];
    const rlGeo = new THREE.LatheGeometry(rLiqPoints, isMobile ? 28 : 40);
    rlGeo.computeVertexNormals();

    return {
      bottleGeo: bGeo,
      liquidGeo: lGeo,
      rocksGlassGeo: rgGeo,
      rocksLiquidGeo: rlGeo,
      glowTexture: createRadialGlowTexture(),
    };
  }, [isMobile]);

  // High-DPI wrap label texture regenerated only when active drink changes
  const labelTextures = useMemo(() => {
    return createBottleLabelTextures(drink);
  }, [drink]);

  useEffect(() => {
    return () => {
      labelTextures.map.dispose();
      labelTextures.emissiveMap.dispose();
    };
  }, [labelTextures]);

  // Deterministic condensation droplets around chilled bottle body
  const dropletData = useMemo(() => {
    const count = isMobile ? 55 : 105;
    const list: { angle: number; y: number; scale: number }[] = [];
    for (let i = 0; i < count; i++) {
      const seed = Math.sin(i * 127.1 + 311.7) * 43758.5453;
      const frac1 = seed - Math.floor(seed);
      const seed2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
      const frac2 = seed2 - Math.floor(seed2);
      list.push({
        angle: frac1 * Math.PI * 2,
        y: -1.25 + frac2 * 1.75,
        scale: 0.009 + (i % 5) * 0.0035,
      });
    }
    return list;
  }, [isMobile]);

  useEffect(() => {
    if (!dropletsRef.current) return;
    dropletData.forEach((d, idx) => {
      const r = 0.646;
      DUMMY.position.set(Math.sin(d.angle) * r, d.y, Math.cos(d.angle) * r);
      DUMMY.scale.set(d.scale, d.scale * 1.35, d.scale * 0.7);
      DUMMY.rotation.set(0, d.angle, 0);
      DUMMY.updateMatrix();
      dropletsRef.current?.setMatrixAt(idx, DUMMY.matrix);
    });
    dropletsRef.current.instanceMatrix.needsUpdate = true;
  }, [dropletData]);

  // Floating ambient botanical/ice motes
  const particleCount = isMobile ? 22 : 44;
  const particleSeeds = useMemo(() => {
    return Array.from({ length: particleCount }, (_, i) => {
      const s1 = Math.abs(Math.sin(i * 45.12 + 12.9));
      const s2 = Math.abs(Math.cos(i * 91.73 + 4.2));
      const s3 = Math.abs(Math.sin(i * 17.31 + 78.1));
      return {
        radius: 1.05 + s1 * 1.55,
        yBase: -1.6 + s2 * 3.4,
        angle: s3 * Math.PI * 2,
        speed: 0.25 + (i % 5) * 0.08,
        size: 0.015 + (i % 4) * 0.008,
      };
    });
  }, [particleCount]);

  // Exploded botanical & ice shard descriptors
  const explodedNodes = useMemo(
    () => [
      { angle: 0.4, yOffset: 0.65, radius: 1.05, kind: "ice" as const },
      { angle: 2.0, yOffset: 0.15, radius: 1.18, kind: "ring" as const },
      { angle: 3.6, yOffset: -0.3, radius: 1.02, kind: "ice" as const },
      { angle: 5.1, yOffset: 0.85, radius: 0.94, kind: "ring" as const },
      { angle: 1.2, yOffset: -0.65, radius: 1.12, kind: "ice" as const },
      { angle: 4.3, yOffset: 0.42, radius: 1.22, kind: "ice" as const },
    ],
    []
  );

  useFrame((state, delta) => {
    if (!firstFrameFired.current) {
      firstFrameFired.current = true;
      onFirstFrame();
    }

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scroll = scrollRef.current;
    const explode = reducedMotion ? 0 : scroll.explode;

    // 1. Smoothly damp materials toward active drink palette (interruptible mid-flight)
    TARGET_COLOR.set(drink.liquidHex);
    TARGET_EMISSIVE.set(drink.emissiveHex);
    TARGET_GLASS.set(drink.glassTintHex);
    TARGET_CAP.set(drink.bottleFinish.capMetal);

    if (liquidMatRef.current) {
      liquidMatRef.current.color.lerp(TARGET_COLOR, 1 - Math.exp(-7 * dt));
      liquidMatRef.current.emissive.lerp(TARGET_EMISSIVE, 1 - Math.exp(-7 * dt));
      liquidMatRef.current.attenuationColor.lerp(
        TARGET_COLOR,
        1 - Math.exp(-7 * dt)
      );
    }
    if (rocksLiquidMatRef.current) {
      rocksLiquidMatRef.current.color.lerp(
        TARGET_COLOR,
        1 - Math.exp(-7 * dt)
      );
      rocksLiquidMatRef.current.emissive.lerp(
        TARGET_EMISSIVE,
        1 - Math.exp(-7 * dt)
      );
    }
    if (glassMatRef.current) {
      glassMatRef.current.attenuationColor.lerp(
        TARGET_GLASS,
        1 - Math.exp(-6 * dt)
      );
      glassMatRef.current.roughness = THREE.MathUtils.damp(
        glassMatRef.current.roughness,
        drink.bottleFinish.glassRoughness,
        6,
        dt
      );
    }
    if (capMatRef.current) {
      capMatRef.current.color.lerp(TARGET_CAP, 1 - Math.exp(-7 * dt));
    }
    if (accentRingMatRef.current) {
      accentRingMatRef.current.color.lerp(TARGET_EMISSIVE, 1 - Math.exp(-8 * dt));
      accentRingMatRef.current.emissive.lerp(
        TARGET_EMISSIVE,
        1 - Math.exp(-8 * dt)
      );
    }
    if (floorGlowMatRef.current) {
      floorGlowMatRef.current.color.lerp(TARGET_EMISSIVE, 1 - Math.exp(-6 * dt));
    }
    if (labelMatRef.current) {
      labelMatRef.current.emissive.lerp(TARGET_EMISSIVE, 1 - Math.exp(-7 * dt));
    }

    // 2. Drag inertia & spring damping on user rotation
    const drag = dragEulerRef.current;
    if (!drag.isDragging) {
      drag.yaw += drag.velYaw * dt;
      drag.pitch += drag.velPitch * dt;
      drag.velYaw *= Math.exp(-5.5 * dt);
      drag.velPitch *= Math.exp(-5.5 * dt);
      drag.pitch = THREE.MathUtils.damp(drag.pitch, 0, 2.2, dt);
    }

    // 3. Stage position choreography across chapters (desktop vs narrow viewport)
    const isNarrow = size.width < 900;
    let targetX = isNarrow ? 0 : 0.92;
    let targetY = isNarrow ? -0.35 : -0.05;
    let targetScale = isNarrow ? 0.78 : 1.0;

    // Chapter 2 (Explode): center the bottle and scale up slightly for inspection
    targetX = THREE.MathUtils.lerp(targetX, 0, explode);
    targetY = THREE.MathUtils.lerp(targetY, -0.08, explode);
    targetScale = THREE.MathUtils.lerp(
      targetScale,
      isNarrow ? 0.74 : 0.92,
      explode
    );

    // Chapter 3 (Flavor Explorer): shift vessel to left-center stage beside the spec deck
    const explorerWeight = Math.sin(
      Math.min(1, Math.max(0, scroll.explorer)) * Math.PI
    );
    if (!isNarrow) {
      targetX = THREE.MathUtils.lerp(targetX, -1.32, explorerWeight * 0.92);
      targetY = THREE.MathUtils.lerp(targetY, -0.02, explorerWeight * 0.92);
    } else {
      targetY = THREE.MathUtils.lerp(targetY, -0.5, explorerWeight * 0.4);
    }

    // Chapter 4 (Serves): subtle atmospheric pullback
    targetScale = THREE.MathUtils.lerp(
      targetScale,
      isNarrow ? 0.65 : 0.82,
      scroll.serves * 0.6
    );
    if (!isNarrow) {
      targetX = THREE.MathUtils.lerp(targetX, 0.25, scroll.serves * 0.8);
    }

    if (stageGroupRef.current) {
      stageGroupRef.current.position.x = THREE.MathUtils.damp(
        stageGroupRef.current.position.x,
        targetX,
        5,
        dt
      );
      stageGroupRef.current.position.y = THREE.MathUtils.damp(
        stageGroupRef.current.position.y,
        targetY,
        5,
        dt
      );
      const s = THREE.MathUtils.damp(
        stageGroupRef.current.scale.x,
        targetScale,
        5,
        dt
      );
      stageGroupRef.current.scale.setScalar(s);
    }

    // 4. Bottle rotation & subtle hover levitation
    if (bottleRootRef.current) {
      const scrollSpin = reducedMotion ? 0 : scroll.global * Math.PI * 2.4;
      const idleFloat = reducedMotion ? 0 : Math.sin(t * 1.15) * 0.045;
      const targetYaw = -0.22 + drag.yaw + scrollSpin;
      const targetPitch = 0.05 + drag.pitch + explode * 0.14;

      bottleRootRef.current.rotation.y = THREE.MathUtils.damp(
        bottleRootRef.current.rotation.y,
        targetYaw,
        9,
        dt
      );
      bottleRootRef.current.rotation.x = THREE.MathUtils.damp(
        bottleRootRef.current.rotation.x,
        targetPitch,
        9,
        dt
      );
      bottleRootRef.current.position.y = idleFloat;
    }

    // 5. Explode modular layers (cap, collar, glass shell, liquid core, botanical shards)
    if (capGroupRef.current) {
      capGroupRef.current.position.y = THREE.MathUtils.damp(
        capGroupRef.current.position.y,
        explode * 1.05,
        7,
        dt
      );
      capGroupRef.current.rotation.y = explode * 1.2;
    }
    if (collarRef.current) {
      collarRef.current.position.y = THREE.MathUtils.damp(
        collarRef.current.position.y,
        1.42 + explode * 0.52,
        7,
        dt
      );
    }
    if (glassShellRef.current) {
      glassShellRef.current.position.y = THREE.MathUtils.damp(
        glassShellRef.current.position.y,
        explode * 0.14,
        7,
        dt
      );
    }
    if (liquidCoreRef.current) {
      liquidCoreRef.current.position.y = THREE.MathUtils.damp(
        liquidCoreRef.current.position.y,
        -explode * 0.24,
        7,
        dt
      );
      const liqPulse = reducedMotion ? 1 : 1 + Math.sin(t * 2.2) * 0.004;
      liquidCoreRef.current.scale.set(liqPulse, 1, liqPulse);
    }

    if (explodeOrbsRef.current) {
      const orbVisible = explode > 0.02;
      explodeOrbsRef.current.visible = orbVisible;
      if (orbVisible) {
        explodeOrbsRef.current.rotation.y = t * 0.35;
        explodeOrbsRef.current.children.forEach((child, idx) => {
          const node = explodedNodes[idx];
          if (!node) return;
          const r = 0.25 + node.radius * explode;
          child.position.set(
            Math.cos(node.angle) * r,
            node.yOffset * explode + Math.sin(t * 1.8 + idx) * 0.05 * explode,
            Math.sin(node.angle) * r
          );
          child.scale.setScalar(Math.min(1, explode * 1.25));
          child.rotation.x = t * 0.6 + idx;
          child.rotation.z = t * 0.4;
        });
      }
    }

    // 6. Accompanying Rocks Glass hides gently during Deconstruction chapter
    if (rocksGlassGroupRef.current) {
      const glassPresence = Math.max(0.001, 1 - explode * 1.4);
      const s = THREE.MathUtils.damp(
        rocksGlassGroupRef.current.scale.x,
        glassPresence,
        6,
        dt
      );
      rocksGlassGroupRef.current.scale.setScalar(s);
      rocksGlassGroupRef.current.visible = s > 0.03;
      rocksGlassGroupRef.current.position.y =
        -1.12 + (reducedMotion ? 0 : Math.sin(t * 1.15 + 1.1) * 0.025);
    }

    if (iceCubeRef.current && !reducedMotion) {
      iceCubeRef.current.rotation.y = t * 0.22;
      iceCubeRef.current.rotation.x = Math.sin(t * 0.8) * 0.08;
    }

    // 7. Ambient floating particles / bubbles
    if (particlesRef.current) {
      const effSpeed = 0.4 + drink.bottleFinish.effervescence * 0.9;
      particleSeeds.forEach((p, idx) => {
        const lift = reducedMotion
          ? 0
          : ((t * p.speed * effSpeed + idx * 0.37) % 3.6) - 1.8;
        const a = p.angle + (reducedMotion ? 0 : t * 0.12);
        DUMMY.position.set(
          Math.cos(a) * p.radius,
          reducedMotion ? p.yBase : lift,
          Math.sin(a) * p.radius
        );
        DUMMY.scale.setScalar(p.size);
        DUMMY.rotation.set(t * 0.3 + idx, t * 0.5, 0);
        DUMMY.updateMatrix();
        particlesRef.current?.setMatrixAt(idx, DUMMY.matrix);
      });
      particlesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={stageGroupRef} position={[0.92, -0.05, 0]}>
      {/* Main Interactive Bottle */}
      <group ref={bottleRootRef}>
        <group ref={glassShellRef}>
          {/* Sculpted Heavy Borosilicate Glass Vessel */}
          <mesh geometry={bottleGeo} castShadow receiveShadow>
            <meshPhysicalMaterial
              ref={glassMatRef}
              color="#ffffff"
              transmission={0.92}
              opacity={1}
              transparent
              ior={1.52}
              thickness={0.62}
              roughness={0.05}
              metalness={0.02}
              clearcoat={1}
              clearcoatRoughness={0.04}
              envMapIntensity={1.65}
              attenuationDistance={1.9}
              attenuationColor={drink.glassTintHex}
            />
          </mesh>

          {/* Wrap-Around High-DPI Brand Label (u=0.5 rotated to +Z) */}
          <mesh position={[0, -0.34, 0]} rotation={[0, Math.PI, 0]}>
            <cylinderGeometry args={[0.644, 0.644, 1.48, 48, 1, true]} />
            <meshStandardMaterial
              ref={labelMatRef}
              map={labelTextures.map}
              emissiveMap={labelTextures.emissiveMap}
              emissive={drink.emissiveHex}
              emissiveIntensity={1.35}
              roughness={0.55}
              metalness={0.12}
            />
          </mesh>

          {/* Chilled Condensation Micro-Droplets */}
          <instancedMesh
            ref={dropletsRef}
            args={[undefined, undefined, dropletData.length]}
          >
            <sphereGeometry args={[1, 8, 8]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transmission={0.9}
              roughness={0.04}
              ior={1.33}
              thickness={0.1}
              transparent
              opacity={0.78}
            />
          </instancedMesh>
        </group>

        {/* Internal Luminous Liquid Core */}
        <mesh ref={liquidCoreRef} geometry={liquidGeo}>
          <meshPhysicalMaterial
            ref={liquidMatRef}
            color={drink.liquidHex}
            emissive={drink.emissiveHex}
            emissiveIntensity={0.42}
            transmission={0.65}
            transparent
            opacity={0.94}
            ior={1.36}
            thickness={0.85}
            roughness={0.08}
            attenuationDistance={0.9}
            attenuationColor={drink.liquidHex}
          />
        </mesh>

        {/* Machined Anodized Neck Collar */}
        <mesh ref={collarRef} position={[0, 1.42, 0]}>
          <cylinderGeometry args={[0.218, 0.222, 0.26, 40]} />
          <meshStandardMaterial
            color="#151722"
            metalness={0.92}
            roughness={0.24}
          />
        </mesh>

        {/* Knurled Anodized Cap Assembly */}
        <group ref={capGroupRef}>
          <mesh position={[0, 1.72, 0]}>
            <cylinderGeometry args={[0.238, 0.242, 0.34, 40]} />
            <meshStandardMaterial
              ref={capMatRef}
              color={drink.bottleFinish.capMetal}
              metalness={0.9}
              roughness={0.22}
            />
          </mesh>
          {/* Neon Telemetry Ring on Cap */}
          <mesh position={[0, 1.58, 0]}>
            <cylinderGeometry args={[0.245, 0.245, 0.028, 40]} />
            <meshStandardMaterial
              ref={accentRingMatRef}
              color={drink.emissiveHex}
              emissive={drink.emissiveHex}
              emissiveIntensity={2.1}
              roughness={0.2}
            />
          </mesh>
          {/* Top Chamfered Cap Crown */}
          <mesh position={[0, 1.9, 0]}>
            <cylinderGeometry args={[0.2, 0.238, 0.04, 40]} />
            <meshStandardMaterial
              color="#0B0C12"
              metalness={0.85}
              roughness={0.28}
            />
          </mesh>
        </group>

        {/* Exploded Botanical & Crystal Ice Nodes (visible during Deconstruction scroll chapter) */}
        <group ref={explodeOrbsRef} visible={false}>
          {explodedNodes.map((node, i) =>
            node.kind === "ice" ? (
              <mesh key={i}>
                <octahedronGeometry args={[0.16, 0]} />
                <meshPhysicalMaterial
                  color="#ffffff"
                  transmission={0.92}
                  ior={1.31}
                  thickness={0.4}
                  roughness={0.08}
                  emissive={drink.emissiveHex}
                  emissiveIntensity={0.25}
                />
              </mesh>
            ) : (
              <mesh key={i}>
                <torusGeometry args={[0.15, 0.024, 14, 32]} />
                <meshStandardMaterial
                  color={drink.accentHex}
                  emissive={drink.emissiveHex}
                  emissiveIntensity={1.6}
                  roughness={0.2}
                  metalness={0.5}
                />
              </mesh>
            )
          )}
        </group>
      </group>

      {/* Accompanying Signature Serve Glass */}
      <group
        ref={rocksGlassGroupRef}
        position={[-1.12, -1.12, 0.42]}
        rotation={[0, 0.25, 0]}
      >
        <mesh geometry={rocksGlassGeo}>
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.94}
            ior={1.5}
            thickness={0.35}
            roughness={0.04}
            clearcoat={1}
            transparent
          />
        </mesh>
        <mesh geometry={rocksLiquidGeo}>
          <meshPhysicalMaterial
            ref={rocksLiquidMatRef}
            color={drink.liquidHex}
            emissive={drink.emissiveHex}
            emissiveIntensity={0.38}
            transmission={0.68}
            transparent
            opacity={0.92}
            ior={1.35}
            roughness={0.08}
          />
        </mesh>
        {/* Optical Crystal Ice Sphere */}
        <mesh ref={iceCubeRef} position={[0, -0.02, 0]}>
          <icosahedronGeometry args={[0.21, 1]} />
          <meshPhysicalMaterial
            color="#eefbff"
            transmission={0.9}
            ior={1.31}
            thickness={0.5}
            roughness={0.09}
            transparent
          />
        </mesh>
      </group>

      {/* Floating Effervescence & Ice Motes */}
      <instancedMesh
        ref={particlesRef}
        args={[undefined, undefined, particleCount]}
      >
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color={drink.accentHex}
          transparent
          opacity={0.55}
        />
      </instancedMesh>

      {/* Grounded Neon Pedestal Glow (Contact Grounding) */}
      <mesh
        position={[0, -1.72, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[4.4, 4.4]} />
        <meshBasicMaterial
          ref={floorGlowMatRef}
          map={glowTexture}
          color={drink.emissiveHex}
          transparent
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
