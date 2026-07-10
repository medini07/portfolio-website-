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
              B.Tech in Computer Science Engineering with AI &amp; ML Honors
            </p>
            <p className="mt-1 text-sm text-ink-400">Manipal University Jaipur · 2022 — 2026</p>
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
              Student Intern — Packet Core CNS
            </p>
            <p className="mt-1 text-sm text-ink-400">Nokia CMM Functional Test organisation · Aug 2025 — Jun 2026</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-400">
              Worked within the team that validates the cloud-native packet-core function
              responsible for subscriber mobility across both 4G LTE and 5G NR networks.
              Day-to-day work spanned authoring and modifying TCL- and Robot-Framework-based
              regression test suites, bringing up containerised CMM lab deployments,
              debugging signalling flows against NETCONF/YANG configuration, and reproducing
              Critical Customer Issues (CCIs) from production traces.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-400">
              A distinctive thread across the work was the systematic use of Cursor as an
              AI-native editor for directory-wide regression cleanup and CCI duplication,
              compressing maintenance cycles that previously ran in days into hours.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-ink-800 bg-ink-900 p-6">
            <p className="font-display font-medium text-ink-50">
              Practical Trainee — Intel Digital Readiness
            </p>
            <p className="mt-1 text-sm text-ink-400">Online · May 2025 — July 2025</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-400">
              Built an end-to-end NLP/ML project under Intel's academic SDLC methodology,
              including a sentiment classifier and chatbot with 88–90% accuracy on 5,000+
              text samples. Designed an AI-powered Streamlit web app with a feedback analyzer
              and query-based chatbot, tested by 10+ users.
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
