"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { DRINKS, DrinkId, DrinkSpec } from "@/data/drinks";

export interface ScrollState {
  /** Normalized 0..1 progress across the entire showcase */
  global: number;
  /** 0..1 progress leaving the Hero into Deconstruction */
  heroExit: number;
  /** 0..1 explosion progress in the Alchemy / Deconstruction chapter */
  explode: number;
  /** 0..1 focus in the Flavor Explorer chapter */
  explorer: number;
  /** 0..1 focus in Signature Serves */
  serves: number;
}

interface DrinkThemeContextValue {
  activeDrink: DrinkSpec;
  activeDrinkId: DrinkId;
  selectDrink: (id: DrinkId) => void;
  isSwitching: boolean;
  scrollRef: React.MutableRefObject<ScrollState>;
  reservationOpen: boolean;
  setReservationOpen: (open: boolean) => void;
  sceneReady: boolean;
  setSceneReady: (ready: boolean) => void;
  resetTrigger: number;
  triggerResetPose: () => void;
}

const DrinkThemeContext = createContext<DrinkThemeContextValue | null>(null);

export function DrinkThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeDrinkId, setActiveDrinkId] = useState<DrinkId>("yuzu");
  const [isSwitching, setIsSwitching] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const switchTimerRef = useRef<number | null>(null);

  const scrollRef = useRef<ScrollState>({
    global: 0,
    heroExit: 0,
    explode: 0,
    explorer: 0,
    serves: 0,
  });

  const activeDrink = useMemo(
    () => DRINKS.find((d) => d.id === activeDrinkId) ?? DRINKS[0],
    [activeDrinkId]
  );

  // Sync global CSS theme tokens discretely on drink selection (never per-frame)
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", activeDrink.accentHex);
    root.style.setProperty("--accent-secondary", activeDrink.secondaryHex);
    root.style.setProperty("--accent-rgb", activeDrink.glowRgb);
    root.style.setProperty("--accent-secondary-rgb", activeDrink.secondaryRgb);
  }, [activeDrink]);

  // Interruptible drink switcher: clears pending blur timer immediately on rapid clicks
  const selectDrink = useCallback(
    (id: DrinkId) => {
      if (id === activeDrinkId) return;
      if (switchTimerRef.current !== null) {
        window.clearTimeout(switchTimerRef.current);
      }
      setIsSwitching(true);
      setActiveDrinkId(id);
      switchTimerRef.current = window.setTimeout(() => {
        setIsSwitching(false);
        switchTimerRef.current = null;
      }, 150);
    },
    [activeDrinkId]
  );

  useEffect(() => {
    return () => {
      if (switchTimerRef.current !== null) {
        window.clearTimeout(switchTimerRef.current);
      }
    };
  }, []);

  const triggerResetPose = useCallback(() => {
    setResetTrigger((prev) => prev + 1);
  }, []);

  const value = useMemo(
    () => ({
      activeDrink,
      activeDrinkId,
      selectDrink,
      isSwitching,
      scrollRef,
      reservationOpen,
      setReservationOpen,
      sceneReady,
      setSceneReady,
      resetTrigger,
      triggerResetPose,
    }),
    [
      activeDrink,
      activeDrinkId,
      selectDrink,
      isSwitching,
      reservationOpen,
      sceneReady,
      resetTrigger,
      triggerResetPose,
    ]
  );

  return (
    <DrinkThemeContext.Provider value={value}>
      {children}
    </DrinkThemeContext.Provider>
  );
}

export function useDrinkTheme() {
  const ctx = useContext(DrinkThemeContext);
  if (!ctx) {
    throw new Error("useDrinkTheme must be used inside DrinkThemeProvider");
  }
  return ctx;
}
