"use client";

import { motion } from "framer-motion";
import { Crown, Sparkle, CheckCircle2 } from "lucide-react";
import { LEADERSHIP } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Section";

const ICONS = [Crown, Sparkle];

export default function Leadership() {
  return (
    <section id="leadership" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          badge="Beyond Code"
          title="Leadership &"
          highlight="Impact"
          description="Driving initiatives, organizing events, and leading teams beyond the classroom."
        />

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {LEADERSHIP.map((role, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass glass-hover rounded-2xl p-7 relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-5 relative z-10">
                  <Icon className="text-primary" size={26} />
                </div>

                <h3 className="text-xl font-bold mb-1 relative z-10">{role.title}</h3>
                <p className="text-sm text-secondary font-medium mb-1 relative z-10">
                  {role.organization}
                </p>
                <p className="text-xs text-muted font-mono mb-5 relative z-10">
                  {role.duration}
                </p>

                <ul className="space-y-2 relative z-10">
                  {role.description.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-foreground/80">
                      <CheckCircle2 size={15} className="text-secondary mt-0.5 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
