"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE_CINEMATIC, useCanUsePointerMotion } from "./motion/motionUtils";

type CursorVariant = "default" | "interactive" | "project" | "text";

/**
 * Desktop-only fluid cursor using strictly GPU-composited properties (transform, opacity).
 * Three independent layers avoid animating width/height/background/border/box-shadow.
 */
export function CustomCursor() {
  const canUsePointer = useCanUsePointerMotion();
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Tight crisp spring for tiny cyan center dot
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 42, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 42, mass: 0.2 });

  // Delayed weighted outer ring / project pill spring
  const ringX = useSpring(mouseX, { stiffness: 240, damping: 24, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 240, damping: 24, mass: 0.55 });

  useEffect(() => {
    if (!canUsePointer) return;

    document.documentElement.classList.add("has-custom-cursor");

    const resolveVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return "default";
      if (target.closest("input, textarea, [contenteditable='true']")) {
        return "text";
      }
      if (target.closest('[data-cursor="project"]')) {
        return "project";
      }
      if (
        target.closest(
          'a, button, [role="tab"], [role="button"], [data-cursor="interactive"]'
        )
      ) {
        return "interactive";
      }
      return "default";
    };

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      setVariant(resolveVariant(e.target));
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleScroll = () => {
      const el = document.elementFromPoint(mouseX.get(), mouseY.get());
      if (el) setVariant(resolveVariant(el));
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [canUsePointer, mouseX, mouseY]);

  if (!canUsePointer) return null;

  const isProject = variant === "project";
  const isInteractive = variant === "interactive";
  const isText = variant === "text";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* Layer 1: Default outer glass ring (transform + opacity only) */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        initial={false}
        animate={{
          opacity: visible && !isText && !isProject && !isInteractive ? 1 : 0,
          scale: pressed ? 0.85 : 1,
        }}
        transition={{ duration: 0.2, ease: EASE_CINEMATIC }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-9 w-9 rounded-full border border-[#F8FAFC]/30 bg-white/[0.03] backdrop-blur-[2px] will-change-transform"
      />

      {/* Layer 2: Expanded interactive blended ring (transform + opacity only) */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        initial={false}
        animate={{
          opacity: visible && isInteractive ? 1 : 0,
          scale: isInteractive ? (pressed ? 0.88 : 1) : 0.6,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26, mass: 0.45 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-14 w-14 rounded-full border border-[#38BDF8]/70 bg-[#F8FAFC]/18 mix-blend-difference shadow-[0_0_24px_rgba(56,189,248,0.22)] will-change-transform"
      />

      {/* Layer 3: Project card "OPEN ↗" pill (transform + opacity only) */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        initial={false}
        animate={{
          opacity: visible && isProject ? 1 : 0,
          scale: isProject ? (pressed ? 0.92 : 1) : 0.55,
        }}
        transition={{ type: "spring", stiffness: 340, damping: 26, mass: 0.45 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 inline-flex h-[34px] w-[96px] items-center justify-center gap-1 rounded-full bg-[#38BDF8] border border-[#F8FAFC]/25 font-mono text-[11px] font-bold tracking-[0.12em] text-[#090A0F] shadow-[0_12px_34px_rgba(56,189,248,0.45)] whitespace-nowrap will-change-transform"
      >
        <span>OPEN</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </motion.div>

      {/* Layer 4: Tiny crisp cyan center dot (transform + opacity only) */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        initial={false}
        animate={{
          opacity: visible && !isProject && !isText ? 1 : 0,
          scale: pressed ? 1.6 : isInteractive ? 0.5 : 1,
        }}
        transition={{ duration: 0.16, ease: EASE_CINEMATIC }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.95)] will-change-transform"
      />
    </div>
  );
}
