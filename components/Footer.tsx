"use client";

import { ArrowUp } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { useLenis } from "./SmoothScroll";

export function Footer() {
  const lenis = useLenis();

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (lenis && !prefersReduced) {
      lenis.scrollTo(0, { duration: 1.3 });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#070913]">
      <div className="mx-auto flex w-full max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-8 py-8">
        <div className="flex items-center gap-3">
          <span className="font-display text-sm font-bold tracking-tight text-[#F8FAFC]">
            SM<span className="text-[#38BDF8]">.</span>
          </span>
          <span className="h-3.5 w-px bg-white/10" aria-hidden="true" />
          <p className="font-mono text-xs text-[#475569]">
            © 2026 Surajit Mondal
          </p>
        </div>

        <MagneticButton strength={10} innerStrength={0.3}>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#11131C]/70 px-4 py-2 font-mono text-xs text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </MagneticButton>
      </div>
    </footer>
  );
}
