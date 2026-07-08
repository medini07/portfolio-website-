"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-ink-800"
    >
      {/* Subtle ambient background — two slow, low-opacity gradient fields.
          Kept faint and far from the type so it reads as atmosphere, not decoration. */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute -left-40 top-0 h-[36rem] w-[36rem] rounded-full bg-signal/10 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-ink-600/10 blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="section-shell grid items-center gap-16 !py-32 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="eyebrow mb-6"
          >
            Available for full-time roles, 2026
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-display-xl font-semibold text-ink-50"
          >
            Medini
            <br />
            Budhalakoti
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex items-center gap-3"
          >
            {/* Signature element: a signal pulse — a nod to telecom/AI signal
                processing, standing in for the generic gradient-underline. */}
            <span className="h-px w-10 origin-left animate-pulse_line bg-signal" />
            <p className="font-mono text-sm text-ink-300">
              Computer Science Engineer · AI &amp; Machine Learning
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-lg text-base leading-relaxed text-ink-400"
          >
            I build systems that clean up after messy real-world data — from AI-assisted
            regression testing on Nokia&apos;s telecom network stack, to computer vision models
            that judge whether your produce is still good. Currently finishing a B.Tech in AI
            &amp; ML at Manipal University Jaipur.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowRight size={16} strokeWidth={2} />
            </a>
            <a href="#contact" className="btn-secondary">
              <Mail size={16} strokeWidth={1.75} />
              Contact Me
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-ink-800 bg-ink-900 shadow-2xl shadow-black/40"
        >
          {/* Replace src with a real professional headshot. */}
          <img
            src="/images/profile.png"
            alt="Portrait of Medini Budhalakoti"
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
