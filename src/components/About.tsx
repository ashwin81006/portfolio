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
          className="glass p-8 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00ff99] opacity-5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:opacity-10 transition-opacity duration-700" />
          
          <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-4">
            <span className="text-[#00ff99] font-mono text-xl">01.</span>
            About Me
            <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
          </h2>
          
          <div className="space-y-6 text-lg text-zinc-300 leading-relaxed">
            <p>
              My journey into tech didn&apos;t start with a profound realization, but with a simple curiosity to understand how things work behind the screen. As an Integrated M.Sc Data Science student at PSG College of Technology, I was initially exposed to data and algorithms, but I quickly found myself drawn to the architecture that powers it all.
            </p>
            <p>
              I discovered that I loved the process of engineering software—structuring databases, writing clean APIs, and watching lines of code turn into robust, functional systems. It wasn&apos;t just about making things work; it was about making them work beautifully and efficiently.
            </p>
            <p>
              Today, my focus is entirely on backend development and software architecture. I treat every project as a deliberate practice, constantly refining my ability to design scalable systems and write maintainable code. For me, engineering is about solving the right problems with the right tools, and continuously leveling up my craft through real-world execution.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
