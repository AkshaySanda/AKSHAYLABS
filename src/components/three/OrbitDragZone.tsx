"use client";

import React, { useRef } from "react";
import { RotateCcw } from "lucide-react";
import { useDrinkTheme } from "@/context/DrinkThemeContext";

interface OrbitDragZoneProps {
  dragEulerRef: React.MutableRefObject<{
    yaw: number;
    pitch: number;
    velYaw: number;
    velPitch: number;
    isDragging: boolean;
  }>;
  className?: string;
  label?: string;
}

export function OrbitDragZone({
  dragEulerRef,
  className = "",
  label = "DRAG TO ROTATE 360°",
}: OrbitDragZoneProps) {
  const { activeDrink, triggerResetPose } = useDrinkTheme();
  const zoneRef = useRef<HTMLDivElement>(null);
  const pointerState = useRef<{
    id: number | null;
    lastX: number;
    lastY: number;
    lastTime: number;
    pointerType: string;
    startX: number;
    startY: number;
    lockedAxis: "none" | "orbit" | "scroll";
  }>({
    id: null,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    pointerType: "mouse",
    startX: 0,
    startY: 0,
    lockedAxis: "none",
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if ((e.target as HTMLElement).closest("button, a, input")) return;

    const el = zoneRef.current;
    if (!el) return;

    // On mouse, capture immediately; on touch, wait for axis hysteresis (8px)
    if (e.pointerType !== "touch") {
      el.setPointerCapture(e.pointerId);
      dragEulerRef.current.isDragging = true;
    }

    pointerState.current = {
      id: e.pointerId,
      lastX: e.clientX,
      lastY: e.clientY,
      lastTime: performance.now(),
      pointerType: e.pointerType,
      startX: e.clientX,
      startY: e.clientY,
      lockedAxis: e.pointerType === "touch" ? "none" : "orbit",
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = pointerState.current;
    if (st.id !== e.pointerId) return;

    if (st.lockedAxis === "scroll") return;

    if (st.lockedAxis === "none") {
      const dxTotal = Math.abs(e.clientX - st.startX);
      const dyTotal = Math.abs(e.clientY - st.startY);
      if (dxTotal < 8 && dyTotal < 8) return;
      if (dyTotal > dxTotal) {
        st.lockedAxis = "scroll";
        return;
      }
      st.lockedAxis = "orbit";
      zoneRef.current?.setPointerCapture(e.pointerId);
      dragEulerRef.current.isDragging = true;
    }

    const now = performance.now();
    const dt = Math.max(0.004, (now - st.lastTime) / 1000);
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;

    const scale = 0.0095;
    const dYaw = dx * scale;
    const dPitch = dy * scale * 0.55;

    dragEulerRef.current.yaw += dYaw;
    dragEulerRef.current.pitch = Math.max(
      -0.45,
      Math.min(0.45, dragEulerRef.current.pitch + dPitch)
    );

    // Smooth release velocity for momentum handoff
    dragEulerRef.current.velYaw = Math.max(-14, Math.min(14, dYaw / dt));
    dragEulerRef.current.velPitch = Math.max(-6, Math.min(6, dPitch / dt));

    st.lastX = e.clientX;
    st.lastY = e.clientY;
    st.lastTime = now;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerState.current.id !== e.pointerId) return;
    pointerState.current.id = null;
    pointerState.current.lockedAxis = "none";
    dragEulerRef.current.isDragging = false;
    if (zoneRef.current?.hasPointerCapture(e.pointerId)) {
      zoneRef.current.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 0.22;
    if (e.key === "ArrowLeft") {
      dragEulerRef.current.yaw -= step;
      e.preventDefault();
    } else if (e.key === "ArrowRight") {
      dragEulerRef.current.yaw += step;
      e.preventDefault();
    } else if (e.key === "ArrowUp") {
      dragEulerRef.current.pitch = Math.max(
        -0.45,
        dragEulerRef.current.pitch - 0.12
      );
      e.preventDefault();
    } else if (e.key === "ArrowDown") {
      dragEulerRef.current.pitch = Math.min(
        0.45,
        dragEulerRef.current.pitch + 0.12
      );
      e.preventDefault();
    } else if (e.key === "Home") {
      triggerResetPose();
      e.preventDefault();
    }
  };

  return (
    <div
      ref={zoneRef}
      role="region"
      aria-label="Interactive 3D bottle inspection stage. Drag horizontally or use arrow keys to rotate, Home to reset."
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      onKeyDown={handleKeyDown}
      className={`group relative cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 rounded-3xl ${className}`}
      style={{ touchAction: "pan-y" }}
    >
      <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap">
        <span className="glass-pill tech-mono inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] uppercase text-white/80">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: activeDrink.accentHex,
              boxShadow: `0 0 10px ${activeDrink.accentHex}`,
            }}
          />
          {label}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerResetPose();
          }}
          className="pointer-events-auto glass-pill pressable tech-mono inline-flex h-7 w-7 items-center justify-center rounded-full text-white/75 hover:text-white"
          title="Reset 3D angle (Home)"
          aria-label="Reset 3D bottle angle"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
