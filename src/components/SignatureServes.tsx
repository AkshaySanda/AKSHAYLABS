"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Wine } from "lucide-react";
import { SIGNATURE_SERVES } from "@/data/drinks";
import { useDrinkTheme } from "@/context/DrinkThemeContext";

export function SignatureServes() {
  const { activeDrinkId, selectDrink } = useDrinkTheme();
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
      { threshold: 0.14 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="serves"
      ref={sectionRef}
      className="relative z-20 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="tech-mono mb-3 text-[11px] uppercase text-white/55">
            CHAPTER 04 // SIGNATURE SERVES & RITUALS
          </div>
          <h2 className="display-section text-4xl font-extrabold text-white sm:text-5xl">
            ENGINEERED
            <br />
            <span className="text-white/45">FOR THE GLASS.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#989CB0]">
          Precision cocktail blueprints calibrated to thermal dilution curves.
          Sync any serve below to inspect its base distillate in 3D.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {SIGNATURE_SERVES.map((serve, idx) => {
          const isSynced = activeDrinkId === serve.drinkId;
          const delays = [0, 55, 95];

          return (
            <article
              key={serve.id}
              data-visible={visible}
              className="glass-panel hover-lift clip-reveal flex flex-col justify-between rounded-3xl p-6"
              style={{
                transitionDelay: `${delays[idx] ?? 0}ms`,
                borderColor: isSynced
                  ? `rgba(${serve.glowRgb}, 0.45)`
                  : undefined,
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="tech-mono text-[10px] font-semibold"
                    style={{ color: serve.accentHex }}
                  >
                    {serve.code}
                  </span>
                  <span className="tech-mono text-[10px] text-white/50">
                    {serve.abvServe}
                  </span>
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-extrabold text-white">
                  {serve.title}
                </h3>

                <div className="tech-mono mt-1 text-[11px] text-white/55">
                  {serve.glassware} · {serve.ratio}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#A7ACC2]">
                  {serve.note}
                </p>

                <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  <div className="tech-mono text-[10px] text-white/45">
                    SPECIFICATION
                  </div>
                  <ul className="space-y-1.5 text-xs text-white/80">
                    {serve.ingredients.map((ing) => (
                      <li key={ing} className="flex items-center gap-2">
                        <span
                          className="h-1 w-1 rounded-full"
                          style={{ backgroundColor: serve.accentHex }}
                        />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4">
                <button
                  type="button"
                  onClick={() => selectDrink(serve.drinkId)}
                  className="pressable tech-mono flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-medium"
                  style={{
                    borderColor: isSynced
                      ? `rgba(${serve.glowRgb}, 0.6)`
                      : "rgba(255,255,255,0.14)",
                    backgroundColor: isSynced
                      ? `rgba(${serve.glowRgb}, 0.14)`
                      : "rgba(255,255,255,0.03)",
                    color: isSynced ? "#FFFFFF" : "rgba(255,255,255,0.8)",
                  }}
                >
                  {isSynced ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5"
                        style={{ color: serve.accentHex }}
                      />
                      <span>ACTIVE IN 3D STAGE</span>
                    </>
                  ) : (
                    <>
                      <Wine
                        className="h-3.5 w-3.5"
                        style={{ color: serve.accentHex }}
                      />
                      <span>LOAD BASE SPIRIT IN 3D</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
