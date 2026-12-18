"use client";

import React, { useEffect, useState } from "react";
import { ArrowDownRight, ChevronDown } from "lucide-react";
import { useDrinkTheme } from "@/context/DrinkThemeContext";
import { OrbitDragZone } from "@/components/three/OrbitDragZone";

export function HeroSection({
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
  const { activeDrink, sceneReady } = useDrinkTheme();
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const scrollTo = (selector: string) => {
    window.__akshayScrollTo?.(selector);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28 sm:pb-12"
    >
      {/* Oversized Layered Kinetic Watermark behind 3D vessel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none"
      >
        <span className="display-hero text-[22vw] font-extrabold tracking-tighter text-white/[0.028] whitespace-nowrap">
          {activeDrink.name}
        </span>
      </div>

      {/* Main Grid: Lead editorial left, Interactive 3D Orbit Stage right */}
      <div className="relative z-20 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="pointer-events-auto lg:col-span-6">
          {/* Decoration: Eyebrow badge (fades in together with title) */}
          <div
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 transition-opacity duration-300"
            style={{
              opacity: entered ? 1 : 0,
              transitionTimingFunction: "var(--ease-out)",
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: activeDrink.accentHex,
                boxShadow: `0 0 10px ${activeDrink.accentHex}`,
              }}
            />
            <span className="tech-mono text-[10px] uppercase text-white/75">
              COLLECTION 01 // {activeDrink.origin}
            </span>
          </div>

          {/* Lead: Kinetic Display Title */}
          <h1
            className="display-hero text-[clamp(3rem,8vw,6.75rem)] font-extrabold text-white transition-[opacity,transform] duration-500 motion-reduce:transform-none"
            style={{
              opacity: entered ? 1 : 0,
              transform: entered ? "translateY(0)" : "translateY(14px)",
              transitionTimingFunction: "var(--ease-out)",
            }}
          >
            DISTILLED
            <br />
            <span
              className="transition-colors duration-300"
              style={{ color: activeDrink.accentHex }}
            >
              IN LIGHT.
            </span>
          </h1>

          {/* Support: Editorial Lead Copy (70ms overlap) */}
          <p
            className="mt-5 max-w-md text-base leading-relaxed text-[#A7ACC2] transition-[opacity,transform] duration-500 sm:text-lg motion-reduce:transform-none"
            style={{
              opacity: entered ? 1 : 0,
              transform: entered ? "translateY(0)" : "translateY(10px)",
              transitionDelay: "70ms",
              transitionTimingFunction: "var(--ease-out)",
            }}
          >
            High-clarity botanical spirits and barrel-rested cocktails engineered
            with cryo-filtration, raw citrus voltage, and architectural glass.
          </p>

          {/* Support: Interactive CTAs (110ms overlap, non-blocking) */}
          <div
            className="mt-8 flex flex-wrap items-center gap-3 transition-[opacity,transform] duration-500 motion-reduce:transform-none"
            style={{
              opacity: entered ? 1 : 0,
              transform: entered ? "translateY(0)" : "translateY(8px)",
              transitionDelay: "110ms",
              transitionTimingFunction: "var(--ease-out)",
            }}
          >
            <button
              type="button"
              onClick={() => scrollTo("#explorer")}
              className="pressable hover-lift flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[#07070B]"
              style={{
                backgroundColor: activeDrink.accentHex,
                boxShadow: `0 12px 32px -10px rgba(${activeDrink.glowRgb}, 0.65)`,
              }}
            >
              <span>EXPLORE FLAVORS</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("#alchemy")}
              className="pressable glass-pill hover-lift rounded-full px-6 py-3 text-sm font-medium text-white"
            >
              DECONSTRUCT VESSEL
            </button>
          </div>

          {/* Technical Spec Telemetry Strip */}
          <div className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-5">
            <div>
              <div className="tech-mono text-[10px] text-white/45">ACTIVE EDITION</div>
              <div className="mt-1 text-sm font-semibold text-white">
                {activeDrink.shortName}
              </div>
            </div>
            <div>
              <div className="tech-mono text-[10px] text-white/45">POTENCY</div>
              <div className="tech-mono mt-1 text-sm font-semibold text-white">
                {activeDrink.abv} ABV
              </div>
            </div>
            <div>
              <div className="tech-mono text-[10px] text-white/45">SERVE TEMP</div>
              <div className="tech-mono mt-1 text-sm font-semibold text-white">
                {activeDrink.serveTemp}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 3D Drag Inspection Stage */}
        <div className="relative h-[42svh] min-h-[290px] w-full lg:col-span-6 lg:h-[68svh]">
          <OrbitDragZone
            dragEulerRef={dragEulerRef}
            className="h-full w-full"
            label={sceneReady ? "DRAG TO ROTATE 360°" : "INITIALIZING OPTICS"}
          />
        </div>
      </div>

      {/* Bottom Scroll Anchor */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => scrollTo("#alchemy")}
          className="pressable tech-mono inline-flex items-center gap-2 text-[11px] text-white/55 hover:text-white"
        >
          <ChevronDown className="h-4 w-4" />
          <span>SCROLL TO EXPLODE LAYERS</span>
        </button>

        <span className="tech-mono hidden text-[10px] text-white/40 sm:inline">
          KEYS: ARROWS TO ORBIT · HOME TO RESET
        </span>
      </div>
    </section>
  );
}
