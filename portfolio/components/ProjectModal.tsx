"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Github, Boxes } from "lucide-react";
import { Project } from "@/data/projects";
import { DemoVideo } from "./DemoVideo";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

const DETAIL_SECTIONS: { key: keyof Project["detail"]; label: string }[] = [
  { key: "problem", label: "Problem" },
  { key: "solution", label: "Solution" },
  { key: "architecture", label: "Architecture" },
  { key: "challenges", label: "Challenges" },
  { key: "results", label: "Results" },
  { key: "futureImprovements", label: "Future Improvements" },
];

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-ink-950/80 p-4 backdrop-blur-sm md:p-10"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-2xl border border-ink-800 bg-ink-900 p-6 md:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 rounded-full border border-ink-700 p-2 text-ink-400 transition-colors duration-200 hover:border-ink-500 hover:text-ink-50"
            >
              <X size={16} />
            </button>

            <p className="font-mono text-xs text-ink-500">{project.commitHash}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink-50">
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-signal">{project.tagline}</p>

            <div className="mt-6">
              <DemoVideo src={project.videoSrc} className="aspect-video w-full" />
            </div>

            {/* Architecture diagram placeholder — replace with a real diagram export. */}
            <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-dashed border-ink-700 bg-ink-950 py-10 text-ink-500">
              <Boxes size={18} strokeWidth={1.5} />
              <p className="font-mono text-xs">Architecture diagram — drop image at /images/{project.id}-architecture.png</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.detail.techStack.map((tech) => (
                <span key={tech} className="badge">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 space-y-7">
              {DETAIL_SECTIONS.map((section) => (
                <div key={section.key}>
                  <h3 className="eyebrow mb-2">{section.label}</h3>
                  <p className="text-sm leading-relaxed text-ink-400">
                    {project.detail[section.key] as string}
                  </p>
                </div>
              ))}
            </div>

            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-10">
              <Github size={16} strokeWidth={1.75} />
              View on GitHub
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
