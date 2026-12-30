"use client";

import {
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type RefObject,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Bell,
  CheckCheck,
  CreditCard,
  Globe,
  Lock,
  MessageSquare,
  Package,
  Radio,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Users,
} from "lucide-react";
import {
  DEMO_WEBSITES,
  FLAGSHIP_PROJECTS,
  type DemoWebsite,
  type FlagshipProject,
} from "@/lib/data";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";
import { MagneticButton } from "./MagneticButton";
import {
  EASE_CINEMATIC,
  SPRING_TILT,
  useCanUsePointerMotion,
} from "./motion/motionUtils";

type WorkFilter = "All" | "Full-Stack Apps" | "UI / Demo Websites";

const WORK_FILTERS: WorkFilter[] = [
  "All",
  "Full-Stack Apps",
  "UI / Demo Websites",
];

function TechStorePreview() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#090A0F] p-4 sm:p-5">
      {/* Subtle cyan ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#38BDF8]/18 blur-3xl"
      />

      {/* Minimal app bar */}
      <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#38BDF8]/15 text-[#38BDF8]">
            <ShoppingBag className="h-3.5 w-3.5" />
          </span>
          <span className="font-display text-sm font-semibold text-[#F8FAFC]">
            TechStore
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[10px] text-[#38BDF8]">
            <Bell className="h-2.5 w-2.5" />
            Live
          </span>
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
      </div>

      {/* Architectural UI modules reflecting real features */}
      <div className="relative mt-4 grid grid-cols-12 gap-3">
        <div className="col-span-7 rounded-xl border border-white/10 bg-[#11131C]/80 p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#475569]">
              Storefront &amp; Cart
            </span>
            <Package className="h-3.5 w-3.5 text-[#38BDF8]" />
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-10 rounded-lg border border-white/5 bg-white/[0.03] px-2.5 flex items-center justify-between">
              <span className="h-2 w-20 rounded-full bg-white/20" />
              <span className="h-2 w-8 rounded-full bg-[#38BDF8]/40" />
            </div>
            <div className="h-10 rounded-lg border border-white/5 bg-white/[0.03] px-2.5 flex items-center justify-between">
              <span className="h-2 w-24 rounded-full bg-white/15" />
              <span className="h-2 w-10 rounded-full bg-white/15" />
            </div>
          </div>
          <div className="mt-3 h-7 rounded-lg bg-[#38BDF8]/15 border border-[#38BDF8]/30 flex items-center justify-center font-mono text-[10px] text-[#38BDF8]">
            Cashfree Checkout
          </div>
        </div>

        <div className="col-span-5 flex flex-col gap-3">
          <div className="flex-1 rounded-xl border border-white/10 bg-[#11131C]/80 p-3">
            <CreditCard className="h-3.5 w-3.5 text-[#38BDF8]" />
            <p className="mt-2 font-mono text-[10px] text-[#F8FAFC]">
              Payments
            </p>
            <p className="mt-0.5 text-[10px] text-[#475569]">Cashfree API</p>
          </div>
          <div className="flex-1 rounded-xl border border-white/10 bg-[#11131C]/80 p-3">
            <Truck className="h-3.5 w-3.5 text-[#818CF8]" />
            <p className="mt-2 font-mono text-[10px] text-[#F8FAFC]">
              Logistics
            </p>
            <p className="mt-0.5 text-[10px] text-[#475569]">Shiprocket API</p>
          </div>
        </div>
      </div>

      {/* Bottom status strip */}
      <div className="relative mt-3 flex flex-wrap items-center gap-2">
        {["Wishlist", "Orders", "Addresses", "Admin"].map((chip) => (
          <span
            key={chip}
            className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#94A3B8]"
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

function ChatAppPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#090A0F] p-4 sm:p-5">
      {/* Subtle violet ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-10 h-44 w-44 rounded-full bg-[#818CF8]/20 blur-3xl"
      />

      {/* Minimal app bar */}
      <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#818CF8]/15 text-[#818CF8]">
            <MessageSquare className="h-3.5 w-3.5" />
          </span>
          <span className="font-display text-sm font-semibold text-[#F8FAFC]">
            ChatApp
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#818CF8]/30 bg-[#818CF8]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#818CF8]">
          <Radio className="h-2.5 w-2.5" />
          Socket.io
        </span>
      </div>

      {/* Chat interface representation */}
      <div className="relative mt-4 grid grid-cols-12 gap-3">
        {/* Rooms column */}
        <div className="col-span-4 space-y-2 rounded-xl border border-white/10 bg-[#11131C]/80 p-2.5">
          <div className="flex items-center gap-1.5 px-1 font-mono text-[9px] uppercase tracking-wider text-[#475569]">
            <Users className="h-3 w-3" />
            <span>Channels</span>
          </div>
          <div className="rounded-lg border border-[#818CF8]/35 bg-[#818CF8]/12 px-2 py-2">
            <div className="h-1.5 w-12 rounded-full bg-[#F8FAFC]/80" />
            <div className="mt-1.5 h-1.5 w-8 rounded-full bg-[#818CF8]/60" />
          </div>
          <div className="rounded-lg border border-white/5 bg-white/[0.02] px-2 py-2">
            <div className="h-1.5 w-10 rounded-full bg-white/25" />
            <div className="mt-1.5 h-1.5 w-14 rounded-full bg-white/10" />
          </div>
          <div className="rounded-lg border border-white/5 bg-white/[0.02] px-2 py-2">
            <div className="h-1.5 w-11 rounded-full bg-white/20" />
          </div>
        </div>

        {/* Message stream */}
        <div className="col-span-8 flex flex-col justify-between gap-2.5 rounded-xl border border-white/10 bg-[#11131C]/80 p-3">
          <div className="space-y-2.5">
            <div className="max-w-[78%] rounded-xl rounded-tl-sm border border-white/10 bg-white/[0.04] px-3 py-2">
              <div className="h-1.5 w-24 rounded-full bg-white/30" />
              <div className="mt-1.5 h-1.5 w-16 rounded-full bg-white/15" />
            </div>
            <div className="ml-auto max-w-[78%] rounded-xl rounded-tr-sm border border-[#818CF8]/30 bg-[#818CF8]/15 px-3 py-2">
              <div className="h-1.5 w-20 rounded-full bg-[#F8FAFC]/80" />
              <div className="mt-1 flex justify-end">
                <CheckCheck className="h-3 w-3 text-[#38BDF8]" />
              </div>
            </div>
            <div className="max-w-[65%] rounded-xl rounded-tl-sm border border-white/10 bg-white/[0.04] px-3 py-2">
              <div className="h-1.5 w-18 rounded-full bg-white/25" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#090A0F]/80 px-2.5 py-1.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] text-[#475569]">
              <ShieldCheck className="h-3 w-3 text-[#38BDF8]" />
              Better Auth session
            </span>
            <span className="h-4 w-4 rounded-md bg-[#818CF8]/25 border border-[#818CF8]/40" />
          </div>
        </div>
      </div>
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
      transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
      className="relative overflow-hidden rounded-xl will-change-[clip-path]"
    >
      {/* Subtle leading-edge wipe glow */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.9, y: "100%" }}
          whileInView={{ opacity: 0, y: "-10%" }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.95, ease: EASE_CINEMATIC }}
          className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-16 blur-xl ${
            isViolet
              ? "bg-gradient-to-b from-[#818CF8]/45 to-transparent"
              : "bg-gradient-to-b from-[#38BDF8]/45 to-transparent"
          }`}
        />
      )}

      <motion.div
        initial={
          prefersReducedMotion ? { scale: 1, y: 0 } : { scale: 1.08, y: 22 }
        }
        whileInView={{ scale: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 1.0, ease: EASE_CINEMATIC }}
        className="transition-transform duration-500 ease-out group-hover:scale-[1.025] will-change-transform"
      >
        {projectId === "techstore" ? <TechStorePreview /> : <ChatAppPreview />}
      </motion.div>
    </motion.div>
  );
}

/**
 * Sticky card wrapper that scales down (1 -> 0.94), dims (1 -> 0.55),
 * and blurs (0px -> 4px) as the following card scrolls up to cover it.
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
    <div data-cursor="project">
      <SpotlightCard
        tiltStrength={2.2}
      spotlightColor={
        isViolet ? "rgba(129, 140, 248, 0.16)" : "rgba(56, 189, 248, 0.14)"
      }
      borderGlowColor={
        isViolet ? "rgba(129, 140, 248, 0.58)" : "rgba(56, 189, 248, 0.52)"
      }
      className="bg-[#0C1222]/92 p-5 sm:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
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

          {/* Live link CTA */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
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
            <span className="truncate font-mono text-xs text-[#475569]">
              {project.liveUrl.replace("https://", "")}
            </span>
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
              ? { opacity: 1 }
              : { opacity: 0, y: 60, rotateX: 10 }
          }
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.78, ease: EASE_CINEMATIC }}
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
  const opacity = useTransform(smoothProgress, [0, 1], [1, 0.55]);
  // GPU-composited frosted dim veil instead of animating filter: blur() on the subtree
  const veilOpacity = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={slotRef}
      className="sticky top-24 [perspective:1200px]"
      style={{ zIndex }}
    >
      <motion.div
        initial={{ opacity: 0, y: 60, rotateX: 10 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.78, ease: EASE_CINEMATIC }}
        style={{ transformOrigin: "50% 100%" }}
        className="will-change-transform"
      >
        <motion.article
          style={{
            scale,
            opacity,
            transformOrigin: "50% 0%",
          }}
          className="relative will-change-transform"
        >
          {children}
          <motion.div
            aria-hidden="true"
            style={{ opacity: veilOpacity }}
            className="pointer-events-none absolute inset-0 z-20 rounded-2xl bg-[#070913]/48 backdrop-blur-[3px] will-change-[opacity]"
          />
        </motion.article>
      </motion.div>
    </div>
  );
}

function FlagshipStack({ projects }: { projects: FlagshipProject[] }) {
  const slot0Ref = useRef<HTMLDivElement>(null);
  const slot1Ref = useRef<HTMLDivElement>(null);
  const slotRefs = [slot0Ref, slot1Ref];

  return (
    <div className="relative flex flex-col gap-16 sm:gap-24 pb-6">
      {projects.map((project, idx) => (
        <FlagshipStickyCard
          key={project.id}
          project={project}
          index={idx}
          slotRef={slotRefs[idx]}
          nextSlotRef={idx < projects.length - 1 ? slotRefs[idx + 1] : null}
        />
      ))}
    </div>
  );
}

function DemoMiniScene({ site }: { site: DemoWebsite }) {
  const { accent, bgFrom, bgTo } = site.palette;

  return (
    <div
      className="relative h-40 w-full overflow-hidden p-4"
      style={{
        background: `linear-gradient(145deg, ${bgFrom} 0%, ${bgTo} 100%)`,
      }}
    >
      {/* Accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full blur-2xl opacity-35 transition-opacity duration-500 group-hover:opacity-60"
        style={{ backgroundColor: accent }}
      />

      {/* Distinct architectural layout per site */}
      {site.variant === "ivora" && (
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span
              className="font-display text-xs tracking-[0.26em] uppercase"
              style={{ color: accent }}
            >
              IVORA
            </span>
            <span className="flex gap-1">
              <span className="h-1 w-4 rounded-full bg-white/20" />
              <span className="h-1 w-4 rounded-full bg-white/20" />
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2.5 w-32 rounded-sm bg-white/85" />
            <div className="h-2 w-24 rounded-sm bg-white/25" />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-7 rounded-md border border-white/10 bg-white/[0.04]" />
            <div
              className="h-7 rounded-md border bg-white/[0.05]"
              style={{ borderColor: `${accent}45` }}
            />
            <div className="h-7 rounded-md border border-white/10 bg-white/[0.04]" />
          </div>
        </div>
      )}

      {site.variant === "ironform" && (
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span
              className="font-display text-xs font-bold tracking-[0.2em]"
              style={{ color: accent }}
            >
              IRONFORM
            </span>
            <span
              className="h-4 w-10 rounded-sm border"
              style={{ borderColor: `${accent}60` }}
            />
          </div>
          <div className="flex items-end gap-2">
            <div className="flex-1 space-y-1.5">
              <div className="h-3.5 w-full rounded-sm bg-white/85" />
              <div
                className="h-2 w-3/4 rounded-sm"
                style={{ backgroundColor: `${accent}90` }}
              />
            </div>
            <div className="flex items-end gap-1 h-12">
              <span className="w-2.5 h-5 rounded-t-sm bg-white/20" />
              <span
                className="w-2.5 h-10 rounded-t-sm"
                style={{ backgroundColor: accent }}
              />
              <span className="w-2.5 h-7 rounded-t-sm bg-white/30" />
            </div>
          </div>
          <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-2/3" style={{ backgroundColor: accent }} />
          </div>
        </div>
      )}

      {site.variant === "motionyard" && (
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-white/90">
              MOTION<span style={{ color: accent }}>YARD</span>
            </span>
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: accent }}
            />
          </div>
          <div className="grid grid-cols-5 gap-1.5 items-center">
            <div className="col-span-3 space-y-1.5">
              <div className="h-3 w-28 rounded-sm bg-white/80" />
              <div
                className="h-3 w-20 rounded-sm"
                style={{ backgroundColor: accent }}
              />
            </div>
            <div
              className="col-span-2 h-14 rounded-lg border bg-white/[0.03]"
              style={{ borderColor: `${accent}45` }}
            />
          </div>
          <div className="flex gap-1.5">
            <span className="h-1.5 flex-1 rounded-full bg-white/15" />
            <span className="h-1.5 flex-1 rounded-full bg-white/15" />
            <span
              className="h-1.5 flex-1 rounded-full"
              style={{ backgroundColor: `${accent}80` }}
            />
          </div>
        </div>
      )}

      {site.variant === "medicure" && (
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-display text-xs font-semibold text-white/90">
              <span
                className="flex h-3.5 w-3.5 items-center justify-center rounded-sm text-[9px] font-bold text-[#090A0F]"
                style={{ backgroundColor: accent }}
              >
                +
              </span>
              Medicure
            </span>
            <span className="h-1.5 w-8 rounded-full bg-white/20" />
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 flex items-center justify-between gap-2">
            <div className="space-y-1.5 flex-1">
              <div className="h-2 w-24 rounded-full bg-white/75" />
              <div className="h-1.5 w-16 rounded-full bg-white/25" />
            </div>
            <div
              className="h-6 w-14 rounded-full opacity-80"
              style={{
                backgroundColor: `${accent}35`,
                border: `1px solid ${accent}65`,
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-5 rounded-md border border-white/10 bg-white/[0.03]" />
            <div className="h-5 rounded-md border border-white/10 bg-white/[0.03]" />
          </div>
        </div>
      )}

      {site.variant === "forma" && (
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span
              className="font-display text-xs tracking-[0.34em]"
              style={{ color: accent }}
            >
              FORMA
            </span>
            <span
              className="h-px w-8"
              style={{ backgroundColor: `${accent}60` }}
            />
          </div>
          <div className="grid grid-cols-12 gap-2 items-end">
            <div className="col-span-5 h-16 rounded-t-full border border-white/15 bg-white/[0.04]" />
            <div className="col-span-7 space-y-2 pb-1">
              <div className="h-2 w-full rounded-sm bg-white/75" />
              <div className="h-1.5 w-3/4 rounded-sm bg-white/25" />
              <div
                className="h-1.5 w-1/2 rounded-sm"
                style={{ backgroundColor: `${accent}80` }}
              />
            </div>
          </div>
        </div>
      )}

      {site.variant === "aaven" && (
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs tracking-[0.18em] text-white/90">
              AAVEN <span style={{ color: accent }}>Living</span>
            </span>
            <span className="h-1.5 w-6 rounded-full bg-white/20" />
          </div>
          <div className="grid grid-cols-3 gap-1.5 h-16">
            <div
              className="col-span-2 rounded-lg border bg-white/[0.04]"
              style={{ borderColor: `${accent}40` }}
            />
            <div className="flex flex-col gap-1.5">
              <div className="flex-1 rounded-md border border-white/10 bg-white/[0.03]" />
              <div
                className="flex-1 rounded-md border bg-white/[0.06]"
                style={{ borderColor: `${accent}50` }}
              />
            </div>
          </div>
          <div className="h-1.5 w-20 rounded-full bg-white/25" />
        </div>
      )}
    </div>
  );
}

function DemoCard({
  site,
  index,
  canUsePointer,
}: {
  site: DemoWebsite;
  index: number;
  canUsePointer: boolean;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const prefersReducedMotion = useReducedMotion();
  // Diagonal wave delay across 3x2 grid (col + row)
  const diagonalDelay = ((index % 3) + Math.floor(index / 3)) * 0.08;

  // Internal preview parallax + zoom driven by mouse position
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const targetScale = useMotionValue(1);

  const previewX = useSpring(
    useTransform(normX, [-0.5, 0.5], [10, -10]),
    SPRING_TILT
  );
  const previewY = useSpring(
    useTransform(normY, [-0.5, 0.5], [8, -8]),
    SPRING_TILT
  );
  const previewScale = useSpring(targetScale, {
    stiffness: 210,
    damping: 26,
  });

  const handleMouseEnter = () => {
    if (!canUsePointer) return;
    targetScale.set(1.1);
  };

  const handleMouseMove = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (!canUsePointer) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (rect) {
      normX.set((e.clientX - rect.left) / rect.width - 0.5);
      normY.set((e.clientY - rect.top) / rect.height - 0.5);
    }
  };

  const handleMouseLeave = () => {
    normX.set(0);
    normY.set(0);
    targetScale.set(1);
  };

  return (
    <motion.a
      ref={cardRef}
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="project"
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, scale: 0.92, y: 35 }
      }
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      whileTap={{ scale: 0.97 }}
      transition={{
        duration: 0.58,
        delay: diagonalDelay,
        ease: EASE_CINEMATIC,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="block h-full"
    >
      <SpotlightCard
        tiltStrength={5.5}
        borderGlowColor={`${site.palette.accent}99`}
        spotlightColor={`${site.palette.accent}24`}
        className="h-full flex flex-col"
      >
        {/* Subtle diagonal shimmer sweep on hover */}
        <div
          aria-hidden="true"
          className="demo-shimmer pointer-events-none absolute inset-y-0 left-0 z-30 w-1/3 bg-gradient-to-r from-transparent via-white/14 to-transparent opacity-0 will-change-transform"
        />

        {/* Dark browser chrome header */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0D0F17]/90 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
          </div>
          <div className="flex-1 min-w-0 flex items-center gap-1.5 rounded-md border border-white/5 bg-[#090A0F]/80 px-2 py-0.5 font-mono text-[10px] text-[#475569]">
            <Lock className="h-2.5 w-2.5 shrink-0" />
            <span className="truncate">{site.displayHost}</span>
          </div>
        </div>

        {/* Preview scene with internal parallax zoom */}
        <div className="overflow-hidden border-b border-white/5">
          <motion.div
            style={
              canUsePointer
                ? { x: previewX, y: previewY, scale: previewScale }
                : undefined
            }
            className="will-change-transform"
          >
            <DemoMiniScene site={site} />
          </motion.div>
        </div>

        {/* Footer caption */}
        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <div className="min-w-0">
            <h4 className="font-display text-base font-semibold tracking-tight text-[#F8FAFC] truncate">
              {site.title}
            </h4>
            <p className="font-mono text-[11px] text-[#475569] truncate">
              {site.displayHost}
            </p>
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#94A3B8] transition-colors group-hover:border-[#38BDF8]/40 group-hover:text-[#38BDF8]">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </SpotlightCard>
    </motion.a>
  );
}

export function Work() {
  const [filter, setFilter] = useState<WorkFilter>("All");
  const canUsePointer = useCanUsePointerMotion();

  const showFlagship = filter === "All" || filter === "Full-Stack Apps";
  const showDemos = filter === "All" || filter === "UI / Demo Websites";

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
          subtitle="Flagship full-stack applications and curated UI demo websites."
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
            {/* Part A — Flagship Full-Stack Projects with sticky stacking choreography */}
            {showFlagship && (
              <div>
                <div className="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs uppercase tracking-[0.2em] text-[#475569]">
                  <span className="text-[#38BDF8] whitespace-nowrap shrink-0">
                    Part A
                  </span>
                  <span className="shrink-0" aria-hidden="true">
                    —
                  </span>
                  <span>Flagship Full-Stack Projects</span>
                </div>

                <FlagshipStack projects={FLAGSHIP_PROJECTS} />
              </div>
            )}

            {/* Part B — UI & Design Reference Demo Websites (3x2 grid) */}
            {showDemos && (
              <div>
                <div className="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs uppercase tracking-[0.2em] text-[#475569]">
                  <span className="text-[#38BDF8] whitespace-nowrap shrink-0">
                    Part B
                  </span>
                  <span className="shrink-0" aria-hidden="true">
                    —
                  </span>
                  <span>UI &amp; Design Reference Demo Websites</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {DEMO_WEBSITES.map((site, idx) => (
                    <DemoCard
                      key={site.id}
                      site={site}
                      index={idx}
                      canUsePointer={canUsePointer}
                    />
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
