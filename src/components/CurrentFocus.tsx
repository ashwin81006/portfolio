"use client";

import { motion } from "framer-motion";
import { Layers, Box, Database, Code2 } from "lucide-react";

export default function CurrentFocus() {
  const focusItems = [
    {
      title: "Building ReviewFlow",
      description: "Developing a robust review scheduling platform with ASP.NET Core and MAUI.",
      icon: Layers,
    },
    {
      title: "Strengthening DSA",
      description: "Deepening algorithmic problem-solving skills and data structure foundations.",
      icon: Code2,
    },
    {
      title: "System Design",
      description: "Studying scalable architectures, distributed systems, and backend patterns.",
      icon: Database,
    },
    {
      title: "Docker & Cloud",
      description: "Containerizing applications and exploring modern cloud deployment workflows.",
      icon: Box,
    },
  ];

  return (
    <section className="py-24 relative z-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
            <span className="text-[#00ff99] font-mono text-xl">05.</span>
            Current Focus
            <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {focusItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass p-6 rounded-2xl flex flex-col gap-4 group hover:border-[#00ff99]/30 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
              >
                <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#00ff99] opacity-0 blur-[40px] group-hover:opacity-10 transition-opacity duration-500 rounded-full" />
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-zinc-400 group-hover:text-[#00ff99] group-hover:bg-[#00ff99]/10 transition-all">
                  <item.icon size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
