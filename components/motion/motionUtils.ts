"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

export const SPRING_MAGNETIC = {
  stiffness: 260,
  damping: 18,
  mass: 0.45,
} as const;

export const SPRING_TILT = {
  stiffness: 190,
  damping: 22,
  mass: 0.55,
} as const;

/**
 * Returns true only on devices with a fine hover pointer (mouse/trackpad)
 * when the user has not requested reduced motion.
 */
export function useCanUsePointerMotion(): boolean {
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return finePointer && !prefersReducedMotion;
}
