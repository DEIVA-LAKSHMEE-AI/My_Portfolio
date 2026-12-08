
"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  ArrowDown,
  Github,
  Linkedin,
  Download,
  ExternalLink,
  Sparkles,
} from "lucide-react";

export default function Hero() {
  const btnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!btnRef.current) return;

      const buttons =
        btnRef.current.querySelectorAll<HTMLButtonElement | HTMLAnchorElement>(
          ".magnetic-btn"
        );

      buttons.forEach((btn) => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 80) {
          const force = (80 - dist) / 80;
          (btn as HTMLElement).style.transform = `translate(${dx * force * 0.3}px, ${dy * force * 0.3}px)`;
        } else {
          (btn as HTMLElement).style.transform = "";
        }
      });
    };

    window.addEventListener("mousemove", handleMouse);

    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const stagger = {
    container: {
      animate: {
        transition: { staggerChildren: 0.12 },
      },
    },
    item: {
      initial: { opacity: 0, y: 30 },
      animate: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.7,
          ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
        },
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16"
    >
      <motion.div
        initial="initial"
        animate="animate"
        variants={stagger.container}
        className="max-w-5xl mx-auto text-center z-10 relative"
      >
        {/* Eyebrow */}
        <motion.div
          variants={stagger.item}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5">
            <Sparkles size={12} className="text-primary" />
            <span className="font-mono text-xs text-primary tracking-widest uppercase">
              AI &amp; Data Science — B.Tech 2028
            </span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.div variants={stagger.item} className="mb-4">
          <h1 className="font-display font-extrabold text-6xl sm:text-7xl md:text-8xl leading-none tracking-tight">
            <span className="name-reveal block text-text-primary">
              Deiva
            </span>
            <span
              className="name-reveal block gradient-text"
              style={{ animationDelay: "0.15s" }}
            >
              Lakshmee
            </span>
          </h1>
        </motion.div>

        {/* Typing subtitle */}
        <motion.div
          variants={stagger.item}
          className="mb-6 h-10 flex items-center justify-center"
        >
          <p className="font-body text-lg sm:text-xl text-text-secondary font-light">
            <TypeAnimation
              sequence={[
                "AI & Machine Learning Engineer",
                2500,
                "NLP Enthusiast",
                2000,
                "Full Stack Developer",
                2000,
                "Building AI for Real-World Problems",
                3000,
                "IoT & Embedded Systems",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-text-secondary"
            />
          </p>
        </motion.div>

        {/* Bio */}
        <motion.p
          variants={stagger.item}
          className="max-w-2xl mx-auto text-text-muted text-base leading-relaxed mb-10"
        >
          Passionate about transforming ideas into impactful technology — from
          Parkinson&apos;s detection models to IoT drainage systems to NLP
          chatbots. Currently pursuing B.Tech in AI &amp; Data Science at
          Rajalakshmi Engineering College, Chennai.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          ref={btnRef}
          variants={stagger.item}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="magnetic-btn flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition-all shadow-glow-sm hover:shadow-glow-md"
          >
            View Projects
            <ExternalLink size={14} />
          </button>

          <a
            href="/resume.pdf"
            download="Deiva_Lakshmee_Resume.pdf"
            className="magnetic-btn flex items-center gap-2 px-7 py-3.5 rounded-2xl border border-border-bright bg-card text-text-primary font-semibold text-sm hover:border-primary/40 hover:bg-card-hover transition-all"
          >
            <Download size={14} />
            Download Resume
          </a>

          <a
            href="https://drive.google.com/drive/folders/1X4W0K5w0zC_n23aDXGrHj1Eco3yiJdm4?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic-btn flex items-center gap-2 px-7 py-3.5 rounded-2xl border border-primary/30 bg-primary/10 text-primary font-semibold text-sm hover:bg-primary/20 transition-all"
          >
            <ExternalLink size={14} />
            View Internship Details
          </a>

          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="magnetic-btn flex items-center gap-2 px-7 py-3.5 rounded-2xl border border-border-bright bg-card text-text-primary font-semibold text-sm hover:border-primary/40 hover:bg-card-hover transition-all"
          >
            Contact Me
          </button>

          <a
            href="https://github.com/DEIVA-LAKSHMEE-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic-btn w-12 h-12 flex items-center justify-center rounded-2xl border border-border-bright bg-card text-text-secondary hover:text-text-primary hover:border-primary/40 transition-all"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>

          <a
            href="https://www.linkedin.com/in/deiva-lakshmee-ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic-btn w-12 h-12 flex items-center justify-center rounded-2xl border border-border-bright bg-card text-text-secondary hover:text-text-primary hover:border-primary/40 transition-all"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={stagger.item}
          className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
        >
          {[
            { val: "5+", label: "Projects" },
            { val: "12+", label: "Google Badges" },
            { val: "8.5", label: "CGPA" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display font-bold text-3xl gradient-text">
                {s.val}
              </p>
              <p className="font-body text-xs text-text-muted mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={() =>
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted hover:text-text-secondary transition-colors"
        aria-label="Scroll down"
      >
        <span className="font-mono text-xs tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.button>
    </section>
  );
}
