"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileDown, ExternalLink } from "lucide-react";

const EMAIL_ADDRESS = "medinibkoti.work@gmail.com";

const CONTACT_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/medini-budhalakoti-03924a253/", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/medini07", icon: Github },
  { label: "LeetCode", href: "https://leetcode.com/u/medinibkoti/", icon: ExternalLink },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.alert(`Copy email: ${EMAIL_ADDRESS}`);
    }
  };

  return (
    <section id="contact" className="section-shell border-t border-ink-800 text-center">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="eyebrow mb-4"
      >
        Contact
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mx-auto max-w-xl font-display text-display-md font-semibold text-ink-50"
      >
        Open to full-time developer roles.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mx-auto mt-4 max-w-md text-ink-400"
      >
        The fastest way to reach me is email. I usually reply within a day.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <a href={`mailto:${EMAIL_ADDRESS}`} className="btn-secondary">
          <Mail size={16} strokeWidth={1.75} />
          Email me
        </a>

        <button type="button" onClick={copyEmail} className="btn-secondary">
          <Mail size={16} strokeWidth={1.75} />
          {copied ? "Copied" : "Copy email"}
        </button>

        {CONTACT_LINKS.map(({ label, href, icon: Icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <Icon size={16} strokeWidth={1.75} />
            {label}
          </a>
        ))}
        <a href="/resume.pdf" download className="btn-primary">
          <FileDown size={16} strokeWidth={2} />
          Download Resume
        </a>
      </motion.div>
    </section>
  );
}
