"use client";

import { motion } from "framer-motion";
import { GraduationCap, Building2, FolderGit2 } from "lucide-react";
import { timeline } from "@/data/timeline";

const ICONS = {
  education: GraduationCap,
  internship: Building2,
  project: FolderGit2,
};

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
        A short log.
      </motion.h2>

      <div className="mt-14 border-l border-ink-800 pl-8">
        {timeline.map((entry, index) => {
          const Icon = ICONS[entry.type];
          return (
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
                <Icon size={14} strokeWidth={1.75} className="text-ink-500" />
              </div>
              <p className="mt-2 font-display font-medium text-ink-50">{entry.title}</p>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-400">
                {entry.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
