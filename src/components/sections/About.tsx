
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Brain,
  Target,
  Code2,
  Globe,
  Database,
  Smartphone,
  Wrench,
  BrainCircuit,
  MessageSquareText,
  Microscope,
  Cpu,
  Lightbulb,
  Users,
  Award,
  Rocket,
} from "lucide-react";

import { timeline, skillGroups } from "@/lib/data";

// Skill category icons
const iconMap: Record<string, React.ReactNode> = {
  Brain: <Brain size={18} />,
  Code2: <Code2 size={18} />,
  Globe: <Globe size={18} />,
  Smartphone: <Smartphone size={18} />,
  Database: <Database size={18} />,
  Wrench: <Wrench size={18} />,
};

// Reusable section label
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <div className="w-5 h-px bg-gradient-to-r from-primary to-accent" />
      <span className="font-mono text-xs text-primary tracking-widest uppercase">
        {children}
      </span>
    </div>
  );
}

// Reusable animated section heading
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-display font-semibold text-2xl text-text-primary mb-8">
      {children}
    </h3>
  );
}

// Technical interests data
const technicalInterests = [
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    description:
      "Building intelligent systems using machine learning, deep learning and predictive modelling.",
  },
  {
    icon: MessageSquareText,
    title: "Natural Language Processing",
    description:
      "Exploring chatbots, language models, text processing and conversational AI.",
  },
  {
    icon: Microscope,
    title: "AI Research",
    description:
      "Exploring responsible AI, model evaluation and research-driven innovation.",
  },
  {
    icon: Cpu,
    title: "Intelligent IoT Systems",
    description:
      "Combining sensors, embedded systems and intelligent automation to solve practical problems.",
  },
];

// Personal strengths
const strengths = [
  {
    title: "Problem Solving",
    description:
      "Turning real-world challenges into practical technical solutions.",
  },
  {
    title: "Practical Development",
    description:
      "Building projects across AI, ML, IoT and full-stack technologies.",
  },
  {
    title: "Continuous Learning",
    description:
      "Expanding my knowledge through certifications and hands-on practice.",
  },
  {
    title: "Adaptability",
    description:
      "Learning and working with different tools, frameworks and technologies.",
  },
  {
    title: "Collaboration",
    description:
      "Participating in hackathons and team-based projects.",
  },
];

