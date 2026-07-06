"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileDown } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-signal ${
        scrolled ? "border-b border-ink-800 bg-ink-950/80 backdrop-blur-lg" : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-content items-center justify-between px-6 py-4 md:px-10">
        <a href="#home" className="font-display text-sm font-semibold tracking-tight text-ink-50">
          Medini Budhalakoti
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-ink-400 transition-colors duration-200 hover:text-ink-50"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/resume.pdf"
          download
          className="hidden items-center gap-2 rounded-lg border border-ink-700 px-4 py-2 text-sm text-ink-100 transition-colors duration-200 hover:border-ink-500 hover:bg-ink-800 md:flex"
        >
          <FileDown size={15} strokeWidth={1.75} />
          Resume
        </a>
      </nav>
    </motion.header>
  );
}
