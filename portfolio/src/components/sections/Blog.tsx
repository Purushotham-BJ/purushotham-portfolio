"use client";

import { motion } from "framer-motion";
import { Clock, ArrowRight, FileText } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Section";

export default function Blog() {
  return (
    <section className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          badge="Writing"
          title="From the"
          highlight="Blog"
          description="Sharing what I learn about cloud, DevOps, and system design. Articles coming soon."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BLOG_POSTS.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-6 relative group cursor-default"
            >
              {post.comingSoon && (
                <span className="absolute top-4 right-4 text-[10px] font-mono font-semibold px-2 py-1 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/30">
                  Soon
                </span>
              )}
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <FileText size={18} className="text-primary" />
              </div>
              <span className="tech-badge text-[10px] mb-3 inline-block">
                {post.category}
              </span>
              <h3 className="font-bold text-sm mb-2 leading-snug group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-xs text-muted leading-relaxed mb-4">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between text-xs text-muted/70 pt-3 border-t border-white/10">
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {post.readTime}
                </span>
                <ArrowRight size={14} className="opacity-50" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
