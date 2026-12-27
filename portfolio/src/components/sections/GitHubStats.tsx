"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Section";

const USERNAME = "Purushotham-BJ";

export default function GitHubStats() {
  return (
    <section className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          badge="Open Source"
          title="GitHub"
          highlight="Activity"
          description="Live stats pulled straight from my GitHub profile."
        />

        <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass glass-hover rounded-2xl p-4 overflow-hidden"
          >
            <Image
              src={`https://github-readme-stats.vercel.app/api?username=${USERNAME}&show_icons=true&theme=transparent&hide_border=true&title_color=3B82F6&icon_color=06B6D4&text_color=F8FAFC&bg_color=00000000`}
              alt="GitHub Stats"
              width={500}
              height={195}
              unoptimized
              className="w-full h-auto"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass glass-hover rounded-2xl p-4 overflow-hidden"
          >
            <Image
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${USERNAME}&layout=compact&theme=transparent&hide_border=true&title_color=3B82F6&text_color=F8FAFC&bg_color=00000000`}
              alt="Top Languages"
              width={500}
              height={195}
              unoptimized
              className="w-full h-auto"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-5xl mx-auto glass glass-hover rounded-2xl p-4 overflow-hidden mb-8"
        >
          <Image
            src={`https://github-readme-streak-stats.herokuapp.com/?user=${USERNAME}&theme=transparent&hide_border=true&background=00000000&ring=3B82F6&fire=8B5CF6&currStreakLabel=06B6D4`}
            alt="GitHub Streak"
            width={800}
            height={195}
            unoptimized
            className="w-full h-auto"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Github size={18} />
            View Full GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