// Beyond the classroom
const beyondClassroom = [
  {
    icon: Award,
    title: "Google Cloud Learning",
    description:
      "Skill badges in Generative AI, Machine Learning and related technologies.",
  },
  {
    icon: Users,
    title: "Hackathons",
    description:
      "Participated in SIH 2026 and other technical hackathons.",
  },
  {
    icon: Briefcase,
    title: "Internship Experience",
    description:
      "Exposure to Full Stack Development, Data Engineering and Data Science.",
  },
  {
    icon: Rocket,
    title: "Independent Projects",
    description:
      "Developing AI-powered applications and practical technology prototypes.",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  return (
    <section id="about" ref={ref} className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <SectionLabel>About Me</SectionLabel>

          <h2 className="font-display font-bold text-4xl sm:text-5xl text-text-primary mt-3">
            Turning curiosity into{" "}
            <span className="gradient-text">real solutions</span>
          </h2>
        </motion.div>

        {/* Who I Am + Career Goal + Timeline */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left - Bio and Career Goal */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Who I Am */}
            <div className="glass-card rounded-3xl p-8 mb-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Brain size={18} className="text-primary" />
                </div>

                <h3 className="font-display font-semibold text-lg text-text-primary">
                  Who I Am
                </h3>
              </div>

              <p className="text-text-secondary text-sm leading-relaxed mb-4">
                I&apos;m an Artificial Intelligence & Data Science student at
                Rajalakshmi Engineering College, Chennai, with a deep passion
                for building technology that solves real-world challenges.
                My work spans Machine Learning, Natural Language Processing,
                IoT, and Full-Stack Development.
              </p>

              <p className="text-text-secondary text-sm leading-relaxed">
                I enjoy transforming ideas into practical applications —
                from training an SVM to detect Parkinson&apos;s Disease with
                90%+ accuracy, to building IoT systems for smart drainage
                monitoring, to developing mobile apps that connect daily
                wage workers with employers.
              </p>
            </div>

            {/* Career Goal */}
            <div className="glass-card rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <Target size={18} className="text-accent" />
                </div>

                <h3 className="font-display font-semibold text-lg text-text-primary">
                  Career Goal
                </h3>
              </div>

              <p className="text-text-secondary text-sm leading-relaxed">
                To join a leading technology organization — Google,
                Microsoft, NVIDIA, or an AI research lab — where I can work
                on AI systems at scale. I&apos;m particularly interested in NLP
                research, responsible AI, and building ML pipelines that
                reach millions of users. I continuously grow through
                projects, Google certifications, and hands-on problem solving.
              </p>
            </div>
          </motion.div>

          {/* Right - Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className="font-display font-semibold text-lg text-text-primary mb-6">
              Timeline
            </h3>

            <div className="relative">
              <div className="absolute left-5 top-2 bottom-2 w-px timeline-line" />

              <div className="space-y-6">
                {timeline.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      delay: 0.4 + i * 0.1,
                      duration: 0.5,
                    }}
                    className="flex gap-5 pl-14 relative"
                  >
                    {/* Timeline Dot */}
                    <div
                      className={`absolute left-3 top-1 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        item.type === "work"
                          ? "border-accent bg-accent/10"
                          : "border-primary bg-primary/10"
                      }`}
                    >
                      {item.type === "work" ? (
                        <Briefcase size={7} className="text-accent" />
                      ) : (
                        <GraduationCap size={7} className="text-primary" />
                      )}
                    </div>

                    <div className="glass-card rounded-2xl p-5 flex-1 hover:border-primary/30 transition-colors">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <p className="font-display font-semibold text-sm text-text-primary">
                            {item.title}
                          </p>

                          <p className="text-xs text-text-muted mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>

                        <span className="font-mono text-xs text-primary whitespace-nowrap shrink-0">
                          {item.year}
                        </span>
                      </div>

                      <p className="text-text-secondary text-xs leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Technical Interests */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-24"
        >
          <SectionLabel>What Drives Me</SectionLabel>
          <SectionHeading>Technical Interests</SectionHeading>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {technicalInterests.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                  className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all hover:shadow-glow-sm group"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4 group-hover:bg-primary/15 transition-colors">
                    <Icon size={22} />
                  </div>

                  <h4 className="font-display font-semibold text-sm text-text-primary mb-2">
                    {item.title}
                  </h4>

                  <p className="text-text-secondary text-xs leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* What I Bring to the Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-24"
        >
          <SectionLabel>My Approach</SectionLabel>
          <SectionHeading>What I Bring to the Table</SectionHeading>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {strengths.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.08, duration: 0.5 }}
                className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Lightbulb size={20} className="text-primary" />

                  <h4 className="font-display font-semibold text-sm text-text-primary">
                    {item.title}
                  </h4>
                </div>

                <p className="text-text-secondary text-xs leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Beyond the Classroom */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-24"
        >
          <SectionLabel>Learning & Experience</SectionLabel>
          <SectionHeading>Beyond the Classroom</SectionHeading>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {beyondClassroom.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                  className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all hover:shadow-glow-sm group"
                >
                  <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-4 group-hover:bg-accent/15 transition-colors">
                    <Icon size={22} />
                  </div>

                  <h4 className="font-display font-semibold text-sm text-text-primary mb-2">
                    {item.title}
                  </h4>

                  <p className="text-text-secondary text-xs leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-24"
        >
          <SectionLabel>My Technical Toolkit</SectionLabel>

          <h3 className="font-display font-semibold text-2xl text-text-primary mb-8 text-center">
            Skills & Technologies
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skillGroups.map((group, i) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.8 + i * 0.08,
                  duration: 0.5,
                }}
                className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all hover:shadow-glow-sm group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/15 transition-colors">
                    {iconMap[group.icon]}
                  </div>

                  <p className="font-display font-semibold text-sm text-text-primary">
                    {group.category}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="tag-pill border-border text-text-muted bg-white/2 hover:border-primary/30 hover:text-primary transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
