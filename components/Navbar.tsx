"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";
import { MagneticButton } from "./MagneticButton";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("about");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    let rafId = 0;
    const updateActive = () => {
      rafId = 0;
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      const docBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 40;

      if (docBottom) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      let current = elements[0].id;
      for (const el of elements) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (scrollMarker >= top) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMobileOpen(false);
      };
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKey);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop floating glass pill nav */}
      <header className="fixed top-5 inset-x-0 z-40 hidden md:flex justify-center px-6 pointer-events-none">
        <motion.nav
          aria-label="Primary navigation"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto flex items-center gap-1 rounded-full border px-2.5 py-2 backdrop-blur-md transition-all duration-300 ${
            scrolled
              ? "bg-[#11131C]/85 border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
              : "bg-[#11131C]/65 border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
          }`}
        >
          <a
            href="#top"
            className="pl-3 pr-2.5 font-display text-sm font-bold tracking-tight text-[#F8FAFC] transition-colors hover:text-[#38BDF8]"
          >
            SM<span className="text-[#38BDF8]">.</span>
          </a>

          <div className="mx-1 h-4 w-px bg-white/10" aria-hidden="true" />

          <ul className="flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                      isActive
                        ? "text-[#F8FAFC]"
                        : "text-[#94A3B8] hover:text-[#F8FAFC]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/12"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mx-1 h-4 w-px bg-white/10" aria-hidden="true" />

          <MagneticButton strength={9} innerStrength={0.3}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#38BDF8] px-3.5 py-1.5 text-xs font-semibold text-[#090A0F] transition-all hover:bg-[#7DD3FC] hover:shadow-[0_0_20px_rgba(56,189,248,0.42)]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </MagneticButton>
        </motion.nav>
      </header>

      {/* Mobile compact sticky header */}
      <header className="fixed top-0 inset-x-0 z-40 md:hidden">
        <div
          className={`flex items-center justify-between px-5 py-3.5 transition-all duration-300 border-b ${
            scrolled || mobileOpen
              ? "bg-[#070913]/88 backdrop-blur-md border-white/10"
              : "bg-[#070913]/45 backdrop-blur-sm border-white/5"
          }`}
        >
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            className="font-display text-lg font-bold tracking-tight text-[#F8FAFC]"
          >
            SM<span className="text-[#38BDF8]">.</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#11131C]/80 text-[#F8FAFC] transition-colors active:scale-95"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile animated full-screen menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#070913]/97 backdrop-blur-xl px-6 pt-28 pb-10 md:hidden"
          >
            {/* Subtle ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#38BDF8]/12 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#818CF8]/12 blur-[100px]"
            />

            <nav aria-label="Mobile navigation" className="relative z-10">
              <ul className="flex flex-col divide-y divide-white/5">
                {NAV_LINKS.map((link, idx) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{
                      delay: 0.05 + idx * 0.05,
                      duration: 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-4 text-2xl font-display font-medium tracking-tight text-[#F8FAFC] transition-colors active:text-[#38BDF8]"
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-[#475569]">
                        0{idx + 2}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.25, duration: 0.3 }}
              className="relative z-10 space-y-4"
            >
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3.5 text-sm font-semibold text-[#090A0F]"
              >
                <FileText className="h-4 w-4" />
                <span>View Resume</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.2em] text-[#475569]">
                West Bengal, India · Available for Roles
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
