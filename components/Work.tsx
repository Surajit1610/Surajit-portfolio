"use client";

import { useRef, useState, type RefObject } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Container,
  Cpu,
  Globe,
  Layers,
  Lock,
  Server,
  Sparkles,
} from "lucide-react";
import {
  FLAGSHIP_PROJECTS,
  FREELANCE_PROJECTS,
  type FlagshipProject,
  type FreelanceProject,
} from "@/lib/data";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";
import { MagneticButton } from "./MagneticButton";
import { EASE_CINEMATIC } from "./motion/motionUtils";

type WorkFilter = "All" | "Full-Stack Apps" | "Freelance Work";

const WORK_FILTERS: WorkFilter[] = ["All", "Full-Stack Apps", "Freelance Work"];

function TechStorePreview() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#090A0F]">
      <Image
        src="/images/projects/techstore.jpg"
        alt="TechStore (TechShop) live screenshot showing e-commerce storefront and categories"
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover object-top"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0F]/45 via-transparent to-transparent"
      />
      <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#090A0F]/80 px-2.5 py-1 font-mono text-[10px] text-[#F8FAFC] backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
        Live Screenshot
      </span>
    </div>
  );
}

function ChatAppPreview() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#090A0F]">
      <Image
        src="/images/projects/chatapp.png"
        alt="ChatApp (Namaskaram Web Chat) live screenshot showing direct and group chat interface"
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover object-top"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0F]/45 via-transparent to-transparent"
      />
      <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#090A0F]/80 px-2.5 py-1 font-mono text-[10px] text-[#F8FAFC] backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
        Live Screenshot
      </span>
    </div>
  );
}

function AavenLivingPreview() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#090A0F]">
      <Image
        src="/images/projects/aaven-living.jpg"
        alt="AAVEN Living live screenshot showing residential interior design showcase"
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover object-top"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0F]/45 via-transparent to-transparent"
      />
      <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#090A0F]/80 px-2.5 py-1 font-mono text-[10px] text-[#F8FAFC] backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
        Live Screenshot
      </span>
    </div>
  );
}

/**
 * Scroll-triggered bottom-to-top clip-path reveal wrapping each flagship project preview.
 */
