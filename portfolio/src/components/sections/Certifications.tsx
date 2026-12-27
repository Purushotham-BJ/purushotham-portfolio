"use client";

import { motion } from "framer-motion";
import { Award, Clock, CircleDashed } from "lucide-react";
import { CERTIFICATIONS } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

const STATUS_CONFIG = {
  active: {
    label: "Earned",
    icon: Award,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/30",
  },
  "in-progress": {
    label: "In Progress",
    icon: Clock,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10 border-yellow-500/30",
  },
  planned: {
    label: "Planned",
    icon: CircleDashed,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/30",
  },
};

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          badge="Credentials"
          title="Certifications &"
          highlight="Learning Path"
          description="Actively pursuing industry-recognized certifications in cloud and networking."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CERTIFICATIONS.map((cert, i) => {
            const status = STATUS_CONFIG[cert.status];
            const Icon = status.icon;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass glass-hover rounded-2xl p-6 text-center"
              >
                <div
                  className={cn(
                    "w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-4 border",
                    status.bg
                  )}
                >
                  <Icon className={status.color} size={22} />
                </div>
                <h3 className="font-bold text-sm mb-1 leading-snug">{cert.name}</h3>
                <p className="text-xs text-muted mb-3">{cert.issuer}</p>
                <span
                  className={cn(
                    "inline-block text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full border",
                    status.bg,
                    status.color
                  )}
                >
                  {status.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
