"use client";

import { motion } from "framer-motion";
import { Code2, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="resume" className="py-24 relative z-10 border-t border-white/5 bg-black/50">
      <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 text-[#00ff99] font-mono mb-4">
            <span>08.</span>
            <span>Let&apos;s Connect</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold font-display text-white mb-6">
            Get In Touch
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Interested in a project, want to collaborate, or just want to talk tech? Feel free to reach out.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mb-16">
          <a
            href="https://github.com/ashwin81006"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-[#00ff99]/10 hover:text-[#00ff99] transition-all hover:-translate-y-2 group"
          >
            <FaGithub size={24} className="text-zinc-400 group-hover:text-[#00ff99]" />
          </a>
          <a
            href="https://www.linkedin.com/in/ashwin-siva-ab5217377/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-[#00ff99]/10 hover:text-[#00ff99] transition-all hover:-translate-y-2 group"
          >
            <FaLinkedin size={24} className="text-zinc-400 group-hover:text-[#00ff99]" />
          </a>
          <a
            href="https://leetcode.com/u/ASHWIN878/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-[#00ff99]/10 hover:text-[#00ff99] transition-all hover:-translate-y-2 group"
          >
            <Code2 size={24} className="text-zinc-400 group-hover:text-[#00ff99]" />
          </a>
          <a
            href="mailto:ashwinsiva.2k6@gmail.com"
            className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-[#00ff99]/10 hover:text-[#00ff99] transition-all hover:-translate-y-2 group"
          >
            <Mail size={24} className="text-zinc-400 group-hover:text-[#00ff99]" />
          </a>
        </div>

        <div className="text-zinc-500 font-mono text-sm">
          <p>© {new Date().getFullYear()} Ashwin Siva. Built with Next.js & TailwindCSS.</p>
        </div>
      </div>
    </section>
  );
}
