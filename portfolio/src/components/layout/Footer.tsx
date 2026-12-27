"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart, Code2 } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-blue-500/10 py-12 mt-0">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Code2 size={16} className="text-white" />
            </div>
            <div>
              <div className="font-bold text-sm gradient-text-blue">{PERSONAL_INFO.name}</div>
              <div className="text-xs text-muted">Cloud & DevOps Engineer</div>
            </div>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-2 text-sm text-muted"
          >
            <span>Made with</span>
            <Heart size={14} className="text-red-400 fill-red-400 animate-pulse" />
            <span>using Next.js & Tailwind CSS</span>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3"
          >
            {[
              { icon: Github, href: PERSONAL_INFO.github, label: "GitHub" },
              { icon: Linkedin, href: PERSONAL_INFO.linkedin, label: "LinkedIn" },
              { icon: Mail, href: `mailto:${PERSONAL_INFO.email}`, label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-muted hover:text-primary hover:border-primary/40 transition-all duration-200 hover:scale-110"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-muted/60">
          © {year} {PERSONAL_INFO.name}. All rights reserved. Built to impress.
        </div>
      </div>
    </footer>
  );
}
