"use client";

import { motion } from "framer-motion";

const SKILLS = [
  "Python",
  "TypeScript",
  "TensorFlow",
  "PyTorch",
  "OpenCV",
  "SQL",
  "TCL",
  "Robot Framework",
  "Next.js",
  "Git",
  "Algorithms & DS",
  "Competitive Programming",
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

export function About() {
  return (
    <section id="about" className="section-shell">
      <motion.p {...fadeUp} className="eyebrow mb-4">
        About
      </motion.p>

      <motion.h2
        {...fadeUp}
        className="max-w-2xl font-display text-display-md font-semibold text-ink-50"
      >
        I like problems where the data is messy and the constraints are real.
      </motion.h2>

      <motion.p {...fadeUp} className="mt-6 max-w-2xl text-ink-400 leading-relaxed">
        My work sits between machine learning and the unglamorous engineering that makes it
        usable — cleaning test suites, wrangling imbalanced datasets, and shipping models that
        hold up outside a notebook. I spend the rest of my time on competitive programming,
        which is mostly where I learned to be honest about whether a solution actually works.
      </motion.p>

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <motion.div {...fadeUp}>
          <h3 className="eyebrow mb-4">Education</h3>
          <div className="rounded-xl border border-ink-800 bg-ink-900 p-6">
            <p className="font-display font-medium text-ink-50">
              B.Tech, Artificial Intelligence &amp; Machine Learning
            </p>
            <p className="mt-1 text-sm text-ink-400">Manipal University Jaipur · 2022 — Present</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-400">
              Department of AI &amp; ML. Coursework in algorithms, machine learning, databases,
              and systems, with consistent focus on applied projects over theory alone.
            </p>
          </div>
        </motion.div>

        <motion.div {...fadeUp}>
          <h3 className="eyebrow mb-4">Experience</h3>
          <div className="rounded-xl border border-ink-800 bg-ink-900 p-6">
            <p className="font-display font-medium text-ink-50">
              Major Project Intern — Nokia Networks
            </p>
            <p className="mt-1 text-sm text-ink-400">Cloud Mobility Management (CMM) Team</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-400">
              Working under Dr. Noopur Tyagi on AI-assisted regression script cleanup and
              duplicate customer-issue detection across 4G/5G test environments, using IOTA,
              Robot Framework, and TCL.
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div {...fadeUp} className="mt-16">
        <h3 className="eyebrow mb-5">Technical Skills</h3>
        <div className="flex flex-wrap gap-2.5">
          {SKILLS.map((skill) => (
            <span key={skill} className="badge">
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
