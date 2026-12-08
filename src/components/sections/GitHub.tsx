"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Star, GitFork, ExternalLink, Code } from "lucide-react";

const pinnedRepos = [
  {
    name: "Deivabot-chatbot-nlp",
    desc: "Rule-based NLP chatbot using NLTK, Scikit-learn, and cosine similarity for semantic response matching.",
    lang: "Python",
    langColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/DEIVA-LAKSHMEE-AI/Deivabot-chatbot-nlp",
    tags: ["NLP", "NLTK", "ML"],
  },
  {
    name: "Parkinson-s-Disease-Detection-ML",
    desc: "SVM-based machine learning model with 90%+ accuracy for Parkinson's Disease detection via voice features.",
    lang: "Python",
    langColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/DEIVA-LAKSHMEE-AI/Parkinson-s-Disease-Detection-ML-Project",
    tags: ["ML", "Healthcare", "SVM"],
  },
  {
    name: "Smart-drain-iot",
    desc: "IoT drainage monitoring system using Raspberry Pi and ultrasonic sensors for real-time blockage detection.",
    lang: "Python",
    langColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/DEIVA-LAKSHMEE-AI/Smart-drain-iot",
    tags: ["IoT", "Raspberry Pi", "Automation"],
  },
  {
    name: "HelpNearBy",
    desc: "Geolocation mobile app connecting users with nearby daily wage workers using React Native and Firebase.",
    lang: "JavaScript",
    langColor: "#f1e05a",
    stars: 0,
    forks: 0,
    url: "https://github.com/DEIVA-LAKSHMEE-AI/HelpNearBy",
    tags: ["React Native", "Firebase", "Mobile"],
  },
  {
    name: "favs-route-finder",
    desc: "Route optimization application for finding the most efficient path between favorite locations.",
    lang: "Python",
    langColor: "#3572A5",
    stars: 0,
    forks: 0,
    url: "https://github.com/DEIVA-LAKSHMEE-AI/favs-route-finder",
    tags: ["Algorithms", "Maps", "Optimization"],
  },
];

const langStats = [
  { lang: "Python", pct: 72, color: "#3572A5" },
  { lang: "JavaScript", pct: 15, color: "#f1e05a" },
  { lang: "HTML/CSS", pct: 8, color: "#e34c26" },
  { lang: "TypeScript", pct: 5, color: "#2b7489" },
];

export default function GitHub() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="github" ref={ref} className="relative py-28 px-6">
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
              Open Source
            </span>
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-text-primary mt-3">
            GitHub{" "}
            <span className="gradient-text">Activity</span>
          </h2>
        </motion.div>

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-3xl p-8 mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/20 flex items-center justify-center">
              <Github size={28} className="text-primary" />
            </div>
            <div>
              <p className="font-display font-bold text-xl text-text-primary">
                DEIVA-LAKSHMEE-AI
              </p>
              <p className="text-text-muted text-sm mt-0.5">github.com/DEIVA-LAKSHMEE-AI</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="font-mono text-xs text-text-muted">5 Repositories</span>
                <span className="font-mono text-xs text-text-muted">AI · ML · IoT</span>
              </div>
            </div>
          </div>
          <a
            href="https://github.com/DEIVA-LAKSHMEE-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary/10 border border-primary/20 text-primary text-sm font-medium hover:bg-primary/20 transition-all shrink-0"
          >
            <Github size={15} />
            View Profile
            <ExternalLink size={12} />
          </a>
        </motion.div>

        {/* Repos grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {pinnedRepos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all hover:shadow-glow-sm group block"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Code size={14} className="text-text-muted" />
                  <p className="font-mono text-xs text-primary font-medium truncate max-w-[180px]">
                    {repo.name}
                  </p>
                </div>
                <ExternalLink
                  size={12}
                  className="text-text-muted group-hover:text-primary transition-colors shrink-0"
                />
              </div>
              <p className="text-text-secondary text-xs leading-relaxed mb-4">{repo.desc}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {repo.tags.map((t) => (
                  <span
                    key={t}
                    className="tag-pill border-border text-text-muted bg-white/2"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 pt-3 border-t border-border">
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: repo.langColor }}
                  />
                  <span className="font-mono text-xs text-text-muted">{repo.lang}</span>
                </div>
                <div className="flex items-center gap-1 text-text-muted">
                  <Star size={11} />
                  <span className="font-mono text-xs">{repo.stars}</span>
                </div>
                <div className="flex items-center gap-1 text-text-muted">
                  <GitFork size={11} />
                  <span className="font-mono text-xs">{repo.forks}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Language stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="glass-card rounded-3xl p-7"
        >
          <h3 className="font-display font-semibold text-base text-text-primary mb-5">
            Language Breakdown
          </h3>
          <div className="flex h-2 rounded-full overflow-hidden mb-5 gap-0.5">
            {langStats.map((l) => (
              <motion.div
                key={l.lang}
                initial={{ width: 0 }}
                animate={inView ? { width: `${l.pct}%` } : {}}
                transition={{ duration: 1, delay: 0.8 }}
                style={{ background: l.color }}
                className="h-full first:rounded-l-full last:rounded-r-full"
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-5">
            {langStats.map((l) => (
              <div key={l.lang} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
                <span className="font-mono text-xs text-text-secondary">{l.lang}</span>
                <span className="font-mono text-xs text-text-muted">{l.pct}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
