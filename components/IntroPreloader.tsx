"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_CINEMATIC } from "./motion/motionUtils";

const STORAGE_KEY = "sm-portfolio-intro-seen";

export function IntroPreloader() {
  const [phase, setPhase] = useState<"hidden" | "loading" | "splitting" | "done">(
    "hidden"
  );
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadySeen = window.sessionStorage.getItem(STORAGE_KEY) === "1";

    if (prefersReduced || alreadySeen) {
      setPhase("done");
      return;
    }

    window.sessionStorage.setItem(STORAGE_KEY, "1");
    setPhase("loading");

    const duration = 1150; // ~1.15s crisp count 0 -> 100
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth cubic ease-out count curve
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        // Brief hold at 100% before crisp clip-path split reveal
        window.setTimeout(() => {
          setPhase("splitting");
          window.setTimeout(() => {
            setPhase("done");
          }, 760);
        }, 110);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (phase === "hidden" || phase === "done") return null;

  const isSplitting = phase === "splitting";

  return (
    <AnimatePresence>
      <div
        aria-hidden={isSplitting}
        aria-label="Loading portfolio"
        role="status"
        className={`fixed inset-0 z-[100] ${
          isSplitting ? "pointer-events-none" : "pointer-events-auto"
        }`}
      >
        {/* Top shutter half — splits upward via clip-path */}
        <motion.div
          initial={{ clipPath: "inset(0% 0% 50% 0%)" }}
          animate={
            isSplitting
              ? { clipPath: "inset(0% 0% 100% 0%)" }
              : { clipPath: "inset(0% 0% 50% 0%)" }
          }
          transition={{ duration: 0.72, ease: EASE_CINEMATIC }}
          className="fixed inset-0 bg-[#070913] will-change-[clip-path]"
        >
          <div className="pointer-events-none absolute inset-0 obsidian-grid opacity-55" />
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-40 bg-gradient-to-r from-[#38BDF8]/10 via-[#6366F1]/14 to-[#A855F7]/10 blur-3xl" />
        </motion.div>

        {/* Bottom shutter half — splits downward via clip-path */}
        <motion.div
          initial={{ clipPath: "inset(50% 0% 0% 0%)" }}
          animate={
            isSplitting
              ? { clipPath: "inset(100% 0% 0% 0%)" }
              : { clipPath: "inset(50% 0% 0% 0%)" }
          }
          transition={{ duration: 0.72, ease: EASE_CINEMATIC }}
          className="fixed inset-0 bg-[#070913] will-change-[clip-path]"
        >
          <div className="pointer-events-none absolute inset-0 obsidian-grid opacity-55" />
        </motion.div>

        {/* Horizontal cyan seam hairline along the split axis */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0.9 }}
          animate={
            isSplitting
              ? { scaleX: 1, opacity: 0 }
              : { scaleX: progress / 100, opacity: 1 }
          }
          transition={
            isSplitting
              ? { duration: 0.45, ease: EASE_CINEMATIC }
              : { duration: 0.08, ease: "linear" }
          }
          className="fixed top-1/2 left-0 right-0 z-10 h-px -translate-y-1/2 origin-left bg-gradient-to-r from-[#38BDF8] via-[#7DD3FC] to-[#818CF8] shadow-[0_0_20px_rgba(56,189,248,0.85)]"
        />

        {/* Center monogram & percentage counter */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={
            isSplitting
              ? { opacity: 0, scale: 0.94, y: -12 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={{ duration: 0.34, ease: EASE_CINEMATIC }}
          className="fixed inset-0 z-20 flex flex-col items-center justify-center gap-7 px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_CINEMATIC }}
            className="flex flex-col items-center"
          >
            <span className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-[#F8FAFC] select-none">
              SM<span className="text-[#38BDF8]">.</span>
            </span>
          </motion.div>

          {/* Sweeping cyan progress track + numeric readout */}
          <div className="w-48 sm:w-56 space-y-2.5">
            <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                style={{ transform: `scaleX(${progress / 100})` }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#38BDF8] to-[#818CF8] shadow-[0_0_14px_rgba(56,189,248,0.85)] will-change-transform"
              />
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]">
              <span className="text-[#475569]">Initializing</span>
              <span className="tabular-nums text-[#38BDF8] font-medium">
                {String(progress).padStart(3, "0")}%
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
