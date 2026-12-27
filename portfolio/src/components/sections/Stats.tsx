"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { Award, Code2, FolderGit2, Users, GraduationCap } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";

const STAT_ITEMS = [
  { label: "CGPA", value: 9.18, suffix: "/10", decimals: 2, icon: Award },
  { label: "LeetCode Problems", value: 150, suffix: "+", decimals: 0, icon: Code2 },
  { label: "Projects Built", value: 3, suffix: "+", decimals: 0, icon: FolderGit2 },
  { label: "Leadership Roles", value: 2, suffix: "+", decimals: 0, icon: Users },
];

export default function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="relative py-16" ref={ref}>
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {STAT_ITEMS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-5 text-center"
            >
              <stat.icon className="mx-auto mb-2 text-primary" size={22} />
              <div className="text-2xl md:text-3xl font-extrabold gradient-text-blue font-mono">
                {inView ? (
                  <CountUp
                    end={stat.value}
                    decimals={stat.decimals}
                    duration={1.8}
                    suffix={stat.suffix}
                  />
                ) : (
                  "0"
                )}
              </div>
              <div className="text-xs text-muted mt-1">{stat.label}</div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass glass-hover rounded-2xl p-5 text-center col-span-2 md:col-span-1"
          >
            <GraduationCap className="mx-auto mb-2 text-secondary" size={22} />
            <div className="text-2xl md:text-3xl font-extrabold gradient-text-blue font-mono">
              {PERSONAL_INFO.expectedGraduation.split(" ")[1] ?? "2027"}
            </div>
            <div className="text-xs text-muted mt-1">Expected Graduation</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
