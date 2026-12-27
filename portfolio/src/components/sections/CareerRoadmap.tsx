"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Sparkles } from "lucide-react";
import { CAREER_ROADMAP } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

export default function CareerRoadmap() {
  return (
    <section className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          badge="The Vision"
          title="Career"
          highlight="Roadmap"
          description="The path I'm building toward — one milestone at a time."
        />

        <div className="max-w-2xl mx-auto">
          {CAREER_ROADMAP.map((step, i) => {
            const isCurrent = step.status === "current";
            const isPast = false;
            return (
              <motion.div
                key={step.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex items-center gap-5 pb-10 last:pb-0"
              >
                {/* Connector line */}
                {i < CAREER_ROADMAP.length - 1 && (
                  <div className="absolute left-[19px] top-10 bottom-0 w-px bg-gradient-to-b from-primary/40 to-primary/5" />
                )}

                {/* Node */}
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 relative z-10",
                    isCurrent
                      ? "bg-gradient-to-br from-primary to-secondary border-primary shadow-glow"
                      : "glass border-white/10"
                  )}
                >
                  {isPast ? (
                    <CheckCircle2 size={18} className="text-white" />
                  ) : isCurrent ? (
                    <Sparkles size={16} className="text-white" />
                  ) : (
                    <Circle size={14} className="text-muted" />
                  )}
                </div>

                {/* Content */}
                <div
                  className={cn(
                    "flex-1 glass rounded-xl px-5 py-4 flex items-center justify-between",
                    isCurrent && "border border-primary/40 shadow-glow"
                  )}
                >
                  <span
                    className={cn(
                      "font-semibold",
                      isCurrent ? "text-foreground" : "text-foreground/80"
                    )}
                  >
                    {step.role}
                  </span>
                  <span className="text-xs font-mono text-muted">{step.year}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
