"use client";

import { motion } from "framer-motion";

export default function MyPhilosophy() {
  const steps = [
    {
      num: "01",
      title: "BUILD",
      description: "Build things through real projects and experimentation.",
    },
    {
      num: "02",
      title: "BREAK",
      description: "Debug problems and understand why things fail.",
    },
    {
      num: "03",
      title: "IMPROVE",
      description: "Refactor, optimize, and improve as I learn.",
    }
  ];

  return (
    <section id="approach" className="py-20 relative z-10">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-display flex items-center gap-4">
              <span className="text-[#00ff99] font-mono text-xl">02.</span>
              Approach
              <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {steps.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col bg-white/[0.02] border border-white/10 rounded-xl p-8 hover:-translate-y-2 hover:border-[#00ff99]/30 hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className="text-[#00ff99] font-mono text-xl mb-6 opacity-80">
                  {item.num}
                </div>
                <div className="text-2xl font-bold font-display tracking-wider text-white mb-4">
                  {item.title}
                </div>
                <p className="text-zinc-400 text-base leading-relaxed font-sans font-light">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
