"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects, Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-shell border-t border-ink-800">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="eyebrow mb-4"
      >
        Featured Projects
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="max-w-2xl font-display text-display-md font-semibold text-ink-50"
      >
        Three projects, built end to end.
      </motion.h2>

      <p className="mt-4 max-w-xl text-ink-400">
        Everything else on this site is context — this is the work. Expand either card for the
        full breakdown: problem, architecture, and what I&apos;d change with more time.
      </p>

      <div className="mt-14 space-y-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} onExpand={setActive} />
        ))}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
