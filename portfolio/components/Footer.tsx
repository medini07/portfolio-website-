import { Github, Linkedin, Mail } from "lucide-react";

const SOCIALS = [
  { label: "Email", href: "mailto:medini.budhalakoti@example.com", icon: Mail },
  { label: "LinkedIn", href: "https://linkedin.com/in/your-profile", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/your-username", icon: Github },
];

export function Footer() {
  return (
    <footer className="border-t border-ink-800">
      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row md:px-10">
        <p className="font-mono text-xs text-ink-500">
          © {new Date().getFullYear()} Medini Budhalakoti. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-ink-500 transition-colors duration-200 hover:text-ink-50"
            >
              <Icon size={17} strokeWidth={1.75} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
