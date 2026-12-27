"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, FolderGit2, Github } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import { PERSONAL_INFO, CLOUD_STACK } from "@/lib/data";

const STACK_ICONS: Record<string, string> = {
  AWS: "☁️",
  Docker: "🐳",
  Kubernetes: "⎈",
  Microservices: "🔗",
  "CI/CD": "🔁",
  Monitoring: "📊",
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 tech-badge mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for Internships
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-4"
          >
            <span className="gradient-text">{PERSONAL_INFO.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg md:text-xl font-semibold text-foreground/90 mb-4 h-8 font-mono"
          >
            <TypeAnimation
              sequence={[
                "Cloud Engineer",
                2000,
                "DevOps Engineer",
                2000,
                "Software Engineer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              cursor={true}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-muted text-base md:text-lg leading-relaxed mb-8 max-w-xl"
          >
            Building scalable cloud-native applications, distributed systems, and
            modern DevOps infrastructure. CS student at NIE Mysuru with a{" "}
            <span className="text-foreground font-semibold">9.18 CGPA</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-primary"
            >
              <FolderGit2 size={18} />
              View Projects
            </a>
            <a href="/resume.pdf" download className="btn-secondary">
              <Download size={18} />
              Download Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-secondary"
            >
              <Mail size={18} />
              Contact Me
            </a>
          </motion.div>

          {/* GitHub stats preview */}
          <motion.a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="inline-flex items-center gap-3 glass glass-hover rounded-xl px-4 py-3 w-fit"
          >
            <Github size={20} className="text-foreground" />
            <div className="text-sm">
              <div className="font-semibold text-foreground">@Purushotham-BJ</div>
              <div className="text-muted text-xs">3+ public repositories</div>
            </div>
          </motion.a>
        </div>

        {/* Right: Cloud architecture visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="relative glass rounded-3xl p-8 shadow-glow-lg">
            <div className="text-xs font-mono text-muted mb-6 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
              <span className="w-3 h-3 rounded-full bg-green-400/70" />
              <span className="ml-2">deployment_pipeline.yaml</span>
            </div>

            <div className="flex flex-col gap-3">
              {CLOUD_STACK.map((item, i) => (
                <motion.div key={item} className="flex flex-col items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.12 }}
                    whileHover={{ scale: 1.03, x: 4 }}
                    className="w-full glass-hover rounded-xl px-5 py-3 flex items-center gap-3 border border-primary/10"
                  >
                    <span className="text-xl">{STACK_ICONS[item]}</span>
                    <span className="font-mono text-sm font-medium text-foreground">
                      {item}
                    </span>
                    <motion.span
                      className="ml-auto w-2 h-2 rounded-full bg-emerald-400"
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                    />
                  </motion.div>
                  {i < CLOUD_STACK.length - 1 && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 16 }}
                      transition={{ duration: 0.3, delay: 0.7 + i * 0.12 }}
                      className="w-px bg-gradient-to-b from-primary/50 to-transparent"
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Floating decorative icons */}
          <motion.div
            className="absolute -top-6 -right-6 w-16 h-16 glass rounded-2xl flex items-center justify-center text-2xl shadow-glow"
            animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            ⚙️
          </motion.div>
          <motion.div
            className="absolute -bottom-8 -left-8 w-14 h-14 glass rounded-2xl flex items-center justify-center text-xl shadow-glow-accent"
            animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, delay: 1 }}
          >
            🚀
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
      >
        <span className="text-xs font-mono">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
