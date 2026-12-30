"use client";

import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Award,
  Check,
  Copy,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { EDUCATION, QUICK_DETAILS } from "@/lib/data";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";
import { BorderBeam } from "./BorderBeam";
import { useToast } from "./ToastProvider";
import { EASE_CINEMATIC } from "./motion/motionUtils";

const CORE_FOCUS = [
  "Full-Stack Architecture",
  "Real-Time WebSockets",
  "Payment & Logistics APIs",
  "GenAI Exploration",
];

const BIO_TEXT =
  "I am a full-stack web developer pursuing an MCA at Adamas University, focused on building fast, resilient web applications with Next.js, TypeScript, React, and Node.js. My work spans end-to-end full-stack architecture, real-time WebSocket communication with Socket.io, and integrating third-party payment and logistics APIs like Cashfree and Shiprocket. Alongside product engineering, I actively explore GenAI tooling including LangChain, LangGraph, RAG pipelines, and FastAPI backends.";

const BIO_WORDS = BIO_TEXT.split(" ");

function ScrubbedWord({
  word,
  progress,
  start,
  end,
}: {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0, 1]);

  return (
    <span className="relative inline-block mr-[0.28em]">
      <span className="text-[#475569]">{word}</span>
      <motion.span
        aria-hidden="true"
        style={{ opacity }}
        className="absolute inset-0 text-[#F8FAFC] will-change-[opacity]"
      >
        {word}
      </motion.span>
    </span>
  );
}

function ScrubbedBio() {
  const ref = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 86%", "end 52%"],
  });

  if (prefersReducedMotion) {
    return (
      <p className="mt-4 text-[15px] leading-[1.78] text-[#94A3B8]">
        {BIO_TEXT}
      </p>
    );
  }

  return (
    <p
      ref={ref}
      className="mt-4 text-[15px] leading-[1.78] flex flex-wrap"
      aria-label={BIO_TEXT}
    >
      {BIO_WORDS.map((word, idx) => {
        const start = idx / BIO_WORDS.length;
        const end = Math.min(1, start + 1.8 / BIO_WORDS.length);
        return (
          <ScrubbedWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            start={start}
            end={end}
          />
        );
      })}
    </p>
  );
}

