"use client";

import { motion } from "framer-motion";
import { Terminal, Wrench, Bug } from "lucide-react";

export default function MyPhilosophy() {
  const principles = [
    {
      title: "Learn by Building",
      description: "Classrooms teach theory, but real learning happens in the editor. I build actual products to understand how systems fit together.",
      icon: Terminal
    },
    {
      title: "Embrace the Bugs",
      description: "Debugging is just reverse-engineering the unexpected. Tracing issues and fixing them is where deep architectural knowledge is forged.",
      icon: Bug
    },
    {
      title: "Continuous Refinement",
      description: "Code is never truly 'done'. I constantly experiment, refactor, and look for ways to make applications faster, cleaner, and more resilient.",
      icon: Wrench
    }
  ];

  return (
    <section className="py-24 relative z-10">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-16 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-4">
              <span className="text-[#00ff99] font-mono text-xl">02.</span>
              My Philosophy
              <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              I believe the most effective way to master software engineering is to get your hands dirty. I don&apos;t just study documentation—I stress-test concepts by building, breaking, and improving software in the real world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((principle, i) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass p-8 rounded-2xl border-white/5 hover:border-[#00ff99]/30 transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00ff99] opacity-0 blur-[60px] group-hover:opacity-10 transition-opacity duration-500 rounded-full" />
                <principle.icon size={32} className="text-zinc-500 mb-6 group-hover:text-[#00ff99] transition-colors" />
                <h3 className="text-xl font-bold text-white mb-3">{principle.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
