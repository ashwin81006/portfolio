"use client";

import { motion } from "framer-motion";

export default function TechJourney() {
  const journeySteps = [
    "Python",
    "Machine Learning",
    "Backend Development",
    "C#",
    "ASP.NET Core",
    ".NET MAUI",
    "Software Architecture",
  ];

  return (
    <section id="journey" className="py-24 relative z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4">
            <span className="text-[#00ff99] font-mono text-xl">03.</span>
            Tech Journey
            <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
          </h2>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-white/10 via-[#00ff99]/50 to-white/10 -translate-y-1/2 hidden md:block" />

            <div className="flex flex-col md:flex-row flex-wrap md:flex-nowrap justify-between gap-6 relative z-10">
              {journeySteps.map((step, idx) => (
                <div key={step} className="flex flex-col items-center gap-4 relative group w-full md:w-auto">
                  {/* Vertical connecting line for mobile */}
                  {idx !== journeySteps.length - 1 && (
                    <div className="absolute top-full left-1/2 w-[2px] h-6 bg-gradient-to-b from-[#00ff99]/50 to-white/10 -translate-x-1/2 md:hidden" />
                  )}
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.5, 
                      delay: idx * 0.15,
                      type: "spring",
                      stiffness: 100
                    }}
                    className="glass px-6 py-4 rounded-xl border border-white/5 hover:border-[#00ff99]/50 transition-all duration-300 relative whitespace-nowrap text-center shadow-lg hover:shadow-[0_0_20px_rgba(0,255,153,0.2)] bg-black/50 hover:-translate-y-2"
                  >
                    <span className="text-white font-medium text-sm md:text-base">{step}</span>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 + 0.3 }}
                    className="w-3 h-3 rounded-full bg-white/20 group-hover:bg-[#00ff99] group-hover:shadow-[0_0_10px_#00ff99] transition-all hidden md:block" 
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
