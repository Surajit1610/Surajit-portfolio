"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  AtSign,
  Check,
  Copy,
  Globe,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { QUICK_DETAILS } from "@/lib/data";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";
import { MagneticButton } from "./MagneticButton";
import { useToast } from "./ToastProvider";
import { EASE_CINEMATIC } from "./motion/motionUtils";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const { showToast } = useToast();
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [copiedHandle, setCopiedHandle] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    // Simulated client-side submit with toast feedback
    window.setTimeout(() => {
      setSubmitting(false);
      setName("");
      setEmail("");
      setMessage("");
      showToast("Message received (demo preview). Reach out directly via email anytime!");
    }, 550);
  };

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(QUICK_DETAILS.handle);
      setCopiedHandle(true);
      showToast(`Copied handle "${QUICK_DETAILS.handle}"`);
      window.setTimeout(() => setCopiedHandle(false), 2000);
    } catch {
      showToast("Could not copy handle automatically", "info");
    }
  };

  return (
    <section id="contact" className="relative py-20 md:py-28">
      {/* Subtle alternating ambient glows (indigo + cyan) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -left-24 h-80 w-80 rounded-full bg-[#6366F1] blur-[120px] opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-80 w-[640px] max-w-full rounded-full bg-[#38BDF8] blur-[120px] opacity-15"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="06"
          label="Contact"
          title="Let's build something fast, scalable, and memorable."
          subtitle="Open to internships, full-stack roles, and interesting collaborations."
          wordSplit
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Minimalist contact form — glides in symmetrically from left */}
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
            className="lg:col-span-7 will-change-transform"
          >
            <SpotlightCard tiltStrength={1.6} className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Name */}
                <div className="relative group/field">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    autoComplete="name"
                    className="peer w-full bg-transparent pb-3 text-[15px] text-[#F8FAFC] placeholder:text-[#475569] outline-none"
                  />
                  {/* Input bottom border drawing scaleX: 0 -> 1 */}
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.7, delay: 0.14, ease: EASE_CINEMATIC }}
                    className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left bg-white/15 will-change-transform"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#38BDF8] to-[#818CF8] transition-transform duration-300 peer-focus:scale-x-100"
                  />
                  {errors.name && (
                    <p className="mt-2 font-mono text-[11px] text-[#F87171]">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="relative group/field">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="peer w-full bg-transparent pb-3 text-[15px] text-[#F8FAFC] placeholder:text-[#475569] outline-none"
                  />
                  {/* Input bottom border drawing scaleX: 0 -> 1 */}
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.7, delay: 0.24, ease: EASE_CINEMATIC }}
                    className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left bg-white/15 will-change-transform"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#38BDF8] to-[#818CF8] transition-transform duration-300 peer-focus:scale-x-100"
                  />
                  {errors.email && (
                    <p className="mt-2 font-mono text-[11px] text-[#F87171]">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="relative group/field">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message)
                        setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tell me about the role, project, or idea..."
                    className="peer w-full resize-none bg-transparent pb-3 text-[15px] text-[#F8FAFC] placeholder:text-[#475569] outline-none"
                  />
                  {/* Input bottom border drawing scaleX: 0 -> 1 */}
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.7, delay: 0.34, ease: EASE_CINEMATIC }}
                    className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left bg-white/15 will-change-transform"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#38BDF8] to-[#818CF8] transition-transform duration-300 peer-focus:scale-x-100"
                  />
                  {errors.message && (
                    <p className="mt-2 font-mono text-[11px] text-[#F87171]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <MagneticButton strength={10} innerStrength={0.3}>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#090A0F] transition-colors hover:bg-[#7DD3FC] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <Send className="h-4 w-4" />
                      <span>{submitting ? "Sending..." : "Send Message"}</span>
                    </button>
                  </MagneticButton>

                  <span className="font-mono text-[11px] text-[#475569]">
                    Client-side demo form · Instant feedback
                  </span>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>

          {/* Direct contact links — glides in symmetrically from right */}
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_CINEMATIC }}
            className="lg:col-span-5 will-change-transform"
          >
            <SpotlightCard
              tiltStrength={3.5}
              spotlightColor="rgba(99, 102, 241, 0.16)"
              borderGlowColor="rgba(99, 102, 241, 0.55)"
              borderHoverClassName="hover:border-indigo-400/40"
              className="p-6 sm:p-7"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
                Direct Channels
              </span>

              <div className="mt-5 divide-y divide-white/10">
                <a
                  href={`mailto:${QUICK_DETAILS.email}`}
                  className="group/link flex items-center justify-between gap-3 py-4 transition-colors hover:text-[#38BDF8]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#38BDF8]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#475569]">
                        Email
                      </p>
                      <p className="truncate text-sm text-[#F8FAFC] group-hover/link:text-[#38BDF8] transition-colors">
                        {QUICK_DETAILS.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#475569] transition-colors group-hover/link:text-[#38BDF8]" />
                </a>

                <a
                  href={QUICK_DETAILS.phoneHref}
                  className="group/link flex items-center justify-between gap-3 py-4 transition-colors hover:text-[#38BDF8]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#38BDF8]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#475569]">
                        Phone
                      </p>
                      <p className="text-sm text-[#F8FAFC] group-hover/link:text-[#38BDF8] transition-colors">
                        {QUICK_DETAILS.phone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#475569] transition-colors group-hover/link:text-[#38BDF8]" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyHandle}
                  className="group/link flex w-full items-center justify-between gap-3 py-4 text-left transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#818CF8]">
                      <AtSign className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#475569]">
                        Handle
                      </p>
                      <p className="font-mono text-sm text-[#F8FAFC] group-hover/link:text-[#818CF8] transition-colors">
                        {QUICK_DETAILS.handle}
                      </p>
                    </div>
                  </div>
                  {copiedHandle ? (
                    <Check className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 text-[#475569] transition-colors group-hover/link:text-[#818CF8]" />
                  )}
                </button>

                <a
                  href={QUICK_DETAILS.previousPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link flex items-center justify-between gap-3 pt-4 pb-1 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#38BDF8]">
                      <Globe className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#475569]">
                        Previous Portfolio
                      </p>
                      <p className="truncate text-sm text-[#F8FAFC] group-hover/link:text-[#38BDF8] transition-colors">
                        portfolio-sm-seven.vercel.app
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#475569] transition-colors group-hover/link:text-[#38BDF8]" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
