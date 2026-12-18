"use client";

import React from "react";
import { ArrowUpRight, Droplets, Sparkles, Thermometer } from "lucide-react";
import { DRINKS } from "@/data/drinks";
import { useDrinkTheme } from "@/context/DrinkThemeContext";
import { OrbitDragZone } from "@/components/three/OrbitDragZone";

export function FlavorExplorer({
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
  const {
    activeDrink,
    activeDrinkId,
    selectDrink,
    isSwitching,
    setReservationOpen,
  } = useDrinkTheme();

  return (
    <section
      id="explorer"
      className="relative z-20 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      {/* Section Header */}
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <div className="tech-mono mb-3 flex items-center gap-2 text-[11px] uppercase text-white/55">
            <span
              className="h-1.5 w-1.5 rounded-full transition-colors duration-200"
              style={{ backgroundColor: activeDrink.accentHex }}
            />
            <span>CHAPTER 03 // INTERACTIVE FLAVOR EXPLORER</span>
          </div>
          <h2 className="display-section text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
            SELECT YOUR
            <br />
            <span
              className="transition-colors duration-200"
              style={{ color: activeDrink.accentHex }}
            >
              SPECTRUM.
            </span>
          </h2>
        </div>

        {/* Interruptible 4-Drink Selector Bar */}
        <div
          role="tablist"
          aria-label="Drink flavor editions"
          className="glass-pill flex flex-wrap gap-1.5 rounded-2xl p-1.5 sm:rounded-full"
        >
          {DRINKS.map((drink) => {
            const selected = drink.id === activeDrinkId;
            return (
              <button
                key={drink.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => selectDrink(drink.id)}
                className="pressable tech-mono flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-medium transition-[background-color,color,border-color] duration-150"
                style={{
                  backgroundColor: selected
                    ? `rgba(${drink.glowRgb}, 0.16)`
                    : "transparent",
                  color: selected ? "#FFFFFF" : "rgba(255,255,255,0.62)",
                  border: selected
                    ? `1px solid rgba(${drink.glowRgb}, 0.55)`
                    : "1px solid transparent",
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: drink.accentHex,
                    boxShadow: selected ? `0 0 10px ${drink.accentHex}` : "none",
                  }}
                />
                <span>{drink.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Stage: Left 3D Interactive Stage, Right Glassmorphic Spec Deck */}
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left Interactive Orbit Window for the live-morphing 3D bottle */}
        <div className="relative h-[320px] w-full sm:h-[380px] lg:col-span-5 lg:h-[620px]">
          <OrbitDragZone
            dragEulerRef={dragEulerRef}
            className="h-full w-full border border-white/[0.06] bg-white/[0.015]"
            label={`SPIN ${activeDrink.name}`}
          />
        </div>

        {/* Right Glassmorphic Spec & Tasting Deck */}
        <div className="lg:col-span-7">
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            {/* Top Identity Row */}
            <div
              data-switching={isSwitching}
              className="spec-crossfade flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6"
            >
              <div>
                <div className="tech-mono flex items-center gap-2.5 text-[11px] text-white/55">
                  <span style={{ color: activeDrink.accentHex }}>
                    {activeDrink.batch}
                  </span>
                  <span>·</span>
                  <span>{activeDrink.category}</span>
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {activeDrink.name}
                </h3>
                <p className="mt-1 text-sm text-[#A7ACC2]">
                  {activeDrink.subtitle}
                </p>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="tech-mono text-2xl font-bold text-white">
                  {activeDrink.price}
                </span>
                <span className="tech-mono text-[11px] text-white/45">
                  / {activeDrink.volume}
                </span>
              </div>
            </div>

            {/* Key Quantitative Specs (tabular-nums prevents jitter on swap) */}
            <div
              data-switching={isSwitching}
              className="spec-crossfade mt-5 grid grid-cols-3 gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4"
            >
              <div>
                <span className="tech-mono flex items-center gap-1.5 text-[10px] text-white/45">
                  <Droplets className="h-3 w-3" /> ABV
                </span>
                <div className="tech-mono mt-1 text-lg font-semibold text-white">
                  {activeDrink.abv}
                </div>
              </div>
              <div>
                <span className="tech-mono flex items-center gap-1.5 text-[10px] text-white/45">
                  <Thermometer className="h-3 w-3" /> SERVE
                </span>
                <div className="tech-mono mt-1 text-lg font-semibold text-white">
                  {activeDrink.serveTemp}
                </div>
              </div>
              <div>
                <span className="tech-mono flex items-center gap-1.5 text-[10px] text-white/45">
                  <Sparkles className="h-3 w-3" /> ORIGIN
                </span>
                <div className="tech-mono mt-1 truncate text-sm font-semibold text-white sm:text-base">
                  {activeDrink.origin}
                </div>
              </div>
            </div>

            {/* Description & Sensory Notes */}
            <p
              data-switching={isSwitching}
              className="spec-crossfade mt-5 min-h-[3.5rem] text-sm leading-relaxed text-[#B6BBD0]"
            >
              {activeDrink.description}
            </p>

            {/* Flavor Profile Bars — animated via transform: scaleX() on GPU */}
            <div className="mt-6">
              <div className="tech-mono mb-3 text-[10px] uppercase text-white/45">
                SENSORY SPECTRUM INDEX
              </div>
              <div className="space-y-3">
                {activeDrink.flavorProfile.map((metric) => (
                  <div
                    key={metric.label}
                    className="grid grid-cols-[96px_1fr_36px] items-center gap-3"
                  >
                    <span className="tech-mono text-[11px] text-white/75">
                      {metric.label.toUpperCase()}
                    </span>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
                      <div
                        className="flavor-bar-fill h-full w-full rounded-full"
                        style={{
                          transform: `scaleX(${metric.score / 100})`,
                          backgroundColor: activeDrink.accentHex,
                          boxShadow: `0 0 14px rgba(${activeDrink.glowRgb}, 0.55)`,
                        }}
                      />
                    </div>
                    <span className="tech-mono text-right text-xs text-white/80">
                      {metric.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Botanicals Grid */}
            <div className="mt-6">
              <div className="tech-mono mb-3 text-[10px] uppercase text-white/45">
                PRIMARY BOTANICALS
              </div>
              <div
                data-switching={isSwitching}
                className="spec-crossfade grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              >
                {activeDrink.botanicals.map((bot) => (
                  <div
                    key={bot.name}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-white">
                        {bot.name}
                      </span>
                      <span className="tech-mono text-[10px] text-white/45">
                        {bot.origin}
                      </span>
                    </div>
                    <div className="mt-0.5 text-xs text-[#989CB0]">
                      {bot.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tasting & Recommended Serve Footer */}
            <div
              data-switching={isSwitching}
              className="spec-crossfade mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#07070B]/60 p-4 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div
                  className="tech-mono text-[10px] font-semibold uppercase"
                  style={{ color: activeDrink.accentHex }}
                >
                  RECOMMENDED SERVE // {activeDrink.recommendedServe.glass}
                </div>
                <div className="text-xs text-[#B6BBD0]">
                  {activeDrink.recommendedServe.ice} ·{" "}
                  {activeDrink.recommendedServe.garnish}
                </div>
                <div className="text-xs text-white/55">
                  {activeDrink.recommendedServe.ritual}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setReservationOpen(true)}
                className="pressable hover-lift shrink-0 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-[#07070B]"
                style={{
                  backgroundColor: activeDrink.accentHex,
                }}
              >
                <span>ALLOCATE BOTTLE</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
