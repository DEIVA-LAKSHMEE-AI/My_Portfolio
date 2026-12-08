
"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Github,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Layers,
  Lightbulb,
  Rocket,
  BookOpen,
  Check,
} from "lucide-react";
import { projects } from "@/lib/data";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card rounded-3xl overflow-hidden hover:border-primary/30 transition-all hover:shadow-glow-sm group"
    >
      {/* Top accent bar */}
      <div
        className="h-1 w-full"
        style={{
          background: `linear-gradient(90deg, ${project.color}80, ${project.color}20)`,
        }}
      />

      <div className="p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="tag-pill"
                style={{
                  borderColor: `${project.color}40`,
                  color: project.color,
                  background: `${project.color}10`,
                }}
              >
                {project.tag}
              </span>
            </div>

            <h3 className="font-display font-bold text-xl text-text-primary group-hover:text-primary transition-colors">
              {project.title}
            </h3>
          </div>

          <div className="flex gap-2 shrink-0">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-border text-text-muted hover:text-text-primary hover:border-border-bright transition-all"
                aria-label={`${project.title} GitHub`}
              >
                <Github size={15} />
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-border text-text-muted hover:text-text-primary hover:border-border-bright transition-all"
                aria-label={`${project.title} Demo`}
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-text-secondary text-sm leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.techStack.map((t) => (
            <span
              key={t}
              className="tag-pill border-border text-text-muted bg-white/2"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Problem / Solution */}
        <div className="grid sm:grid-cols-2 gap-3 mb-4">
          <div className="rounded-xl bg-red-500/5 border border-red-500/10 p-4">
            <p className="font-mono text-xs text-red-400 mb-1.5">
              Problem
            </p>
            <p className="text-xs text-text-secondary leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="rounded-xl bg-green-500/5 border border-green-500/10 p-4">
            <p className="font-mono text-xs text-green-400 mb-1.5">
              Solution
            </p>
            <p className="text-xs text-text-secondary leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded((e) => !e)}
          className="flex items-center gap-2 text-xs text-text-muted hover:text-primary transition-colors font-mono"
        >
          {expanded ? (
            <ChevronUp size={12} />
          ) : (
            <ChevronDown size={12} />
          )}
          {expanded ? "Show less" : "Show features, future plans & lessons"}
        </button>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-5 grid sm:grid-cols-3 gap-4">
                {/* Features */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Layers size={12} className="text-primary" />
                    <p className="font-mono text-xs text-primary uppercase tracking-wider">
                      Features
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check size={10} className="text-green-400 mt-1 shrink-0" />
                        <span className="text-xs text-text-secondary leading-relaxed">
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Future */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Rocket size={12} className="text-accent" />
                    <p className="font-mono text-xs text-accent uppercase tracking-wider">
                      Future
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {project.future.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <div className="w-1 h-1 rounded-full bg-accent mt-1.5 shrink-0" />
                        <span className="text-xs text-text-secondary leading-relaxed">
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Lessons */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen size={12} className="text-yellow-400" />
                    <p className="font-mono text-xs text-yellow-400 uppercase tracking-wider">
                      Lessons
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {project.lessons.map((l) => (
                      <li key={l} className="flex items-start gap-2">
                        <Lightbulb size={10} className="text-yellow-400 mt-1 shrink-0" />
                        <span className="text-xs text-text-secondary leading-relaxed">
                          {l}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Links */}
              {(project.github || project.demo) && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary text-xs font-medium hover:bg-primary/20 transition-all"
                    >
                      <Github size={13} />
                      View on GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent text-xs font-medium hover:bg-accent/20 transition-all"
                    >
                      <ExternalLink size={13} />
                      Watch Prototype
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-5 h-px bg-gradient-to-r from-primary to-accent" />
            <span className="font-mono text-xs text-primary tracking-widest uppercase">
              Projects
            </span>
          </div>

          <h2 className="font-display font-bold text-4xl sm:text-5xl text-text-primary mt-3">
            Things I&apos;ve{" "}
            <span className="gradient-text">built</span>
          </h2>

          <p className="mt-4 text-text-muted text-sm max-w-xl mx-auto">
            Each project starts with a real-world problem. Explore the
            solutions, tech decisions, and lessons learned.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/DEIVA-LAKSHMEE-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl border border-border-bright text-text-secondary text-sm font-medium hover:border-primary/40 hover:text-text-primary transition-all"
          >
            <Github size={16} />
            See all repositories on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
