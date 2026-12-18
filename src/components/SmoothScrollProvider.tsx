"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useDrinkTheme } from "@/context/DrinkThemeContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __akshayScrollTo?: (target: string) => void;
  }
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { scrollRef } = useDrinkTheme();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenis.on("scroll", ScrollTrigger.update);

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    window.__akshayScrollTo = (target: string) => {
      const el = document.querySelector(target);
      if (!el) return;
      if (lenis && !reducedMotion) {
        lenis.scrollTo(el as HTMLElement, { offset: -24, duration: 1.05 });
      } else {
        el.scrollIntoView({ behavior: "auto" });
      }
    };

    const ctx = gsap.context(() => {
      // Global normalized scroll progress
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          scrollRef.current.global = self.progress;
        },
      });

      // Chapter 1 -> 2 transition
      const heroEl = document.getElementById("hero");
      if (heroEl) {
        ScrollTrigger.create({
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            scrollRef.current.heroExit = self.progress;
          },
        });
      }

      // Chapter 2: Bottle Deconstruction / Explode
      const alchemyEl = document.getElementById("alchemy");
      if (alchemyEl) {
        ScrollTrigger.create({
          trigger: alchemyEl,
          start: "top 75%",
          end: "bottom 35%",
          scrub: true,
          onUpdate: (self) => {
            // Smooth bell/ramp curve: peaks around middle-to-end of alchemy section
            const p = self.progress;
            const explode =
              p < 0.72 ? Math.min(1, p / 0.55) : Math.max(0, 1 - (p - 0.72) / 0.28);
            scrollRef.current.explode = reducedMotion ? 0 : explode;
          },
        });
      }

      // Chapter 3: Flavor Explorer camera shift
      const explorerEl = document.getElementById("explorer");
      if (explorerEl) {
        ScrollTrigger.create({
          trigger: explorerEl,
          start: "top 70%",
          end: "bottom 30%",
          scrub: true,
          onUpdate: (self) => {
            scrollRef.current.explorer = self.progress;
          },
        });
      }

      // Chapter 4: Signature Serves focus
      const servesEl = document.getElementById("serves");
      if (servesEl) {
        ScrollTrigger.create({
          trigger: servesEl,
          start: "top 75%",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            scrollRef.current.serves = self.progress;
          },
        });
      }
    });

    return () => {
      ctx.revert();
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
      }
      if (lenis) {
        lenis.destroy();
      }
      delete window.__akshayScrollTo;
    };
  }, [reducedMotion, scrollRef]);

  return <>{children}</>;
}
