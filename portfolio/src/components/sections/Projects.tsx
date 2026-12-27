"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "DevOps", "Cloud", "Full-Stack"];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(
    () =>
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          badge="My Work"
          title="Featured"
          highlight="Projects"
          description="Real-world systems built with cloud infrastructure, containerization, and modern engineering practices."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300",
                filter === cat
                  ? "text-white shadow-glow bg-gradient-to-r from-primary to-secondary"
                  : "text-muted glass hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass glass-hover rounded-2xl p-6 flex flex-col group"
              >
                {/* Category badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="tech-badge text-[10px]">{project.category}</span>
                  <div className="flex gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-lg glass flex items-center justify-center hover:text-primary hover:border-primary/40 transition-all"
                        aria-label="View on GitHub"
                      >
                        <Github size={14} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-lg glass flex items-center justify-center hover:text-primary hover:border-primary/40 transition-all"
                        aria-label="View live demo"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-muted leading-relaxed mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Features */}
                <div className="space-y-1.5 mb-4">
                  {project.features.slice(0, 4).map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-xs text-foreground/80">
                      <CheckCircle2 size={12} className="text-secondary shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-badge text-[10px] py-1 px-2">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
