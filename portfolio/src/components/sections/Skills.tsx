"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  Layers,
  Cloud,
  Database,
  BrainCircuit,
  Wrench,
} from "lucide-react";
import { SKILLS_DATA } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Section";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  Languages: Code,
  Frameworks: Layers,
  "Cloud & DevOps": Cloud,
  Databases: Database,
  "Core Concepts": BrainCircuit,
  Tools: Wrench,
};

const CATEGORIES = Object.keys(SKILLS_DATA) as Array<keyof typeof SKILLS_DATA>;

export default function Skills() {
  const [active, setActive] = useState<keyof typeof SKILLS_DATA>("Cloud & DevOps");

  return (
    <section id="skills" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          badge="What I Bring"
          title="Skills &"
          highlight="Expertise"
          description="A comprehensive toolkit spanning cloud infrastructure, backend engineering, and modern DevOps practices."
        />

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat];
            const isActive = active === cat;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "text-white shadow-glow"
                    : "text-muted glass hover:text-foreground"
                }`}
                style={
                  isActive
                    ? {
                        background:
                          "linear-gradient(135deg, #3B82F6, #06B6D4)",
                      }
                    : {}
                }
              >
                <Icon size={16} />
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto"
          >
            {SKILLS_DATA[active].map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="glass rounded-xl p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-foreground text-sm">
                    {skill.name}
                  </span>
                  <span className="text-xs font-mono text-secondary font-semibold">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.07, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, #3B82F6, #06B6D4, #8B5CF6)",
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
