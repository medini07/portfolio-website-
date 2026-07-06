"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Maximize2 } from "lucide-react";
import { Project } from "@/data/projects";
import { DemoVideo } from "./DemoVideo";

type ProjectCardProps = {
  project: Project;
  index: number;
  onExpand: (project: Project) => void;
};

export function ProjectCard({ project, index, onExpand }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group grid gap-8 rounded-2xl border border-ink-800 bg-ink-900/60 p-6 md:grid-cols-2 md:p-8"
    >
      <div className="order-2 md:order-none">
        <DemoVideo src={project.videoSrc} className="aspect-video" />
      </div>

      <div className="order-1 flex flex-col md:order-none">
        <p className="font-mono text-xs text-ink-500">{project.commitHash}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold text-ink-50">{project.title}</h3>
        <p className="mt-1 text-sm text-signal">{project.tagline}</p>
        <p className="mt-4 text-sm leading-relaxed text-ink-400">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="badge">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Github size={16} strokeWidth={1.75} />
            GitHub
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <ExternalLink size={16} strokeWidth={1.75} />
              Live Demo
            </a>
          )}

          <button
            type="button"
            onClick={() => onExpand(project)}
            className="ml-auto inline-flex items-center gap-2 text-sm text-ink-400 transition-colors duration-200 hover:text-ink-50"
          >
            Expand
            <Maximize2 size={14} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
