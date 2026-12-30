"use client";

import { useReducedMotion } from "framer-motion";

interface BorderBeamProps {
  className?: string;
  duration?: number;
  colorFrom?: string;
  colorVia?: string;
  colorTo?: string;
  borderWidth?: number;
}

/**
 * Subtle animated light streak orbiting a rounded-2xl card border.
 * Uses pure CSS transform rotation inside a masked ring for 60fps compositing.
 */
export function BorderBeam({
  className = "",
  duration = 8,
  colorFrom = "#38bdf8",
  colorVia = "#6366f1",
  colorTo = "#a855f7",
  borderWidth = 1.5,
}: BorderBeamProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -inset-px z-20 overflow-hidden rounded-2xl ${className}`}
      style={{
        padding: `${borderWidth}px`,
        WebkitMask:
          "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
      }}
    >
      <div
        className="border-beam-spin absolute left-1/2 top-1/2 h-[220%] w-[220%] -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{
          animationDuration: `${duration}s`,
          background: `conic-gradient(from 0deg, transparent 0deg, transparent 255deg, ${colorFrom} 295deg, ${colorVia} 322deg, ${colorTo} 348deg, transparent 360deg)`,
        }}
      />
    </div>
  );
}
