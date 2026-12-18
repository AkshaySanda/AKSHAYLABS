"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { useDrinkTheme } from "@/context/DrinkThemeContext";

const NAV_ITEMS = [
  { label: "VESSEL", href: "#hero", code: "01" },
  { label: "ALCHEMY", href: "#alchemy", code: "02" },
  { label: "EXPLORER", href: "#explorer", code: "03" },
  { label: "SERVES", href: "#serves", code: "04" },
];

export function Navbar() {
  const { activeDrink, setReservationOpen } = useDrinkTheme();

  const handleNav = (href: string) => {
    if (window.__akshayScrollTo) {
      window.__akshayScrollTo(href);
    } else {
      document.querySelector(href)?.scrollIntoView();
    }
  };

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-40"
      style={{
        paddingTop: "max(12px, env(safe-area-inset-top))",
      }}
    >
      {/* Apple-style scroll edge fade rather than a hard 1px divider */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#07070B]/90 via-[#07070B]/45 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <button
          type="button"
          onClick={() => handleNav("#hero")}
          className="pointer-events-auto glass-pill pressable flex items-center gap-2.5 rounded-full px-4 py-2 text-left"
        >
          <span
            className="h-2 w-2 rounded-full transition-colors duration-200"
            style={{
              backgroundColor: activeDrink.accentHex,
              boxShadow: `0 0 12px ${activeDrink.accentHex}`,
            }}
          />
          <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.14em] text-white">
            AKSHAY
          </span>
          <span className="tech-mono hidden text-[10px] text-white/50 sm:inline">
            {"// "}
            {activeDrink.code}
          </span>
        </button>

        {/* Floating Nav Pills */}
        <nav
          aria-label="Primary chapters"
          className="pointer-events-auto glass-pill hidden items-center gap-1 rounded-full p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNav(item.href)}
              className="pressable tech-mono rounded-full px-3.5 py-1.5 text-[11px] text-white/70 hover:text-white"
            >
              <span className="mr-1.5 text-white/35">{item.code}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Pill */}
        <button
          type="button"
          onClick={() => setReservationOpen(true)}
          className="pointer-events-auto pressable glass-pill hover-lift flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white"
          style={{
            borderColor: `rgba(${activeDrink.glowRgb}, 0.45)`,
          }}
        >
          <Sparkles
            className="h-3.5 w-3.5"
            style={{ color: activeDrink.accentHex }}
          />
          <span className="tech-mono text-[11px]">RESERVE DROP</span>
        </button>
      </div>
    </header>
  );
}
