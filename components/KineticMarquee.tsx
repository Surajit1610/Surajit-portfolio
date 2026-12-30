"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const MARQUEE_ITEMS = [
  "NEXT.JS",
  "TYPESCRIPT",
  "SOCKET.IO",
  "LANGCHAIN",
  "DOCKER",
  "FASTAPI",
] as const;

function wrapRange(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

function MarqueeTrack() {
  return (
    <div className="flex shrink-0 items-center gap-8 sm:gap-12 pr-8 sm:pr-12">
      {MARQUEE_ITEMS.map((item, idx) => {
        const isOutlined = idx % 2 === 1;
        const isViolet = idx % 2 === 1;
        return (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 sm:gap-12">
            <span
              className={`font-display text-[clamp(1.6rem,3.6vw,3.1rem)] font-bold tracking-[-0.025em] uppercase whitespace-nowrap select-none ${
                isOutlined
                  ? "marquee-text-outline"
                  : "text-[#F8FAFC]"
              }`}
            >
              {item}
            </span>
            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full ${
                isViolet
                  ? "bg-[#818CF8] shadow-[0_0_14px_rgba(129,140,248,0.9)]"
                  : "bg-[#38BDF8] shadow-[0_0_14px_rgba(56,189,248,0.9)]"
              }`}
            />
          </div>
        );
      })}
    </div>
  );
}

export function KineticMarquee() {
  const prefersReducedMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const directionRef = useRef<number>(-1);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 42,
    stiffness: 320,
  });

  // Velocity multiplier: idle gentle cruise, speeds up and reverses on scroll
  const velocityFactor = useTransform(smoothVelocity, [-1800, 0, 1800], [-6.5, 0, 6.5], {
    clamp: true,
  });

  // Subtle inertia skew driven by scroll speed
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [5, 0, -5], {
    clamp: true,
  });

  const x = useTransform(baseX, (v) => `${wrapRange(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;

    const dt = Math.min(delta, 50) / 1000;
    const vFactor = velocityFactor.get();

    // Update cruising direction based on user's scroll direction
    if (vFactor < -0.15) {
      directionRef.current = 1; // scrolling up moves right
    } else if (vFactor > 0.15) {
      directionRef.current = -1; // scrolling down moves left
    }

    const baseSpeed = 2.6; // % per second idle speed
    const moveBy =
      directionRef.current * baseSpeed * dt - vFactor * 2.2 * dt;

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <section
      aria-label="Core technology stack marquee"
      className="relative z-20 -my-2 sm:my-0 py-8 sm:py-12 overflow-x-clip"
    >
      {/* Subtle ambient glow spanning the tilted band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-24 bg-gradient-to-r from-[#38BDF8]/8 via-[#818CF8]/10 to-[#38BDF8]/8 blur-2xl"
      />

      {/* Tilted kinetic band */}
      <div className="relative -rotate-[1.8deg] scale-[1.03] border-y border-white/10 bg-[#0D0F18]/85 backdrop-blur-md shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
        {/* Top & bottom cyan-violet hairline accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#818CF8]/45 to-transparent"
        />

        {/* Soft edge fade masks */}
        <div className="relative overflow-hidden py-4 sm:py-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          {prefersReducedMotion ? (
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6">
              {MARQUEE_ITEMS.map((item, idx) => (
                <div key={item} className="flex items-center gap-6">
                  <span className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#F8FAFC]">
                    {item}
                  </span>
                  {idx < MARQUEE_ITEMS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#38BDF8]"
                    />
                  )}
                </div>
              ))}
            </div>
          ) : (
            <motion.div
              style={{ x, skewX }}
              className="flex w-max items-center will-change-transform"
            >
              {/* Identical duplicate tracks for seamless infinite wrap */}
              <MarqueeTrack />
              <MarqueeTrack />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
