"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { SPRING_MAGNETIC, useCanUsePointerMotion } from "./motion/motionUtils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  innerStrength?: number;
  wrapperClassName?: string;
}

/**
 * Wraps any CTA button or link to pull smoothly toward the cursor on desktop.
 * Automatically disables cursor magnetics on touch devices / reduced motion
 * while preserving crisp tactile tap feedback.
 */
export function MagneticButton({
  children,
  className = "",
  strength = 14,
  innerStrength = 0.35,
  wrapperClassName = "inline-flex",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const canUsePointer = useCanUsePointerMotion();
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, SPRING_MAGNETIC);
  const springY = useSpring(y, SPRING_MAGNETIC);

  const innerX = useMotionValue(0);
  const innerY = useMotionValue(0);
  const springInnerX = useSpring(innerX, SPRING_MAGNETIC);
  const springInnerY = useSpring(innerY, SPRING_MAGNETIC);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canUsePointer) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const clampedX = Math.max(-1, Math.min(1, relX));
    const clampedY = Math.max(-1, Math.min(1, relY));

    x.set(clampedX * strength);
    y.set(clampedY * strength);
    innerX.set(clampedX * strength * innerStrength);
    innerY.set(clampedY * strength * innerStrength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    innerX.set(0);
    innerY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      style={canUsePointer ? { x: springX, y: springY } : undefined}
      className={`${wrapperClassName} ${className} will-change-transform`}
    >
      <motion.div
        style={canUsePointer ? { x: springInnerX, y: springInnerY } : undefined}
        className="inline-flex w-full items-center justify-center"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