function ProjectPreviewReveal({
  projectId,
  accent,
}: {
  projectId: string;
  accent: "cyan" | "violet";
}) {
  const prefersReducedMotion = useReducedMotion();
  const isViolet = accent === "violet";

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { clipPath: "inset(0% 0% 0% 0% round 0.75rem)" }
          : { clipPath: "inset(100% 0% 0% 0% round 0.75rem)" }
      }
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0.75rem)" }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
      className="relative overflow-hidden rounded-xl will-change-[clip-path]"
    >
      {/* Subtle leading-edge wipe glow */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.85, y: "100%" }}
          whileInView={{ opacity: 0, y: "-10%" }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
          className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-16 blur-xl ${
            isViolet
              ? "bg-gradient-to-b from-[#818CF8]/45 to-transparent"
              : "bg-gradient-to-b from-[#38BDF8]/45 to-transparent"
          }`}
        />
      )}

      <motion.div
        initial={
          prefersReducedMotion ? { scale: 1, y: 0 } : { scale: 1.05, y: 12 }
        }
        whileInView={{ scale: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
        className="transition-transform duration-500 ease-out group-hover:scale-[1.025] will-change-transform"
      >
        {projectId === "techstore" ? (
          <TechStorePreview />
        ) : projectId === "chatapp" ? (
          <ChatAppPreview />
        ) : (
          <AavenLivingPreview />
        )}
      </motion.div>
    </motion.div>
  );
}

/**
 * Sticky card wrapper that scales down (1 -> 0.94), dims (1 -> 0.55),
 * and blurs via frosted veil as the following card scrolls up to cover it.
 */
function FlagshipStickyCard({
  project,
  index,
  nextSlotRef,
  slotRef,
}: {
  project: FlagshipProject;
  index: number;
  nextSlotRef: RefObject<HTMLDivElement | null> | null;
  slotRef: RefObject<HTMLDivElement | null>;
}) {
  const prefersReducedMotion = useReducedMotion();
  const isReversed = index % 2 === 1;
  const isViolet = project.accent === "violet";

  const content = (
    <div>
      <SpotlightCard
        tiltStrength={2.2}
        spotlightColor={
          isViolet ? "rgba(129, 140, 248, 0.16)" : "rgba(56, 189, 248, 0.14)"
        }
        borderGlowColor={
          isViolet ? "rgba(129, 140, 248, 0.58)" : "rgba(56, 189, 248, 0.52)"
        }
        className="!bg-[#0C1222] p-5 sm:p-7 lg:min-h-[412px] flex items-center shadow-[0_24px_70px_rgba(0,0,0,0.68)]"
      >
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Visual preview frame with bottom-to-top clip-path reveal */}
          <div
            className={`lg:col-span-6 ${
              isReversed ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <ProjectPreviewReveal projectId={project.id} accent={project.accent} />
          </div>

          {/* Project content */}
          <div
            className={`lg:col-span-6 flex flex-col justify-center ${
              isReversed ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className={isViolet ? "text-[#818CF8]" : "text-[#38BDF8]"}>
                {project.index}
              </span>
              <span className="text-[#475569]">/</span>
              <span className="uppercase tracking-[0.18em] text-[#94A3B8]">
                {project.subtitle}
              </span>
            </div>

            <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F8FAFC]">
              {project.title}
            </h3>

            <p className="mt-4 text-[15px] leading-[1.72] text-[#94A3B8]">
              {project.description}
            </p>

            {/* Stack chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] ${
                    isViolet
                      ? "border-[#818CF8]/25 bg-[#818CF8]/[0.07] text-[#F8FAFC]/90"
                      : "border-white/10 bg-white/[0.03] text-[#F8FAFC]/90"
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Live link + optional GitHub CTA */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton strength={10} innerStrength={0.3}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    isViolet
                      ? "bg-[#818CF8] text-[#090A0F] hover:bg-[#A5B4FC]"
                      : "bg-[#38BDF8] text-[#090A0F] hover:bg-[#7DD3FC]"
                  }`}
                >
                  <Globe className="h-4 w-4" />
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </MagneticButton>
              {project.githubUrl && (
                <MagneticButton strength={8} innerStrength={0.25}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/45 hover:text-[#38BDF8]"
                  >
                    <Code2 className="h-4 w-4" />
                    <span>Source Code</span>
                  </a>
                </MagneticButton>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );

  if (!nextSlotRef || prefersReducedMotion) {
    return (
      <div
        ref={slotRef}
        className="sticky top-24 [perspective:1200px] will-change-transform"
        style={{ zIndex: (index + 1) * 10 }}
      >
        <motion.article
          initial={
            prefersReducedMotion
              ? { y: 0, rotateX: 0 }
              : { y: 36, rotateX: 6 }
          }
          whileInView={{ y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
          style={{ transformOrigin: "50% 100%" }}
          className="will-change-transform"
        >
          {content}
        </motion.article>
      </div>
    );
  }

  return (
    <CoveredStackCard
      slotRef={slotRef}
      nextSlotRef={nextSlotRef}
      zIndex={(index + 1) * 10}
    >
      {content}
    </CoveredStackCard>
  );
}

/**
 * Isolated component so useScroll only attaches when nextSlotRef is guaranteed.
 */
function CoveredStackCard({
  slotRef,
  nextSlotRef,
  zIndex,
  children,
}: {
  slotRef: RefObject<HTMLDivElement | null>;
  nextSlotRef: RefObject<HTMLDivElement | null>;
  zIndex: number;
  children: React.ReactNode;
}) {
  const { scrollYProgress } = useScroll({
    target: nextSlotRef,
    offset: ["start end", "start 96px"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const scale = useTransform(smoothProgress, [0, 1], [1, 0.94]);
  // Keep card opaque and dim via the GPU-composited overlay so underlying cards never bleed through
  const veilOpacity = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={slotRef}
      className="sticky top-24 [perspective:1200px]"
      style={{ zIndex }}
    >
      <motion.div
        initial={{ y: 36, rotateX: 6 }}
        whileInView={{ y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
        style={{ transformOrigin: "50% 100%" }}
        className="will-change-transform"
      >
        <motion.article
          style={{
            scale,
            transformOrigin: "50% 0%",
          }}
          className="relative will-change-transform"
        >
          {children}
          <motion.div
            aria-hidden="true"
            style={{ opacity: veilOpacity }}
            className="pointer-events-none absolute inset-0 z-20 rounded-2xl bg-[#070913]/58 backdrop-blur-[3px] will-change-[opacity]"
          />
        </motion.article>
      </motion.div>
    </div>
  );
}

function FlagshipStack({ projects }: { projects: FlagshipProject[] }) {
  const slot0Ref = useRef<HTMLDivElement>(null);
  const slot1Ref = useRef<HTMLDivElement>(null);
  const slot2Ref = useRef<HTMLDivElement>(null);
  const slotRefs = [slot0Ref, slot1Ref, slot2Ref];

  return (
    <div className="relative flex flex-col gap-16 sm:gap-24 pb-6">
      {projects.map((project, idx) => (
        <FlagshipStickyCard
          key={project.id}
          project={project}
          index={idx}
          slotRef={slotRefs[idx] ?? slot2Ref}
          nextSlotRef={
            idx < projects.length - 1 ? (slotRefs[idx + 1] ?? null) : null
          }
        />
      ))}
    </div>
  );
}

const SERVICE_ICONS = {
  frontend: Layers,
  backend: Server,
  "ai-service": Cpu,
} as const;

const SERVICE_STYLES = {
  cyan: {
    border: "border-[#38BDF8]/25",
    iconBg: "bg-[#38BDF8]/10 text-[#38BDF8] border-[#38BDF8]/25",
    label: "text-[#38BDF8]",
    chip: "border-[#38BDF8]/20 bg-[#38BDF8]/[0.06] text-[#F8FAFC]/90",
  },
  emerald: {
    border: "border-emerald-400/25",
    iconBg: "bg-emerald-400/10 text-emerald-300 border-emerald-400/25",
    label: "text-emerald-300",
    chip: "border-emerald-400/20 bg-emerald-400/[0.06] text-[#F8FAFC]/90",
  },
  violet: {
    border: "border-[#818CF8]/30",
    iconBg: "bg-[#818CF8]/10 text-[#818CF8] border-[#818CF8]/30",
    label: "text-[#818CF8]",
    chip: "border-[#818CF8]/25 bg-[#818CF8]/[0.08] text-[#F8FAFC]/90",
  },
} as const;

function FreelanceShowcaseCard({ project }: { project: FreelanceProject }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { y: 0 } : { y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, ease: EASE_CINEMATIC }}
    >
      <SpotlightCard
        tiltStrength={1.2}
        spotlightColor="rgba(56, 189, 248, 0.13)"
        borderGlowColor="rgba(129, 140, 248, 0.52)"
        className="!bg-[#0C1222] p-5 sm:p-8 shadow-[0_28px_80px_rgba(0,0,0,0.68)] border-[#38BDF8]/20"
      >
        {/* Top ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-8 h-64 w-64 rounded-full bg-[#38BDF8]/12 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-8 h-64 w-64 rounded-full bg-[#818CF8]/12 blur-[100px]"
        />

        {/* Header + Screenshot Grid */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Overview & Live CTA */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" />
                <span>Freelance · Production</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#94A3B8]">
                <Briefcase className="h-3 w-3 text-[#38BDF8]" />
                <span>Client Build</span>
              </span>
            </div>

            <h3 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              {project.subtitle}
            </p>

            <p className="mt-4 text-[15px] leading-[1.75] text-[#94A3B8]">
              {project.description}
            </p>

            {/* Deployment highlight */}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#090A0F]/65 p-3.5">
              <Container className="h-4 w-4 shrink-0 text-[#818CF8] mt-0.5" />
              <p className="text-xs leading-relaxed text-[#94A3B8]">
                {project.deploymentNote}
              </p>
            </div>

            {/* Repository CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <MagneticButton strength={10} innerStrength={0.3}>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#090A0F] transition-colors hover:bg-[#7DD3FC]"
                >
                  <Code2 className="h-4 w-4" />
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </MagneticButton>
              <span className="truncate font-mono text-xs text-[#475569]">
                {project.displayHost}
              </span>
            </div>
          </div>

          {/* Right: Screenshot in dark browser chrome */}
          <div className="lg:col-span-7">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/shot block overflow-hidden rounded-2xl border border-white/10 bg-[#090A0F] shadow-[0_20px_60px_rgba(0,0,0,0.55)] transition-colors hover:border-[#38BDF8]/40"
            >
              {/* Browser header bar */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0D0F17]/95 px-4 py-2.5">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <div className="flex-1 min-w-0 flex items-center justify-center gap-1.5 rounded-md border border-white/5 bg-[#090A0F] px-3 py-1 font-mono text-[11px] text-[#94A3B8]">
                  <Lock className="h-3 w-3 shrink-0 text-emerald-400" />
                  <span className="truncate">{project.displayHost}</span>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#475569] transition-colors group-hover/shot:text-[#38BDF8]" />
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#090A0F]">
                <Image
                  src={project.image}
                  alt={`${project.title} live production screenshot`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover/shot:scale-[1.02]"
                />
              </div>
            </a>
          </div>
        </div>

        {/* 2-Stage Verification Funnel Pipeline */}
        <div className="relative mt-9 pt-8 border-t border-white/10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>2-Stage Verification Funnel Architecture</span>
            </span>
            <span className="font-mono text-[11px] text-[#475569]">
              Deterministic math gate before LLM reasoning
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {project.pipeline.map((node, idx) => (
              <div
                key={node.step}
                className="relative flex flex-col justify-between rounded-xl border border-white/10 bg-[#090A0F]/75 p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#38BDF8]">
                      {node.step}
                    </span>
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#94A3B8]">
                      {node.badge}
                    </span>
                  </div>
                  <h4 className="mt-2.5 font-display text-sm font-semibold text-[#F8FAFC]">
                    {node.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                    {node.detail}
                  </p>
                </div>

                {idx < project.pipeline.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 h-4 w-4 rounded-full bg-[#0C1222] text-[#38BDF8]"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Isolated Microservices Breakdown */}
        <div className="relative mt-8 pt-8 border-t border-white/10">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#475569]">
            Isolated Monorepo Services &amp; Unique Stack
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {project.services.map((service) => {
              const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Layers;
              const style = SERVICE_STYLES[service.accent];
              return (
                <div
                  key={service.id}
                  className={`rounded-xl border bg-[#090A0F]/65 p-5 ${style.border}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${style.iconBg}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[11px] text-[#475569]">
                      {service.directory}
                    </span>
                  </div>

                  <h4
                    className={`mt-3.5 font-display text-base font-semibold ${style.label}`}
                  >
                    {service.label}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                    {service.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.tech.map((t) => (
                      <span
                        key={t}
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] ${style.chip}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Broker & Market Data Integrations */}
        <div className="relative mt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-5 border-t border-white/10">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#475569]">
            One-Click Execution &amp; Data Integrations
          </span>
          <div className="flex flex-wrap gap-2">
            {project.integrations.map((name) => (
              <span
                key={name}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#F8FAFC]/85"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export function Work() {
  const [filter, setFilter] = useState<WorkFilter>("All");

  const showFlagship = filter === "All" || filter === "Full-Stack Apps";
  const showFreelance = filter === "All" || filter === "Freelance Work";

  return (
    <section id="work" className="relative py-20 md:py-28">
      {/* Subtle alternating ambient glows (indigo + cyan + violet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-24 h-96 w-96 rounded-full bg-[#6366F1] blur-[120px] opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-28 h-96 w-96 rounded-full bg-[#38BDF8] blur-[120px] opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-[12%] h-80 w-80 rounded-full bg-[#A855F7] blur-[120px] opacity-15"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          label="Work"
          title="Selected Work"
          subtitle="Full-stack web applications and production freelance engineering."
        />

        {/* Interactive filter tabs with layoutId pill indicator */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="mb-10 flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#11131C]/55 p-1.5 backdrop-blur-md w-fit max-w-full"
        >
          {WORK_FILTERS.map((item) => {
            const isActive = filter === item;
            return (
              <motion.button
                key={item}
                type="button"
                role="tab"
                aria-selected={isActive}
                whileTap={{ scale: 0.97 }}
                onClick={() => setFilter(item)}
                className={`relative inline-flex items-center rounded-xl px-4 py-2 font-mono text-xs transition-colors ${
                  isActive
                    ? "text-[#090A0F] font-semibold"
                    : "text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#38BDF8]"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{item}</span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_CINEMATIC }}
            className="space-y-20"
          >
            {/* Part A — Full-Stack & Featured Projects */}
            {showFlagship && (
              <div>
                <div className="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs uppercase tracking-[0.2em] text-[#475569]">
                  <span className="text-[#38BDF8] whitespace-nowrap shrink-0">
                    Part A
                  </span>
                  <span className="shrink-0" aria-hidden="true">
                    —
                  </span>
                  <span>Full-Stack Apps</span>
                </div>

                <FlagshipStack projects={FLAGSHIP_PROJECTS} />
              </div>
            )}

            {/* Part B — Freelance Work */}
            {showFreelance && (
              <div>
                <div className="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs uppercase tracking-[0.2em] text-[#475569]">
                  <span className="text-emerald-300 whitespace-nowrap shrink-0">
                    Part B
                  </span>
                  <span className="shrink-0" aria-hidden="true">
                    —
                  </span>
                  <span>Freelance Work</span>
                </div>

                <div className="space-y-8">
                  {FREELANCE_PROJECTS.map((project) => (
                    <FreelanceShowcaseCard key={project.id} project={project} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
