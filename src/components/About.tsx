"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about-section" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-display flex items-center gap-4">
              <span className="text-[#00ff99] font-mono text-xl">01.</span>
              About Me
              <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
            </h2>
          </div>
            
          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8 space-y-6 text-lg text-zinc-300 leading-relaxed font-sans font-light shadow-xl relative overflow-hidden">
            {/* Subtle top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00ff99]/30 to-transparent" />
            
            <p>
              I&apos;m an Integrated M.Sc. Data Science student at PSG College of Technology.
            </p>
            <p>
              I enjoy exploring technology by building things rather than only studying concepts in class. My interests span software development, C#/.NET, databases, web development and machine learning.
            </p>
            <p>
              I&apos;ve worked on projects ranging from backend APIs and cross-platform applications to data and machine-learning based systems. Each project has mainly been a way for me to learn something new and understand how different parts of software fit together.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
