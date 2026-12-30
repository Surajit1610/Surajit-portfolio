"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Code2, Cpu, Layers, Server, Wrench } from "lucide-react";
import {
  BASIC_LANGUAGES,
  SKILL_CATEGORIES,
  SKILL_GROUPS,
  type SkillCategoryKey,
  type SkillGroup,
} from "@/lib/data";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";
import { EASE_CINEMATIC } from "./motion/motionUtils";

const CATEGORY_ICONS: Record<SkillGroup["id"], typeof Layers> = {
  Frontend: Layers,
  Backend: Server,
  "Deployment & Tools": Wrench,
  "AI & GenAI": Cpu,
};

interface AccentTheme {
  text: string;
  dot: string;
  iconBox: string;
  cardBorder: string;
  borderHover: string;
  spotlight: string;
  borderGlow: string;
  chip: string;
  tabActiveBg: string;
  tabActiveText: string;
}

const ACCENT_THEMES: Record<SkillGroup["accent"], AccentTheme> = {
  cyan: {
    text: "text-[#38BDF8]",
    dot: "bg-[#38BDF8]",
    iconBox: "border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]",
    cardBorder: "border-[#38BDF8]/18",
    borderHover: "hover:border-[#38BDF8]/45",
    spotlight: "rgba(56, 189, 248, 0.16)",
    borderGlow: "rgba(56, 189, 248, 0.58)",
    chip: "border-[#38BDF8]/25 bg-[#38BDF8]/[0.07] text-[#F8FAFC] hover:border-[#38BDF8]/65 hover:text-[#38BDF8] hover:shadow-[0_0_20px_rgba(56,189,248,0.35)]",
    tabActiveBg: "bg-[#38BDF8] shadow-[0_0_22px_rgba(56,189,248,0.32)]",
    tabActiveText: "text-[#070913] font-semibold",
  },
  emerald: {
    text: "text-[#10B981]",
    dot: "bg-[#10B981]",
    iconBox: "border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]",
    cardBorder: "border-[#10B981]/18",
    borderHover: "hover:border-[#10B981]/45",
    spotlight: "rgba(16, 185, 129, 0.15)",
    borderGlow: "rgba(16, 185, 129, 0.55)",
    chip: "border-[#10B981]/25 bg-[#10B981]/[0.07] text-[#F8FAFC] hover:border-[#10B981]/65 hover:text-[#34D399] hover:shadow-[0_0_20px_rgba(16,185,129,0.35)]",
    tabActiveBg: "bg-[#10B981] shadow-[0_0_22px_rgba(16,185,129,0.32)]",
    tabActiveText: "text-[#070913] font-semibold",
  },
  amber: {
    text: "text-[#F59E0B]",
    dot: "bg-[#F59E0B]",
    iconBox: "border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#F59E0B]",
    cardBorder: "border-[#F59E0B]/18",
    borderHover: "hover:border-[#F59E0B]/45",
    spotlight: "rgba(245, 158, 11, 0.15)",
    borderGlow: "rgba(245, 158, 11, 0.55)",
    chip: "border-[#F59E0B]/25 bg-[#F59E0B]/[0.07] text-[#F8FAFC] hover:border-[#F59E0B]/65 hover:text-[#FBBF24] hover:shadow-[0_0_20px_rgba(245,158,11,0.35)]",
    tabActiveBg: "bg-[#F59E0B] shadow-[0_0_22px_rgba(245,158,11,0.32)]",
    tabActiveText: "text-[#070913] font-semibold",
  },
  violet: {
    text: "text-[#C084FC]",
    dot: "bg-[#A855F7]",
    iconBox: "border-[#A855F7]/30 bg-[#A855F7]/12 text-[#C084FC]",
    cardBorder: "border-[#A855F7]/22",
    borderHover: "hover:border-[#A855F7]/50",
    spotlight: "rgba(168, 85, 247, 0.18)",
    borderGlow: "rgba(168, 85, 247, 0.6)",
    chip: "border-[#A855F7]/28 bg-[#A855F7]/[0.08] text-[#F8FAFC] hover:border-[#C084FC]/70 hover:text-[#E9D5FF] hover:shadow-[0_0_22px_rgba(168,85,247,0.4)]",
    tabActiveBg:
      "bg-gradient-to-r from-[#A855F7] to-[#D946EF] shadow-[0_0_22px_rgba(168,85,247,0.38)]",
    tabActiveText: "text-[#F8FAFC] font-semibold",
  },
};

