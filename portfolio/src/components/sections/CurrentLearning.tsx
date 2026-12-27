"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { LEARNING_ROADMAP } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Section";

export default function CurrentLearning() {
  return (
    <section className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          badge="Always Growing"
          title="Currently"
          highlight="Learning"
          description="Continuously deepening my expertise in core systems and cloud infrastructure."
        />

        <div className="max-w-3xl mx-auto space-y-5">
          {LEARNING_ROADMAP.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass rounded-xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <BookOpen size={16} style={{ color: item.color }} />
                  <span className="font-medium text-sm text-foreground">
                    {item.name}
                  </span>
                </div>
                <span className="text-xs font-mono text-muted">
                  {item.progress}%
                </span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.08 }}
                  className="h-full rounded-full"
                  style={{ background: item.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
