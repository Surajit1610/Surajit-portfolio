"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Briefcase, Calendar, Globe2 } from "lucide-react";
import { EXPERIENCE } from "@/lib/data";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";
import { BorderBeam } from "./BorderBeam";
import { EASE_CINEMATIC } from "./motion/motionUtils";

export function Experience() {
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const bulletRefs = useRef<(HTMLLIElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const [railHeight, setRailHeight] = useState(0);
  const [bulletStops, setBulletStops] = useState<number[]>([]);
  const [reachedBullets, setReachedBullets] = useState<boolean[]>([]);
  const [tipPulseKey, setTipPulseKey] = useState(0);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 78%", "end 58%"],
  });

  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    restDelta: 0.001,
  });

  // GPU-composited translateY instead of animating layout `top`
  const tipY = useTransform(smoothScaleY, [0, 1], [0, railHeight]);
  const tipOpacity = useTransform(smoothScaleY, [0, 0.03, 1], [0.4, 1, 1]);

  // Measure rail height & normalized vertical positions of each bullet checkpoint
  useEffect(() => {
    const measure = () => {
      const railEl = railRef.current;
      const trackEl = trackRef.current;
      if (!railEl || !trackEl) return;

      const railRect = railEl.getBoundingClientRect();
      const trackRect = trackEl.getBoundingClientRect();
      if (railRect.height <= 0 || trackRect.height <= 0) return;

      setRailHeight(trackRect.height);

      const stops = bulletRefs.current
        .filter((el): el is HTMLLIElement => Boolean(el))
        .map((el) => {
          const r = el.getBoundingClientRect();
          const centerY = r.top + r.height * 0.45 - railRect.top;
          return Math.max(0.05, Math.min(0.98, centerY / railRect.height));
        });
      setBulletStops(stops);
    };

    measure();
    window.addEventListener("resize", measure);
    const timer = window.setTimeout(measure, 350);
    return () => {
      window.removeEventListener("resize", measure);
      window.clearTimeout(timer);
    };
  }, []);

  // Trigger glow/pulse when the scrolling rail tip crosses each bullet checkpoint
  useMotionValueEvent(smoothScaleY, "change", (latest) => {
    if (bulletStops.length === 0) return;
    setReachedBullets((prev) => {
      let crossedNew = false;
      const next = bulletStops.map((stop, idx) => {
        const hit = latest >= stop - 0.02;
        if (hit && !prev[idx]) crossedNew = true;
        return hit;
      });
      if (crossedNew) {
        setTipPulseKey((k) => k + 1);
      }
      if (
        prev.length === next.length &&
        prev.every((val, i) => val === next[i])
      ) {
        return prev;
      }
      return next;
    });
  });

  // Track global flat index across experience items
  let globalBulletIdx = 0;

  return (
    <section id="experience" className="relative py-20 md:py-28">
      {/* Subtle alternating ambient glows (cyan + violet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 -left-24 h-80 w-80 rounded-full bg-[#38BDF8] blur-[120px] opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -right-20 h-96 w-96 rounded-full bg-[#A855F7] blur-[120px] opacity-15"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          label="Experience"
          title="Work & Internship"
          subtitle="Hands-on engineering experience across full-stack web applications and real-time communication."
        />

        <div ref={railRef} className="relative pl-8 sm:pl-12">
          {/* Base rail track */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] rounded-full bg-white/10"
          />

          {/* Dynamic scroll-drawn glowing rail + pulsing cyan tip node */}
          <div
            ref={trackRef}
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px]"
          >
            <motion.div
              style={{
                scaleY: prefersReducedMotion ? 1 : smoothScaleY,
                transformOrigin: "top center",
              }}
              className="h-full w-full rounded-full bg-gradient-to-b from-[#38BDF8] via-[#818CF8] to-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.75)] will-change-transform"
            />

            {/* Traveling glowing cyan tip node (strictly GPU transform + opacity) */}
            {!prefersReducedMotion && (
              <motion.div
                style={{
                  y: tipY,
                  opacity: tipOpacity,
                }}
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
              >
                {/* Checkpoint burst ripple triggered when reaching each bullet */}
                <motion.span
                  key={tipPulseKey}
                  initial={{ scale: 0.7, opacity: 0.9 }}
                  animate={{ scale: 2.8, opacity: 0 }}
                  transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
                  className="absolute inset-0 rounded-full bg-[#38BDF8] will-change-transform"
                />
                <span className="relative block h-3.5 w-3.5 rounded-full border-2 border-[#F8FAFC] bg-[#38BDF8] shadow-[0_0_22px_rgba(56,189,248,0.95),0_0_38px_rgba(129,140,248,0.65)]" />
              </motion.div>
            )}
          </div>

          <div className="space-y-8">
            {EXPERIENCE.map((item) => (
              <motion.div
                key={`${item.company}-${item.dates}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, ease: EASE_CINEMATIC }}
                className="relative"
              >
                {/* Glowing node pinned to rail beside company header */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] sm:-left-[39px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#38BDF8]/70 bg-[#070913] shadow-[0_0_18px_rgba(56,189,248,0.6)]"
                >
                  <span className="relative h-1.5 w-1.5 rounded-full bg-[#38BDF8] pulse-dot" />
                </span>

                {/* Horizontal curtain unfold emerging out from the timeline */}
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { clipPath: "inset(0 0% 0 0 round 1rem)" }
                      : { clipPath: "inset(0 100% 0 0 round 1rem)", opacity: 0.85 }
                  }
                  whileInView={{
                    clipPath: "inset(0 0% 0 0 round 1rem)",
                    opacity: 1,
                  }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.1,
                    ease: EASE_CINEMATIC,
                  }}
                  className="relative rounded-2xl will-change-[clip-path,opacity]"
                >
                  <BorderBeam
                    duration={8.5}
                    colorFrom="#38BDF8"
                    colorVia="#6366F1"
                    colorTo="#A855F7"
                  />
                  <SpotlightCard tiltStrength={2.4} className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 border-b border-white/10">
                    <div>
                      <div className="inline-flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{item.company}</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F8FAFC]">
                        {item.role}
                      </h3>
                    </div>

                    <div className="flex flex-col sm:items-end gap-2 shrink-0">
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-3 py-1 font-mono text-xs text-[#38BDF8]">
                        <Calendar className="h-3 w-3" />
                        <span>{item.dates}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8]">
                        <Globe2 className="h-3.5 w-3.5 text-[#475569]" />
                        <span>{item.mode}</span>
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {item.highlights.map((point) => {
                      const idx = globalBulletIdx++;
                      const reached =
                        prefersReducedMotion || Boolean(reachedBullets[idx]);
                      return (
                        <li
                          key={point}
                          ref={(el) => {
                            bulletRefs.current[idx] = el;
                          }}
                          className="relative flex items-start gap-3 text-[15px] leading-relaxed text-[#94A3B8]"
                        >
                          {/* GPU-composited layered checkpoint dot (opacity + scale only) */}
                          <span
                            aria-hidden="true"
                            className="relative mt-2.5 h-1.5 w-1.5 shrink-0"
                          >
                            <span className="absolute inset-0 rounded-full bg-[#475569]" />
                            <motion.span
                              initial={false}
                              animate={{
                                opacity: reached ? 1 : 0,
                                scale: reached ? [1, 1.55, 1] : 0.7,
                              }}
                              transition={{
                                duration: 0.45,
                                ease: EASE_CINEMATIC,
                              }}
                              className="absolute inset-0 rounded-full bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.9)] will-change-transform"
                            />
                          </span>
                          <span
                            className={`transition-colors duration-300 ${
                              reached ? "text-[#F8FAFC]/90" : "text-[#94A3B8]"
                            }`}
                          >
                            {point}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Frontend UI", "Backend APIs", "WebSockets", "Socket.io"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </SpotlightCard>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
