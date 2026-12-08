
"use client";

import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-border py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left */}
          <div className="text-center sm:text-left">
            <div className="flex items-center gap-2 justify-center sm:justify-start mb-2">
              <div className="w-7 h-7 rounded-lg border border-primary/30 flex items-center justify-center bg-primary/5">
                <span className="font-display font-bold text-xs gradient-text">
                  D
                </span>
              </div>
              <span className="font-display font-semibold text-sm text-text-primary">
                Deiva Lakshmee
              </span>
            </div>

            <p className="font-body text-xs text-text-muted italic">
              &quot;Building AI solutions that create real-world impact.&quot;
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {[
              {
                href: "mailto:deiva.a.official@gmail.com",
                icon: <Mail size={15} />,
                label: "Email",
              },
              {
                href: "https://github.com/DEIVA-LAKSHMEE-AI",
                icon: <Github size={15} />,
                label: "GitHub",
              },
              {
                href: "https://www.linkedin.com/in/deiva-lakshmee-ai/",
                icon: <Linkedin size={15} />,
                label: "LinkedIn",
              },
              {
                href: "https://www.skills.google/public_profiles/f272e99a-ca46-4646-8c1e-dbdce0afbaa9",
                icon: <ExternalLink size={15} />,
                label: "Google Badges",
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-border text-text-muted hover:text-text-primary hover:border-border-bright transition-all"
              >
                {s.icon}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="font-mono text-xs text-text-muted text-center sm:text-right">
            © {new Date().getFullYear()} Deiva Lakshmee
            <br />
            <span className="text-text-muted/60">
              Built with Next.js &amp; Framer Motion
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
