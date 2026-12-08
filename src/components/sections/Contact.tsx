
"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  Send,
  Check,
  MessageSquare,
} from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, message } = form;

    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    window.open(
      `mailto:deiva.a.official@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`,
      "_blank"
    );

    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const socials = [
    {
      icon: <Mail size={18} />,
      label: "Email",
      value: "deiva.a.official@gmail.com",
      href: "mailto:deiva.a.official@gmail.com",
      color: "#6366f1",
    },
    {
      icon: <Github size={18} />,
      label: "GitHub",
      value: "DEIVA-LAKSHMEE-AI",
      href: "https://github.com/DEIVA-LAKSHMEE-AI",
      color: "#a855f7",
    },
    {
      icon: <Linkedin size={18} />,
      label: "LinkedIn",
      value: "deiva-lakshmee-ai",
      href: "https://www.linkedin.com/in/deiva-lakshmee-ai/",
      color: "#0077b5",
    },
  ];

  return (
    <section id="contact" ref={ref} className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-5 h-px bg-gradient-to-r from-primary to-accent" />
            <span className="font-mono text-xs text-primary tracking-widest uppercase">
              Contact
            </span>
          </div>

          <h2 className="font-display font-bold text-4xl sm:text-5xl text-text-primary mt-3">
            Let&apos;s{" "}
            <span className="gradient-text">connect</span>
          </h2>

          <p className="mt-4 text-text-muted text-sm max-w-lg mx-auto">
            Open to internship opportunities, research collaborations, and
            interesting AI/ML projects. Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            {socials.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="glass-card rounded-2xl p-6 flex items-center gap-5 hover:border-primary/30 transition-all group block"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors"
                  style={{
                    background: `${s.color}15`,
                    border: `1px solid ${s.color}30`,
                    color: s.color,
                  }}
                >
                  {s.icon}
                </div>

                <div>
                  <p className="font-mono text-xs text-text-muted">
                    {s.label}
                  </p>
                  <p className="font-display font-semibold text-sm text-text-primary group-hover:text-primary transition-colors mt-0.5">
                    {s.value}
                  </p>
                </div>
              </motion.a>
            ))}

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse-slow" />
                <span className="font-mono text-xs text-green-400">
                  Available for opportunities
                </span>
              </div>

              <p className="text-text-secondary text-sm leading-relaxed">
                Currently seeking internships in AI/ML, NLP, or Full-Stack
                development. Based in Chennai, India. Open to remote roles
                globally.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-3xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <MessageSquare size={16} className="text-primary" />
              </div>

              <h3 className="font-display font-semibold text-lg text-text-primary">
                Send a message
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-xs text-text-muted mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Jane Doe"
                  className="w-full bg-white/3 border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-primary/50 focus:bg-white/5 transition-all"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-text-muted mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="jane@example.com"
                  className="w-full bg-white/3 border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-primary/50 focus:bg-white/5 transition-all"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-text-muted mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Hi Deiva, I'd love to discuss..."
                  className="w-full bg-white/3 border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-primary/50 focus:bg-white/5 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition-all shadow-glow-sm hover:shadow-glow-md"
              >
                {sent ? (
                  <>
                    <Check size={16} /> Opening email client…
                  </>
                ) : (
                  <>
                    <Send size={15} /> Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
