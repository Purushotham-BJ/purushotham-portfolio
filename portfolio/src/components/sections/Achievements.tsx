"use client";

import { motion } from "framer-motion";
import { Code2, Crown, Lightbulb, Terminal, Zap } from "lucide-react";
import { ACHIEVEMENTS } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Section";

const ICONS: Record<string, React.ElementType> = {
  Code2,
  Crown,
  Lightbulb,
  Terminal,
  Zap,
};

const TYPE_COLORS: Record<string, string> = {
  technical: "from-blue-500/20 to-cyan-500/20 text-blue-400",
  leadership: "from-purple-500/20 to-violet-500/20 text-purple-400",
  event: "from-cyan-500/20 to-teal-500/20 text-cyan-400",
  academic: "from-emerald-500/20 to-green-500/20 text-emerald-400",
};

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          badge="Milestones"
          title="Achievements &"
          highlight="Activities"
        />

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/30 to-transparent md:-translate-x-1/2" />

          <div className="space-y-8">
            {ACHIEVEMENTS.map((item, i) => {
              const Icon = ICONS[item.icon] ?? Zap;
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5 }}
                  className={`relative flex items-start gap-5 md:gap-0 ${
                    isEven
                      ? "md:flex-row md:justify-start"
                      : "md:flex-row-reverse md:justify-start"
                  }`}
                >
                  {/* Icon node */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                    <div
                      className={`w-12 h-12 rounded-full glass border-2 border-primary/30 flex items-center justify-center bg-gradient-to-br ${TYPE_COLORS[item.type]}`}
                    >
                      <Icon size={20} />
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${
                      isEven ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                    }`}
                  >
                    <div className="glass glass-hover rounded-2xl p-5">
                      <span className="text-xs font-mono text-secondary">
                        {item.date}
                      </span>
                      <h3 className="font-bold text-foreground mt-1 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
