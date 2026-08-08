"use client";

import { ExternalLink, Briefcase, Code } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

const detailedProjects = [
  {
    name: "ReviewFlow",
    type: "Personal Project",
    solution: "ReviewFlow is a scheduling system designed to manage faculty project reviews and evaluations in a college environment. It organizes review slots, helps prevent scheduling conflicts, and gives students clear review timings across web, Android and Windows.",
    tech: ["C#", "ASP.NET Core", ".NET MAUI", "PostgreSQL", "Entity Framework Core"],
    github: "https://github.com/ashwin81006/ReviewFlow",
    demo: ""
  },
  {
    name: "MyBeat Crest",
    type: "Internship Project",
    solution: "A health and wellness application built for Windows. Integrated backend data services and developed cross-platform features to track wellness metrics.",
    tech: ["C#", ".NET MAUI", "ASP.NET Core"],
    github: "",
    demo: "https://apps.microsoft.com/detail/9plf4g3pjk0h?hl=en-US&gl=IN"
  },
  {
    name: "SentinelX",
    type: "Personal Project",
    solution: "A lightweight Windows system-monitoring application for tracking CPU, memory, and network usage in real time.",
    tech: ["C#", ".NET", "Windows API"],
    github: "https://github.com/ashwin81006/SentinelX",
    demo: ""
  },
  {
    name: "Smart Nutrition and Health Prediction",
    type: "Personal Project",
    solution: "A data-driven machine learning system that predicts potential health outcomes and deficiencies based on a user's nutritional intake history.",
    tech: ["Python", "Machine Learning", "Pandas", "scikit-learn"],
    github: "https://github.com/ashwin81006/Smart-Nutrition-and-Health-Prediction-System",
    demo: ""
  }
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 relative z-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display flex items-center gap-4">
              <span className="text-[#00ff99] font-mono text-xl">05.</span>
              Featured Projects
              <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {detailedProjects.map((project, idx) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-col bg-white/[0.02] border border-white/10 rounded-xl overflow-hidden hover:border-[#00ff99]/30 transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(0,255,153,0.05)]"
              >
                {/* Visual Header / Preview Area */}
                <div className="h-48 bg-gradient-to-br from-zinc-900 to-black border-b border-white/5 relative flex items-center justify-center overflow-hidden">
                  {/* Subtle decorative background pattern */}
                  <div className="absolute inset-0 opacity-[0.15] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:12px_12px]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-0" />
                  
                  {/* Large Project Number */}
                  <div className="absolute top-4 left-6 text-5xl font-bold font-display text-white/5 z-10 transition-all group-hover:text-white/10 group-hover:scale-110">
                    0{idx + 1}
                  </div>
                  
                  <h3 className="relative z-10 text-2xl font-bold font-display text-white px-6 text-center tracking-wide group-hover:text-[#00ff99] transition-colors">
                    {project.name}
                  </h3>
                </div>

                {/* Content Body */}
                <div className="flex flex-col flex-1 p-6 md:p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      {project.type === "Internship Project" && (
                        <div className="flex items-center gap-1.5 text-[#00ff99] text-xs font-mono mb-2 uppercase tracking-wider bg-[#00ff99]/10 px-2 py-1 rounded-md inline-flex">
                          <Briefcase size={12} />
                          {project.type}
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-zinc-400 text-base leading-relaxed font-sans font-light mb-8 flex-1">
                    {project.solution}
                  </p>
                  
                  {/* Footer: Tech Stack Chips & Links */}
                  <div className="mt-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map(t => (
                        <span key={t} className="bg-white/5 border border-white/10 rounded-md px-2.5 py-1 text-xs font-mono text-zinc-400">
                          {t}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-4 items-center sm:self-end">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-[#00ff99] transition-all bg-black p-2 rounded-full border border-white/10 hover:border-[#00ff99]/30">
                          <FaGithub size={18} />
                        </a>
                      )}
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-[#00ff99] transition-all bg-black p-2 rounded-full border border-white/10 hover:border-[#00ff99]/30" title="View App">
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
