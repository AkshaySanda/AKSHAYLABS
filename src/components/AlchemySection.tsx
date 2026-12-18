"use client";

import React, { useEffect, useRef, useState } from "react";
import { useDrinkTheme } from "@/context/DrinkThemeContext";

const ALCHEMY_CALLOUTS = [
  {
    code: "LAYER 01",
    title: "Machined Alloy Crown",
    spec: "ANODIZED 6061 ALUMINUM",
    detail:
      "Precision-knurled closure with a luminous batch ring engineered for an airtight vapor lock.",
    side: "left",
  },
  {
    code: "LAYER 02",
    title: "Heavy Punt Vessel",
    spec: "OPTICAL BOROSILICATE GLASS",
    detail:
      "Fluted architectural shoulders and thick base refract studio rim light through chilled condensation.",
    side: "right",
  },
  {
    code: "LAYER 03",
    title: "Cryo Botanical Core",
    spec: "-12 °C VACUUM DISTILLATION",
    detail:
      "Delicate citrus oils, saffron threads, and alpine roots macerated under vacuum to preserve raw aromatics.",
    side: "left",
  },
  {
    code: "LAYER 04",
    title: "Sub-Zero Clarification",
    spec: "0.4 MICRON FILTRATION",
    detail:
      "Micro-filtered through chilled basalt to deliver liquid crystal clarity with full palate viscosity.",
    side: "right",
  },
];

export function AlchemySection() {
  const { activeDrink } = useDrinkTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="alchemy"
      ref={sectionRef}
      className="relative z-20 mx-auto min-h-[145vh] w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      {/* Sticky Header + Split Telemetry Cards flanking the centered exploding 3D bottle */}
      <div className="sticky top-24 flex flex-col justify-between gap-10">
        <div className="max-w-xl">
          <div className="tech-mono mb-3 flex items-center gap-2 text-[11px] uppercase text-white/55">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: activeDrink.accentHex }}
            />
            <span>CHAPTER 02 // ANATOMY OF THE POUR</span>
          </div>
          <h2 className="display-section text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
            EVERY LAYER
            <br />
            <span className="text-white/45">DECONSTRUCTED.</span>
          </h2>
        </div>

        {/* 2x2 Perimeter Cards leaving center open for the exploding 3D vessel on desktop */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-x-[36%]">
          {ALCHEMY_CALLOUTS.map((item, index) => {
            const delays = [0, 50, 90, 120];
            return (
              <article
                key={item.code}
                data-visible={visible}
                className="glass-panel clip-reveal rounded-2xl p-5 sm:p-6"
                style={{
                  transitionDelay: `${delays[index] ?? 0}ms`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="tech-mono text-[10px] font-semibold"
                    style={{ color: activeDrink.accentHex }}
                  >
                    {item.code}
                  </span>
                  <span className="tech-mono text-[10px] text-white/45">
                    {item.spec}
                  </span>
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9DA3B8]">
                  {item.detail}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
