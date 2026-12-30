"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*+/<>[]";

interface TextScrambleProps {
  text: string;
  className?: string;
  /** Trigger scramble when scrolled into view (default true). */
  triggerOnView?: boolean;
  /** Scramble duration in ms. */
  duration?: number;
  /** Delay before starting in ms. */
  delay?: number;
}

/**
 * Subtle cyberpunk-style character scramble reveal that settles left-to-right.
 * Automatically renders plain text immediately when prefers-reduced-motion is on.
 */
export function TextScramble({
  text,
  className = "",
  triggerOnView = true,
  duration = 560,
  delay = 0,
}: TextScrambleProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: "some" });
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayText(text);
      return;
    }

    if (triggerOnView && !isInView) return;

    let rafId = 0;
    let timerId = 0;

    timerId = window.setTimeout(() => {
      const start = performance.now();
      const length = text.length;

      const update = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const resolvedCount = Math.floor(progress * length);

        let next = "";
        for (let i = 0; i < length; i++) {
          const ch = text[i];
          if (ch === " " || ch === "/" || ch === "@" || ch === "·" || ch === ".") {
            next += ch;
          } else if (i < resolvedCount) {
            next += ch;
          } else {
            const randIdx = Math.floor(Math.random() * GLYPHS.length);
            next += GLYPHS[randIdx];
          }
        }

        setDisplayText(next);

        if (progress < 1) {
          rafId = requestAnimationFrame(update);
        } else {
          setDisplayText(text);
        }
      };

      rafId = requestAnimationFrame(update);
    }, delay);

    return () => {
      window.clearTimeout(timerId);
      cancelAnimationFrame(rafId);
    };
  }, [text, triggerOnView, isInView, duration, delay, prefersReducedMotion]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
}
