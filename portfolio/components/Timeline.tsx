"use client";

import { motion } from "framer-motion";
import { experienceTimeline, projectTimeline } from "@/data/timeline";

export function Timeline() {
  return (
    <section className="section-shell border-t border-ink-800">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="eyebrow mb-4"
      >
        Timeline
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="max-w-2xl font-display text-display-md font-semibold text-ink-50"
      >
        Experience and projects, side by side.
      </motion.h2>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="eyebrow mb-6">Experience</h3>
          <div className="border-l border-ink-800 pl-8">
            {experienceTimeline.map((entry, index) => (
              <motion.div
                key={entry.hash}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative pb-10 last:pb-0"
              >
                <span className="absolute -left-[calc(2rem+5px)] top-1 h-2.5 w-2.5 rounded-full border-2 border-signal bg-ink-950" />
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-xs text-signal">{entry.hash}</span>
                  <span className="font-mono text-xs text-ink-500">{entry.date}</span>
                </div>
                <p className="mt-2 font-display font-medium text-ink-50">{entry.title}</p>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-400">
                  {entry.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="eyebrow mb-6">Projects</h3>
          <div className="border-l border-ink-800 pl-8">
            {projectTimeline.map((entry, index) => (
              <motion.div
                key={entry.hash}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative pb-10 last:pb-0"
              >
                <span className="absolute -left-[calc(2rem+5px)] top-1 h-2.5 w-2.5 rounded-full border-2 border-signal bg-ink-950" />
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-xs text-signal">{entry.hash}</span>
                  <span className="font-mono text-xs text-ink-500">{entry.date}</span>
                </div>
                <p className="mt-2 font-display font-medium text-ink-50">{entry.title}</p>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-400">
                  {entry.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
