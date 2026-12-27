"use client";

import { motion } from "framer-motion";
import { GraduationCap, Target, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Section";

const INTERESTS = [
  "Cloud Computing",
  "DevOps Engineering",
  "Distributed Systems",
  "Backend Development",
  "Infrastructure Automation",
  "Microservices Architecture",
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          badge="Get To Know Me"
          title="About"
          highlight="Me"
        />

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left: Education card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 glass glass-hover rounded-2xl p-8"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4">
              <GraduationCap className="text-primary" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">{PERSONAL_INFO.degree}</h3>
            <p className="text-muted text-sm mb-4">{PERSONAL_INFO.university}</p>

            <div className="flex items-center justify-between py-3 border-t border-white/10">
              <span className="text-sm text-muted">CGPA</span>
              <span className="font-mono font-bold text-lg gradient-text-blue">
                {PERSONAL_INFO.cgpa}/10
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-t border-white/10">
              <span className="text-sm text-muted">Expected Graduation</span>
              <span className="font-mono font-bold text-foreground">
                {PERSONAL_INFO.expectedGraduation}
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-t border-white/10">
              <span className="text-sm text-muted">Location</span>
              <span className="font-medium text-foreground text-sm">
                {PERSONAL_INFO.location}
              </span>
            </div>
          </motion.div>

          {/* Right: Narrative + interests */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 space-y-6"
          >
            <p className="text-lg leading-relaxed text-foreground/90">
              I am a Computer Science and Engineering student at{" "}
              <span className="font-semibold text-primary">
                The National Institute of Engineering (NIE), Mysuru
              </span>{" "}
              with a CGPA of <span className="font-semibold">9.18</span>. I enjoy
              building scalable applications, automating deployment pipelines, and
              solving complex engineering challenges using modern technologies.
            </p>

            <div>
              <h4 className="flex items-center gap-2 text-sm font-semibold text-muted uppercase tracking-wider mb-3">
                <Sparkles size={16} className="text-secondary" />
                Interests
              </h4>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((interest, i) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="tech-badge"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="glass rounded-xl p-5 border-l-2 border-l-primary">
              <div className="flex items-start gap-3">
                <Target className="text-primary mt-1 shrink-0" size={20} />
                <p className="text-sm text-foreground/80 leading-relaxed">
                  <span className="font-semibold text-foreground">My long-term goal</span> is
                  to become a world-class Cloud and Software Engineer capable of
                  building large-scale systems that impact millions of users.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
