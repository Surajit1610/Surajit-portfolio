"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { SPRING_TILT, useCanUsePointerMotion } from "./motion/motionUtils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  borderGlowColor?: string;
  tiltStrength?: number;
  interactiveTap?: boolean;
  borderHoverClassName?: string;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(56, 189, 248, 0.14)",
  borderGlowColor = "rgba(56, 189, 248, 0.55)",
  tiltStrength = 4.5,
  interactiveTap = false,
  borderHoverClassName = "hover:border-sky-400/40",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const canUsePointer = useCanUsePointerMotion();
  const prefersReducedMotion = useReducedMotion();

  // Normalized [-0.5, 0.5] pointer coords for 3D tilt (zero React re-renders)
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  // Pixel coords for radial spotlight & crisp border glow
  const spotX = useMotionValue(-999);
  const spotY = useMotionValue(-999);
  const glowOpacity = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(normY, [-0.5, 0.5], [tiltStrength, -tiltStrength]),
    SPRING_TILT
  );
  const rotateY = useSpring(
    useTransform(normX, [-0.5, 0.5], [-tiltStrength, tiltStrength]),
    SPRING_TILT
  );
  const smoothOpacity = useSpring(glowOpacity, { stiffness: 260, damping: 28 });

  const borderGradient = useMotionTemplate`radial-gradient(280px circle at ${spotX}px ${spotY}px, ${borderGlowColor}, transparent 68%)`;
  const innerGradient = useMotionTemplate`radial-gradient(420px circle at ${spotX}px ${spotY}px, ${spotlightColor}, transparent 62%)`;
  const sheenGradient = useMotionTemplate`radial-gradient(260px circle at ${spotX}px ${spotY}px, rgba(248, 250, 252, 0.06), transparent 60%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canUsePointer) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    spotX.set(localX);
    spotY.set(localY);
    normX.set(localX / rect.width - 0.5);
    normY.set(localY / rect.height - 0.5);
  };

  const handleMouseEnter = () => {
    if (!canUsePointer) return;
    glowOpacity.set(1);
  };

  const handleMouseLeave = () => {
    normX.set(0);
    normY.set(0);
    glowOpacity.set(0);
  };

  return (
    <div className="[perspective:1100px] h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        whileTap={
          interactiveTap && !prefersReducedMotion ? { scale: 0.97 } : undefined
        }
        style={
          canUsePointer && tiltStrength > 0
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className={`group relative overflow-hidden rounded-2xl bg-[#0F172A]/65 backdrop-blur-xl border border-white/10 ${borderHoverClassName} shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-colors duration-300 will-change-transform ${className}`}
      >
        {/* Soft inner top specular highlight hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />

        {/* Crisp radial border spotlight mask */}
        {canUsePointer && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-2xl"
            style={{
              opacity: smoothOpacity,
              background: borderGradient,
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              padding: "1px",
            }}
          />
        )}

        {/* Soft inner surface glow */}
        {canUsePointer && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{
              opacity: smoothOpacity,
              background: innerGradient,
            }}
          />
        )}

        {/* Subtle specular light sheen */}
        {canUsePointer && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{
              opacity: smoothOpacity,
              background: sheenGradient,
            }}
          />
        )}

        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}
