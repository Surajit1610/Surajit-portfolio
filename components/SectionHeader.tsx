"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE_CINEMATIC } from "./motion/motionUtils";
import { TextScramble } from "./TextScramble";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
  showGradientLine?: boolean;
  /** Render the title with word-by-word masked slide-up reveal. */
  wordSplit?: boolean;
}

export function SectionHeader({
  index,
  label,
  title,
  subtitle,
  showGradientLine = false,
  wordSplit = false,
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = title.split(" ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
      className="mb-12 md:mb-14"
    >
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase text-[#64748B]">
        <span className="font-semibold bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
          <TextScramble text={index} duration={360} />
        </span>
        <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          /
        </span>
        <TextScramble text={label} duration={560} delay={60} />
      </div>

      {wordSplit ? (
        <h2
          className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#F8FAFC] leading-[1.12] flex flex-wrap gap-x-[0.28em] gap-y-1"
          aria-label={title}
        >
          {words.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="inline-block overflow-hidden pb-1"
              aria-hidden="true"
            >
              <motion.span
                className="inline-block will-change-transform"
                initial={
                  prefersReducedMotion ? { y: "0%" } : { y: "100%", opacity: 0.2 }
                }
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.68,
                  delay: idx * 0.055,
                  ease: EASE_CINEMATIC,
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>
      ) : (
        <h2 className="overflow-hidden pb-1 font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#F8FAFC] leading-[1.08]">
          <motion.span
            className="block will-change-transform"
            initial={prefersReducedMotion ? { y: 0 } : { y: "105%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, delay: 0.06, ease: EASE_CINEMATIC }}
          >
            {title}
          </motion.span>
        </h2>
      )}

      {showGradientLine && (
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.9, delay: 0.16, ease: EASE_CINEMATIC }}
          className="mt-5 h-[2px] w-full max-w-md origin-left rounded-full bg-gradient-to-r from-[#38BDF8] via-[#10B981] via-55% to-[#A855F7] will-change-transform"
        />
      )}

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_CINEMATIC }}
          className="mt-3 max-w-2xl text-base text-[#94A3B8] leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