function getTabTheme(category: SkillCategoryKey): AccentTheme {
  if (category === "Backend") return ACCENT_THEMES.emerald;
  if (category === "Deployment & Tools") return ACCENT_THEMES.amber;
  if (category === "AI & GenAI") return ACCENT_THEMES.violet;
  return ACCENT_THEMES.cyan;
}

const chipContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.08,
    },
  },
};

const chipItemVariants = {
  hidden: { opacity: 0, y: 24, rotateX: 35, scale: 0.85 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 20,
    },
  },
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryKey>("All");
  const prefersReducedMotion = useReducedMotion();

  const visibleGroups =
    activeCategory === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeCategory);

  return (
    <section id="skills" className="relative py-20 md:py-28">
      {/* Subtle alternating ambient glows (indigo + violet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-24 h-96 w-96 rounded-full bg-[#A855F7] blur-[120px] opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-24 h-80 w-80 rounded-full bg-[#6366F1] blur-[120px] opacity-15"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
          <div className="mb-0 [&>div]:mb-0">
            <SectionHeader
              index="03"
              label="Skills"
              title="Technical Stack"
              subtitle="Core languages, frameworks, infrastructure, and GenAI tools I build with."
              showGradientLine
            />
          </div>
        </div>

        {/* Interactive color-coded filter tabs with layoutId pill indicator */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-8 flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#0F172A]/65 p-1.5 backdrop-blur-xl w-fit max-w-full shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const theme = getTabTheme(category);
            return (
              <motion.button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveCategory(category)}
                className={`relative inline-flex items-center rounded-xl px-3.5 py-2 font-mono text-xs transition-colors ${
                  isActive
                    ? theme.tabActiveText
                    : "text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className={`absolute inset-0 rounded-xl ${theme.tabActiveBg}`}
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">
                  {category}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Bento grid (2x2 on desktop when All is active) */}
        <motion.div
          layout
          className={`grid grid-cols-1 gap-5 ${
            visibleGroups.length === 1 ? "md:grid-cols-1 max-w-2xl" : "md:grid-cols-2"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
              const Icon = CATEGORY_ICONS[group.id];
              const theme = ACCENT_THEMES[group.accent];
              return (
                <motion.div
                  key={group.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.42, ease: EASE_CINEMATIC }}
                >
                  <SpotlightCard
                    spotlightColor={theme.spotlight}
                    borderGlowColor={theme.borderGlow}
                    borderHoverClassName={theme.borderHover}
                    className={`h-full p-6 sm:p-7 ${theme.cardBorder}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span
                          className={`font-mono text-[11px] uppercase tracking-[0.2em] ${theme.text}`}
                        >
                          {group.index} / {group.id}
                        </span>
                        <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#F8FAFC]">
                          {group.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#94A3B8]">
                          {group.description}
                        </p>
                      </div>
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${theme.iconBox}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    {/* 3D Spring Pop-In Wave for skill chips */}
                    <motion.div
                      variants={
                        prefersReducedMotion ? undefined : chipContainerVariants
                      }
                      initial={prefersReducedMotion ? undefined : "hidden"}
                      whileInView={prefersReducedMotion ? undefined : "visible"}
                      viewport={{ once: true, amount: "some" }}
                      className="mt-6 flex flex-wrap gap-2 [perspective:700px]"
                    >
                      {group.skills.map((skill) => (
                        <motion.span
                          key={skill.name}
                          variants={
                            prefersReducedMotion ? undefined : chipItemVariants
                          }
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-all duration-250 will-change-transform ${theme.chip}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${theme.dot}`}
                          />
                          {skill.name}
                        </motion.span>
                      ))}
                    </motion.div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Foundational Languages Strip — Python (Basic) & C++ (Basic) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.1, ease: EASE_CINEMATIC }}
          className="mt-5"
        >
          <SpotlightCard
            tiltStrength={2.2}
            className="px-6 py-4 sm:px-7 sm:py-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#94A3B8]">
                  <Code2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B]">
                    Additional Languages
                  </p>
                  <p className="text-sm text-[#94A3B8]">
                    Foundational programming experience
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {BASIC_LANGUAGES.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-[#F8FAFC] transition-colors hover:border-indigo-400/40"
                  >
                    <span>{lang.name}</span>
                    <span className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[10px] text-[#94A3B8]">
                      ({lang.tag})
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
