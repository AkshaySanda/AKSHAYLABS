"use client";

import React, { useRef } from "react";
import {
  DrinkThemeProvider,
  useDrinkTheme,
} from "@/context/DrinkThemeContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { DrinkStageCanvas } from "@/components/three/DrinkStageCanvas";
import { HeroSection } from "@/components/HeroSection";
import { AlchemySection } from "@/components/AlchemySection";
import { FlavorExplorer } from "@/components/FlavorExplorer";
import { SignatureServes } from "@/components/SignatureServes";
import { ReservationDrawer } from "@/components/ReservationDrawer";
import { Footer } from "@/components/Footer";

function AmbientAura() {
  const { activeDrink } = useDrinkTheme();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle obsidian dot grid */}
      <div className="bg-tech-grid absolute inset-0 opacity-45" />

      {/* Reactive primary radial glow (soft gradient, zero expensive CSS filter blur) */}
      <div
        className="absolute -top-40 right-[-10%] h-[78vh] w-[78vw] rounded-full opacity-45"
        style={{
          background: `radial-gradient(circle, rgba(${activeDrink.glowRgb}, 0.28) 0%, rgba(${activeDrink.glowRgb}, 0.08) 38%, rgba(7,7,11,0) 70%)`,
        }}
      />

      {/* Reactive secondary radial glow */}
      <div
        className="absolute -bottom-48 left-[-12%] h-[72vh] w-[72vw] rounded-full opacity-40"
        style={{
          background: `radial-gradient(circle, rgba(${activeDrink.secondaryRgb}, 0.22) 0%, rgba(${activeDrink.secondaryRgb}, 0.06) 40%, rgba(7,7,11,0) 72%)`,
        }}
      />
    </div>
  );
}

function ShowcaseShell() {
  const dragEulerRef = useRef({
    yaw: 0,
    pitch: 0,
    velYaw: 0,
    velPitch: 0,
    isDragging: false,
  });

  return (
    <div className="relative min-h-screen bg-[#07070B] text-[#F6F7FB]">
      <AmbientAura />
      <DrinkStageCanvas dragEulerRef={dragEulerRef} />
      <Navbar />
      <main className="relative z-20">
        <HeroSection dragEulerRef={dragEulerRef} />
        <AlchemySection />
        <FlavorExplorer dragEulerRef={dragEulerRef} />
        <SignatureServes />
      </main>
      <Footer />
      <ReservationDrawer />
    </div>
  );
}

export function ShowcaseApp() {
  return (
    <DrinkThemeProvider>
      <SmoothScrollProvider>
        <ShowcaseShell />
      </SmoothScrollProvider>
    </DrinkThemeProvider>
  );
}
