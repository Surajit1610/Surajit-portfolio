"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, Mail, Sparkles, Terminal } from "lucide-react";
import { ROLES } from "@/lib/data";
import { MagneticButton } from "./MagneticButton";
import { TextScramble } from "./TextScramble";
import {
  EASE_CINEMATIC,
  SPRING_TILT,
  useCanUsePointerMotion,
} from "./motion/motionUtils";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const canUsePointer = useCanUsePointerMotion();
  const heroRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  // Scroll-linked parallax depth across Hero exit
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  // Text fades out and translates upward faster than portrait
  const textY = useTransform(smoothProgress, [0, 1], [0, -76]);
  const textOpacity = useTransform(smoothProgress, [0, 0.72], [1, 0]);

  // Portrait scales up slightly (1 -> 1.08) and drifts down slower for depth
  const portraitScale = useTransform(smoothProgress, [0, 1], [1, 1.08]);
  const portraitY = useTransform(smoothProgress, [0, 1], [0, 68]);

  // Differential Z-plane drift for floating badges
  const badgeTopY = useTransform(smoothProgress, [0, 1], [0, 42]);
  const badgeBottomY = useTransform(smoothProgress, [0, 1], [0, 22]);

  // Ambient grid drifts gently for multi-layer depth
  const gridY = useTransform(smoothProgress, [0, 1], [0, 48]);

  // Mouse-tracking 3D tilt motion values for portrait frame (desktop only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-6.5, 6.5]),
    SPRING_TILT
  );
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [6.5, -6.5]),
    SPRING_TILT
  );

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const handleFrameMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canUsePointer) return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleFrameLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-[100svh] flex items-center pt-24 pb-16 md:pt-28 md:pb-24 overflow-hidden"
    >
      {/* Ambient studio grid with subtle scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: gridY }}
        className="pointer-events-none absolute inset-0 obsidian-grid will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[8%] h-[460px] w-[460px] rounded-full bg-[#818CF8]/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[28%] left-[-6%] h-[360px] w-[360px] rounded-full bg-[#38BDF8]/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column — 60% (7 / 12 cols) */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: textY, opacity: textOpacity }
            }
            className="lg:col-span-7 flex flex-col items-start will-change-transform"
          >
            {/* Status pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#38BDF8]/25 bg-[#11131C]/75 px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="relative h-2 w-2 rounded-full bg-[#38BDF8] pulse-dot" />
              <span className="font-mono text-[11px] sm:text-xs tracking-wide text-[#F8FAFC]/90">
                Available for Internships &amp; Full-Stack Roles
              </span>
            </motion.div>

            {/* Section index */}
            <div className="mb-2 overflow-hidden">
              <motion.div
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE_CINEMATIC }}
                className="font-mono text-xs uppercase tracking-[0.22em] text-[#64748B]"
              >
                <span className="font-semibold bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  01 /
                </span>{" "}
                <TextScramble text="Portfolio" duration={520} delay={160} />
              </motion.div>
            </div>

            {/* Staggered masked H1 display name */}
            <h1 className="font-display text-[clamp(2.85rem,7.2vw,5.4rem)] font-bold tracking-[-0.04em] leading-[0.98] text-[#F8FAFC]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block will-change-transform"
                  initial={prefersReducedMotion ? { y: 0 } : { y: "108%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.12,
                    ease: EASE_CINEMATIC,
                  }}
                >
                  Surajit
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC] to-[#94A3B8] bg-clip-text text-transparent will-change-transform"
                  initial={prefersReducedMotion ? { y: 0 } : { y: "108%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.22,
                    ease: EASE_CINEMATIC,
                  }}
                >
                  Mondal
                  <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    .
                  </span>
                </motion.span>
              </span>
            </h1>

            {/* Masked role switcher — crisp vertical wipe with no empty opacity gap */}
            <div
              className="mt-4 h-8 sm:h-9 overflow-hidden flex items-center"
              aria-live="polite"
            >
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { y: 0, opacity: 1 }
                    : { y: "110%", opacity: 0 }
                }
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.65,
                  delay: 0.34,
                  ease: EASE_CINEMATIC,
                }}
                className="relative flex h-full items-center"
              >
                <span
                  className="mr-2 font-mono text-sm sm:text-base font-medium text-[#475569]"
                  aria-hidden="true"
                >
                  &gt;
                </span>
                <div className="relative h-full overflow-hidden flex items-center min-w-[260px] sm:min-w-[340px]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.p
                      key={ROLES[roleIndex]}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, y: 0 }
                          : { y: "105%", opacity: 0.9 }
                      }
                      animate={{ y: "0%", opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0, y: 0 }
                          : { y: "-105%", opacity: 0.2 }
                      }
                      transition={{ duration: 0.48, ease: EASE_CINEMATIC }}
                      className="font-mono text-sm sm:text-base font-medium text-[#38BDF8] whitespace-nowrap will-change-transform"
                    >
                      <TextScramble
                        text={ROLES[roleIndex]}
                        triggerOnView={false}
                        duration={480}
                      />
                    </motion.p>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            {/* Short bio */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.44, ease: EASE_CINEMATIC }}
              className="mt-5 max-w-xl text-[15px] sm:text-base text-[#94A3B8] leading-[1.72]"
            >
              Skilled in Next.js, TypeScript, React, Node.js, and real-time
              systems. Building end-to-end web applications, integrating payment
              and logistics APIs, and engineering scalable full-stack
              architectures.
            </motion.p>

            {/* Magnetic Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.54, ease: EASE_CINEMATIC }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton strength={14} innerStrength={0.35}>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#090A0F] shadow-[0_0_28px_rgba(56,189,248,0.28)] transition-all duration-300 hover:bg-[#7DD3FC] hover:shadow-[0_0_38px_rgba(56,189,248,0.48)]"
                >
                  <span>Explore Work</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </MagneticButton>

              <MagneticButton strength={12} innerStrength={0.3}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#11131C]/50 px-6 py-3 text-sm font-medium text-[#F8FAFC] backdrop-blur-md transition-colors duration-300 hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Contact Me</span>
                </a>
              </MagneticButton>
            </motion.div>

            {/* Subtle key role markers */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.66, ease: EASE_CINEMATIC }}
              className="mt-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#475569]"
            >
              <span className="h-px w-8 bg-white/15" aria-hidden="true" />
              <span>West Bengal, India · MCA @ Adamas University</span>
            </motion.div>
          </motion.div>

          {/* Right column — 40% (5 / 12 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 26 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: EASE_CINEMATIC }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            {/* Outer scroll-linked parallax wrapper */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { y: portraitY, scale: portraitScale }
              }
              className="relative w-full max-w-[330px] sm:max-w-[370px] lg:max-w-[390px] will-change-transform"
            >
              <div
                ref={frameRef}
                onMouseMove={handleFrameMove}
                onMouseLeave={handleFrameLeave}
                className="relative w-full [perspective:1100px]"
              >
                {/* Ambient animated mesh / aurora glow cross-fading #38BDF8 <-> #818CF8 via GPU opacity + transform */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-10 rounded-[3rem] overflow-visible"
                >
                  <div className="aurora-orb-a absolute -top-4 -left-4 h-60 w-60 rounded-full bg-[#38BDF8] blur-[78px] will-change-transform" />
                  <div className="aurora-orb-b absolute -bottom-4 -right-4 h-64 w-64 rounded-full bg-[#818CF8] blur-[86px] will-change-transform" />
                  <div className="aurora-orb-b absolute -top-2 right-0 h-52 w-52 rounded-full bg-[#38BDF8]/80 blur-[72px] will-change-transform" />
                  <div className="aurora-orb-a absolute bottom-0 -left-2 h-52 w-52 rounded-full bg-[#818CF8]/80 blur-[72px] will-change-transform" />
                  <div
                    className="aurora-ring absolute inset-2 rounded-[2.75rem] opacity-40 blur-2xl will-change-transform"
                    style={{
                      background:
                        "conic-gradient(from 0deg, rgba(56,189,248,0.45), rgba(129,140,248,0.45), rgba(56,189,248,0.12), rgba(129,140,248,0.5), rgba(56,189,248,0.45))",
                    }}
                  />
                </div>

              <motion.div
                style={
                  canUsePointer
                    ? { rotateX, rotateY, transformStyle: "preserve-3d" }
                    : undefined
                }
                className="relative"
              >
                {/* Soft-edged vertical portrait frame */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border border-white/12 bg-[#070913] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
                  {/* Inner subtle studio vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#070913] via-[#070913]/10 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_40%,transparent_48%,#070913_100%)] opacity-80"
                  />
                  {/* Bottom-right soft corner fade */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 z-10 h-28 w-28 bg-[radial-gradient(circle_at_100%_100%,#070913_38%,transparent_76%)]"
                  />

                    <Image
                      src="/images/profile.png"
                      alt="Portrait of Surajit Mondal, Full-Stack Web Developer"
                      fill
                      priority
                      sizes="(max-width: 640px) 330px, (max-width: 1024px) 370px, 390px"
                      className="portrait-mask object-cover object-[50%_18%] scale-[1.06] contrast-[1.03]"
                    />

                    {/* Subtle corner hairline bracket */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 z-20 rounded-[1.5rem] border border-white/[0.06]"
                    />
                  </div>

                  {/* Floating Glass Pill 1: Top-left with differential parallax */}
                  <motion.div
                    initial={{ opacity: 0, x: -16, y: 12 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.56,
                      ease: EASE_CINEMATIC,
                    }}
                    style={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: badgeTopY,
                            ...(canUsePointer
                              ? { transform: "translateZ(30px)" }
                              : {}),
                          }
                    }
                    className="absolute -left-2 sm:-left-7 top-8 z-30 flex items-center gap-2 rounded-full border border-white/15 bg-[#11131C]/82 px-3.5 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md"
                  >
                    <Terminal className="h-3.5 w-3.5 text-[#38BDF8]" />
                    <span className="font-mono text-[11px] font-medium text-[#F8FAFC] whitespace-nowrap">
                      Next.js · TypeScript
                    </span>
                  </motion.div>

                  {/* Floating Glass Pill 2: Bottom-right with differential parallax */}
                  <motion.div
                    initial={{ opacity: 0, x: 16, y: -12 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.68,
                      ease: EASE_CINEMATIC,
                    }}
                    style={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: badgeBottomY,
                            ...(canUsePointer
                              ? { transform: "translateZ(36px)" }
                              : {}),
                          }
                    }
                    className="absolute -right-2 sm:-right-6 bottom-10 z-30 flex items-center gap-2 rounded-full border border-[#818CF8]/30 bg-[#11131C]/85 px-3.5 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#818CF8]" />
                    <span className="font-mono text-[11px] font-medium text-[#F8FAFC] whitespace-nowrap">
                      Socket.io · GenAI
                    </span>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
