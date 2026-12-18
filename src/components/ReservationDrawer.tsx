"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { DRINKS } from "@/data/drinks";
import { useDrinkTheme } from "@/context/DrinkThemeContext";

export function ReservationDrawer() {
  const {
    activeDrink,
    selectDrink,
    reservationOpen,
    setReservationOpen,
  } = useDrinkTheme();

  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Tokyo / Ginza Room");
  const [submitted, setSubmitted] = useState(false);

  // Escape key closes cleanly (interruptible)
  useEffect(() => {
    if (!reservationOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setReservationOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reservationOpen, setReservationOpen]);

  const handleClose = () => {
    setReservationOpen(false);
    window.setTimeout(() => setSubmitted(false), 240);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="allocation-title"
      aria-hidden={!reservationOpen}
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
      style={{
        pointerEvents: reservationOpen ? "auto" : "none",
      }}
    >
      {/* Dimming Scrim */}
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-200"
        style={{
          opacity: reservationOpen ? 1 : 0,
        }}
      />

      {/* Centered Modal on Desktop / Bottom Sheet on Mobile */}
      <div
        className="glass-panel relative w-full max-w-lg rounded-t-3xl p-6 sm:rounded-3xl sm:p-8"
        style={{
          paddingBottom: "max(24px, env(safe-area-inset-bottom))",
          opacity: reservationOpen ? 1 : 0,
          transform: reservationOpen
            ? "translateY(0) scale(1)"
            : "translateY(16px) scale(0.96)",
          transition:
            "transform 260ms var(--ease-drawer), opacity 200ms var(--ease-out)",
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span
              className="tech-mono text-[10px] font-semibold uppercase"
              style={{ color: activeDrink.accentHex }}
            >
              BATCH ALLOCATION // {activeDrink.batch}
            </span>
            <h2
              id="allocation-title"
              className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold text-white"
            >
              RESERVE PRIVATE DROP
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close allocation drawer"
            className="pressable glass-pill flex h-9 w-9 items-center justify-center rounded-full text-white/75 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
            <CheckCircle2
              className="mx-auto h-10 w-10"
              style={{ color: activeDrink.accentHex }}
            />
            <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-white">
              ALLOCATION LOGGED
            </h3>
            <p className="mt-2 text-sm text-[#A7ACC2]">
              {activeDrink.name} ({activeDrink.volume}) queued for{" "}
              <span className="text-white">{email}</span> via {city}.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="pressable mt-6 rounded-full px-6 py-2.5 text-xs font-semibold text-[#07070B]"
              style={{ backgroundColor: activeDrink.accentHex }}
            >
              RETURN TO SHOWCASE
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Edition quick-selector */}
            <div>
              <label className="tech-mono mb-2 block text-[10px] text-white/55">
                SELECT EDITION
              </label>
              <div className="grid grid-cols-2 gap-2">
                {DRINKS.map((drink) => {
                  const selected = drink.id === activeDrink.id;
                  return (
                    <button
                      key={drink.id}
                      type="button"
                      onClick={() => selectDrink(drink.id)}
                      className="pressable flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs"
                      style={{
                        borderColor: selected
                          ? `rgba(${drink.glowRgb}, 0.65)`
                          : "rgba(255,255,255,0.1)",
                        backgroundColor: selected
                          ? `rgba(${drink.glowRgb}, 0.14)`
                          : "rgba(255,255,255,0.02)",
                      }}
                    >
                      <span className="font-semibold text-white">
                        {drink.shortName}
                      </span>
                      <span className="tech-mono text-white/70">
                        {drink.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="alloc-room"
                className="tech-mono mb-1.5 block text-[10px] text-white/55"
              >
                TASTING ROOM / FULFILLMENT HUB
              </label>
              <select
                id="alloc-room"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0D0D14] px-3.5 py-2.5 text-base text-white focus:border-white/40 focus:outline-none"
              >
                <option>Tokyo / Ginza Room</option>
                <option>London / Shoreditch Vault</option>
                <option>New York / Tribeca Studio</option>
                <option>Direct Courier Allocation</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="alloc-email"
                className="tech-mono mb-1.5 block text-[10px] text-white/55"
              >
                CONCIERGE EMAIL
              </label>
              <input
                id="alloc-email"
                type="email"
                required
                placeholder="collector@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0D0D14] px-3.5 py-2.5 text-base text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="pressable hover-lift mt-2 w-full rounded-full py-3 text-sm font-semibold text-[#07070B]"
              style={{
                backgroundColor: activeDrink.accentHex,
                boxShadow: `0 12px 30px -10px rgba(${activeDrink.glowRgb}, 0.6)`,
              }}
            >
              REQUEST ALLOCATION · {activeDrink.price}
            </button>

            <p className="tech-mono text-center text-[10px] text-white/40">
              21+ LEGAL DRINKING AGE ONLY · SMALL BATCH RELEASE
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
