"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useDrinkTheme } from "@/context/DrinkThemeContext";

export function Footer() {
  const { activeDrink, setReservationOpen } = useDrinkTheme();

  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#07070B]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="glass-panel flex flex-col justify-between gap-8 rounded-3xl p-8 sm:flex-row sm:items-center">
          <div>
            <span
              className="tech-mono text-[10px] font-semibold uppercase"
              style={{ color: activeDrink.accentHex }}
            >
              PRIVATE TASTING ROOMS · TOKYO · LONDON · NEW YORK
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold text-white sm:text-4xl">
              EXPERIENCE THE POUR LIVE.
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#989CB0]">
              Reserve a numbered bottle from Batch 2026 or book a nocturnal
              tasting flight at our flagship listening bars.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setReservationOpen(true)}
            className="pressable hover-lift inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[#07070B]"
            style={{
              backgroundColor: activeDrink.accentHex,
              boxShadow: `0 12px 34px -10px rgba(${activeDrink.glowRgb}, 0.6)`,
            }}
          >
            <span>RESERVE DROP</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center">
          <div className="tech-mono">
            © 2026 AKSHAY BOTANICAL SPIRITS · DISTILLED IN LIGHT
          </div>
          <div className="tech-mono flex flex-wrap items-center gap-5">
            <span>ACTIVE: {activeDrink.shortName}</span>
            <span>ENJOY RESPONSIBLY (21+)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
