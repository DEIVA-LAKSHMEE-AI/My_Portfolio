"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, ExternalLink, Shield } from "lucide-react";
import { googleBadges } from "@/lib/data";

export default function Badges() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="badges" ref={ref} className="relative py-28 px-6">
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
              Certifications
            </span>
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-text-primary mt-3">
            Google Skill{" "}
            <span className="gradient-text">Badges</span>
          </h2>
          <p className="mt-4 text-text-muted text-sm max-w-xl mx-auto">
            Verified Google Cloud & AI certifications demonstrating hands-on expertise in
            machine learning, generative AI, and cloud technologies.
          </p>
        </motion.div>

        {/* Badge grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
          {googleBadges.map((badge, i) => (
            <motion.div
              key={badge.name}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
              className="badge-card glass-card rounded-2xl p-5 hover:border-primary/30 transition-all group cursor-default"
            >
              {/* Badge icon */}
              <div className="mb-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: `${badge.color}15`, border: `1px solid ${badge.color}30` }}
                >
                  <Shield size={20} style={{ color: badge.color }} />
                </div>
              </div>
              <p
                className="font-mono text-xs mb-2"
                style={{ color: badge.color }}
              >
                {badge.category}
              </p>
              <p className="font-display font-semibold text-sm text-text-primary leading-snug group-hover:text-primary transition-colors">
                {badge.name}
              </p>
              <div className="mt-3 flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="font-mono text-xs text-text-muted">Verified</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://www.skills.google/public_profiles/f272e99a-ca46-4646-8c1e-dbdce0afbaa9"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition-all shadow-glow-sm hover:shadow-glow-md"
          >
            <Award size={16} />
            View All Google Skill Badges
            <ExternalLink size={13} />
          </a>
          <a
            href="https://drive.google.com/drive/folders/1B65a4ydXkX9gczuLGYxgzvpgLtfmZPvs?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-2xl border border-border-bright bg-card text-text-primary font-semibold text-sm hover:border-primary/40 hover:bg-card-hover transition-all"
          >
            <ExternalLink size={16} />
            View All Certificates
          </a>
        </motion.div>

        {/* Prototype Videos section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-20"
        >
          <h3 className="font-display font-bold text-2xl text-text-primary mb-2 text-center">
            Prototype Videos
          </h3>
          <p className="text-center text-text-muted text-sm mb-8">
            Watch recorded demonstrations of project prototypes and working builds.
          </p>
          <div className="grid sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
            {[
              { name: "HelpNearby App Demo", desc: "React Native geolocation app prototype walkthrough" },
              
            ].map((video) => (
              <div
                key={video.name}
                className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all group"
              >
                {/* Thumbnail placeholder */}
                <div className="w-full aspect-video rounded-xl bg-gradient-to-br from-primary/10 to-accent/5 border border-border flex items-center justify-center mb-5 group-hover:border-primary/20 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-0 h-0 border-l-[14px] border-l-primary border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1" />
                  </div>
                </div>
                <p className="font-display font-semibold text-sm text-text-primary mb-1">{video.name}</p>
                <p className="text-xs text-text-muted mb-4">{video.desc}</p>
                <a
                  href="https://drive.google.com/drive/folders/1XfzDDuWEEmhEBDpUQmgo1Dj5-Web8xbU?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-primary font-medium hover:underline"
                >
                  Watch Prototype <ExternalLink size={11} />
                </a>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