export function About() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(QUICK_DETAILS.email);
      setCopied(true);
      showToast("Email copied to clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast("Could not copy email automatically", "info");
    }
  };

  return (
    <section id="about" className="relative py-20 md:py-28">
      {/* Subtle alternating ambient glow orbs (cyan + indigo) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-24 h-80 w-80 rounded-full bg-[#38BDF8] blur-[120px] opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-24 h-96 w-96 rounded-full bg-[#6366F1] blur-[120px] opacity-15"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          label="About"
          title="Background & Foundation"
          subtitle="An overview of my engineering focus, academic path, and recognition."
        />

        {/* 3-col Bento Grid on desktop, 1-col on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1 (2 cols — Bio): slides in from left with blur-to-sharp */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, x: -40, scale: 0.94, filter: "blur(8px)" }
            }
            whileInView={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.72, ease: EASE_CINEMATIC }}
            className="md:col-span-2 will-change-[transform,opacity,filter]"
          >
            <SpotlightCard className="h-full p-6 sm:p-8">
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    Developer Summary
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F8FAFC]">
                    Engineering complete web systems from interface to API.
                  </h3>
                  <ScrubbedBio />
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                  {CORE_FOCUS.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-sky-400/20 bg-sky-400/[0.06] px-3 py-1 font-mono text-[11px] text-[#CBD5E1]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 2 (1 col — Quick Details): slides in from right with blur-to-sharp */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, x: 40, scale: 0.94, filter: "blur(8px)" }
            }
            whileInView={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.72, delay: 0.08, ease: EASE_CINEMATIC }}
            className="md:col-span-1 will-change-[transform,opacity,filter]"
          >
            <SpotlightCard
              spotlightColor="rgba(99, 102, 241, 0.16)"
              borderGlowColor="rgba(99, 102, 241, 0.55)"
              borderHoverClassName="hover:border-indigo-400/40"
              className="h-full p-6 sm:p-7"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
                Quick Details
              </span>

              <ul className="mt-5 space-y-4">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#38BDF8]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                      Location
                    </p>
                    <p className="text-sm text-[#F8FAFC]">
                      {QUICK_DETAILS.location}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#6366F1]">
                    <Languages className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                      Languages
                    </p>
                    <p className="text-sm leading-relaxed text-[#F8FAFC]">
                      {QUICK_DETAILS.languages}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#38BDF8]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                        Email
                      </p>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="shrink-0 inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8] active:scale-95"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3 text-[#38BDF8]" />
                            <span className="text-[#38BDF8]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <a
                      href={`mailto:${QUICK_DETAILS.email}`}
                      className="mt-1 block break-all text-[13.5px] leading-snug text-[#F8FAFC] transition-colors hover:text-[#38BDF8]"
                      title={QUICK_DETAILS.email}
                    >
                      {QUICK_DETAILS.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#A855F7]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                      Phone
                    </p>
                    <a
                      href={QUICK_DETAILS.phoneHref}
                      className="text-sm text-[#F8FAFC] transition-colors hover:text-[#38BDF8]"
                    >
                      {QUICK_DETAILS.phone}
                    </a>
                  </div>
                </li>
              </ul>
            </SpotlightCard>
          </motion.div>

          {/* Card 3 (2 cols — Education Timeline): rises from y: 40 + sequential milestone pop */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_CINEMATIC }}
            className="md:col-span-2 will-change-transform"
          >
            <SpotlightCard tiltStrength={3} className="h-full p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>Education</span>
                </span>
                <span className="font-mono text-[11px] text-[#64748B]">
                  2020 — Present
                </span>
              </div>

              {/* Horizontal stepper on desktop (lg+), vertical on mobile/tablet */}
              <div className="relative">
                {/* Desktop horizontal track */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute top-[9px] left-2 right-2 z-0 h-px bg-gradient-to-r from-[#38BDF8]/70 via-[#6366F1]/40 to-white/10"
                />
                {/* Mobile/tablet vertical track */}
                <div
                  aria-hidden="true"
                  className="lg:hidden absolute top-2 bottom-2 left-[7px] z-0 w-px bg-gradient-to-b from-[#38BDF8]/70 via-[#6366F1]/40 to-white/10"
                />

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-4">
                  {EDUCATION.map((edu, idx) => (
                    <motion.div
                      key={`${edu.period}-${edu.degree}`}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 16, scale: 0.92 }
                      }
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        delay: 0.12 + idx * 0.1,
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                      }}
                      className="relative pl-7 lg:pl-0 lg:pt-7 flex flex-col"
                    >
                      {/* Node dot popping in sequentially — separate ring + solid core for mobile reliability */}
                      <motion.span
                        aria-hidden="true"
                        initial={
                          prefersReducedMotion ? { scale: 1 } : { scale: 0 }
                        }
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          delay: 0.14 + idx * 0.1,
                          type: "spring",
                          stiffness: 340,
                          damping: 18,
                        }}
                        className="absolute left-[1.5px] top-1 lg:left-0 lg:top-[3px] z-10 h-3 w-3 flex items-center justify-center"
                      >
                        {edu.current ? (
                          <>
                            {!prefersReducedMotion && (
                              <motion.span
                                animate={{
                                  scale: [1, 2.3],
                                  opacity: [0.65, 0],
                                }}
                                transition={{
                                  duration: 2.2,
                                  repeat: Infinity,
                                  ease: EASE_CINEMATIC,
                                }}
                                className="absolute inset-0 z-0 rounded-full bg-[#38BDF8] pointer-events-none"
                              />
                            )}
                            <span className="relative z-10 block h-3 w-3 rounded-full bg-[#38BDF8] border-2 border-[#7DD3FC]" />
                          </>
                        ) : (
                          <span className="block h-3 w-3 rounded-full border-2 border-[#6366F1]/70 bg-[#070913]" />
                        )}
                      </motion.span>

                      <span
                        className={`font-mono text-xs font-medium ${
                          edu.current ? "text-[#38BDF8]" : "text-[#64748B]"
                        }`}
                      >
                        {edu.period}
                      </span>
                      <h4 className="mt-1 font-display text-[15px] font-semibold leading-snug text-[#F8FAFC]">
                        {edu.degree}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                        {edu.institution}
                      </p>
                      {edu.score && (
                        <span className="mt-2 inline-flex w-fit rounded-md border border-indigo-400/20 bg-indigo-400/[0.08] px-2 py-0.5 font-mono text-[11px] text-[#E2E8F0]">
                          {edu.score}
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 4 (1 col — SIH 2026 Achievement): spring pop + violet glow pulse + Border Beam */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.88, y: 30 }
            }
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              delay: 0.16,
              type: "spring",
              stiffness: 240,
              damping: 18,
            }}
            className="md:col-span-1 relative will-change-transform"
          >
            <div className="relative h-full rounded-2xl">
              <BorderBeam
                duration={7.5}
                colorFrom="#A855F7"
                colorVia="#6366F1"
                colorTo="#38BDF8"
              />
              <SpotlightCard
                tiltStrength={5.5}
                spotlightColor="rgba(168, 85, 247, 0.2)"
                borderGlowColor="rgba(168, 85, 247, 0.65)"
                borderHoverClassName="hover:border-purple-400/50"
                className="h-full p-6 sm:p-7 border-[#A855F7]/30 shadow-[0_0_45px_rgba(168,85,247,0.14)]"
              >
                {/* Soft inner pulsing violet corner glow */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: [0.35, 0.72, 0.35], scale: [1, 1.15, 1] }
                  }
                  transition={{
                    duration: 3.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#A855F7]/30 blur-2xl"
                />

                <div className="relative flex h-full flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C084FC]">
                        Achievement
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#A855F7]/35 bg-[#A855F7]/12 text-[#C084FC]">
                        <Award className="h-4.5 w-4.5" />
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#F8FAFC] leading-snug">
                      Smart India Hackathon (SIH) 2026
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                      Selected among top 500 teams nationwide for problem
                      statement idea submission.
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#A855F7]/20">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#C084FC]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                      Top 500 Teams Nationwide
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
