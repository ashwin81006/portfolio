"use client";

import { motion } from "framer-motion";
import { Code2, Server, Layers } from "lucide-react";

export default function CurrentFocus() {
  const focuses = [
    {
      title: "DSA & Problem Solving",
      icon: Code2,
      description: "Practicing algorithms and data structures on LeetCode to improve optimization and logic building skills."
    },
    {
      title: "System Design",
      icon: Server,
      description: "Learning how to design scalable and reliable backend architectures for modern applications."
    },
    {
      title: "Advanced .NET Architecture",
      icon: Layers,
      description: "Exploring clean architecture, microservices, and advanced design patterns in the ASP.NET Core ecosystem."
    }
  ];

  return (
    <section id="focus" className="py-20 relative z-10 border-t border-white/5 bg-black/40">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-display flex items-center gap-4">
              <span className="text-[#00ff99] font-mono text-xl">04.</span>
              Currently Exploring
              <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {focuses.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="flex flex-col bg-white/[0.02] border border-white/10 rounded-xl p-6 md:p-8 hover:-translate-y-2 hover:border-[#00ff99]/30 hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-black border border-white/10 flex items-center justify-center text-[#00ff99] mb-6">
                  <item.icon size={20} />
                </div>
                <h3 className="text-xl font-bold text-white font-display mb-3">{item.title}</h3>
                <p className="text-zinc-400 font-sans font-light text-sm leading-relaxed">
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
