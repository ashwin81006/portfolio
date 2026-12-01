"use client";

import { ExternalLink, Briefcase, Code } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

const detailedProjects = [
  {
    name: "MyBeat Crest",
    type: "Internship Project",
    image: "/projects/mybeat-crest.svg",
    imagePosition: "object-center",
    solution: "MyBeat Crest is a hospital management and analytics application designed for administrators, executives, and facility teams. It provides a centralized dashboard for monitoring operational metrics, overseeing facility information, and accessing key institutional data through a unified interface.",
    features: [
      "Executive Dashboard",
      "Operational Analytics",
      "Facility Oversight",
      "Administrative Controls",
      "Institutional Data Monitoring"
    ],
    tech: ["C#", ".NET MAUI", "ASP.NET Core"],
    github: "",
    demo: "https://apps.microsoft.com/detail/9plf4g3pjk0h?hl=en-US&gl=IN",
    demoText: "View on Microsoft Store →"
  },
  {
    name: "CTRLX",
    type: "Mobile & Desktop Systems",
    image: "/projects/ctrlx.png",
    imagePosition: "object-center",
    solution: "A mobile-to-PC remote control suite that turns an Android smartphone into an ultra-low-latency wireless trackpad, soft keyboard (IME) with voice-to-text, media controller, and PC power manager, routing JSON commands over TCP sockets to a Java/Win32 desktop receiver.",
    tech: ["Java", "Android", "TCP Sockets", "Win32 API", "Maven", "Gradle"],
    github: "https://github.com/ashwin81006/ctrlx",
    demo: ""
  },
  {
    name: "AWS Monitor",
    type: "Machine Learning Project",
    image: "/projects/aws-monitor.png",
    imagePosition: "object-center",
    solution: "An end-to-end meteorological quality control, anomaly detection, TreeSHAP explainability, and thermodynamic self-healing engine engineered for ISRO Automatic Weather Stations (VIT Vellore). Pairs a 13-feature physics-guided ML ensemble (Isolation Forest, One-Class SVM, LOF) with a FastAPI and .NET 10 MAUI dashboard.",
    tech: ["Python", "FastAPI", ".NET 10 MAUI", "Scikit-Learn", "TreeSHAP"],
    github: "https://github.com/ashwin81006/aws-monitor",
    demo: ""
  },
  {
    name: "FORGE",
    type: "Systems & C++ Project",
    image: "/projects/forge.png",
    imagePosition: "object-right",
    solution: "A high-performance lossless compression and archive management desktop application built in C++17 and Qt 6. Combines Canonical Huffman, LZW dictionary coding, and adaptive block-level selection inside a custom .forge binary container with SHA-256 and CRC-32 integrity verification.",
    tech: ["C++17", "Qt 6", "CMake", "Huffman & LZW", "SHA-256"],
    github: "https://github.com/ashwin81006/forge",
    demo: ""
  },
  {
    name: "MafiaCorp",
    type: "Full-Stack & Game Server Project",
    image: "/projects/mafiacorp.svg",
    imagePosition: "object-right",
    solution: "A real-time, cross-platform multiplayer social deduction game inspired by Discord MafiaBot. Features a high-performance Java Netty WebSocket game engine, an ASP.NET Core Web API with PostgreSQL and JWT auth, a .NET MAUI client (Android, Windows, iOS), and Dockerized deployment.",
    tech: ["C#", ".NET MAUI", "ASP.NET Core", "Java Netty", "PostgreSQL", "Docker"],
    github: "https://github.com/ashwin81006/mafia-corp",
    demo: ""
  },
  {
    name: "Dual Arena",
    type: "Game Development Project",
    image: "/projects/dual-arena.jpg",
    imagePosition: "object-center",
    solution: "An online 2D turn-based multiplayer fighting game built with Unity (URP), Node.js (Express), and MySQL. Features 4-digit room-code 1v1 duels, secret simultaneous move selection, heartbeat disconnect/forfeit detection, 4/8/16-player knockout tournaments, and persistent player stats across PC and Android.",
    tech: ["C#", "Unity (URP)", "Node.js", "Express", "MySQL"],
    github: "https://github.com/ashwin81006/dual-arena-game",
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
                {/* Visual Header / Hero Image */}
                <div className="aspect-video bg-zinc-950 border-b border-white/5 relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.name} hero`}
                    className={`w-full h-full object-cover ${project.imagePosition} transition-transform duration-500 group-hover:scale-105`}
                  />

                  {/* Layered Scrims for Title Contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/45 to-transparent z-10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/75 via-transparent to-transparent z-10" />

                  {/* Project Number Pill */}
                  <div className="absolute top-4 left-5 z-20 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-xs font-mono text-[#00ff99] tracking-wider">
                    0{idx + 1}
                  </div>

                  {/* Bottom-Left Title Placement */}
                  <div className="absolute bottom-4 left-5 right-5 z-20 flex flex-col gap-1">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                      {project.type}
                    </span>
                    <h3 className="text-2xl font-bold font-display text-white tracking-wide group-hover:text-[#00ff99] transition-colors drop-shadow-md">
                      {project.name}
                    </h3>
                  </div>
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

                  <div className="flex flex-col flex-1 mb-8">
                    <p className="text-zinc-400 text-base leading-relaxed font-sans font-light">
                      {project.solution}
                    </p>
                    
                    {project.features && project.features.length > 0 && (
                      <ul className="space-y-2 mt-4">
                        {project.features.map((feature, i) => (
                          <li key={i} className="text-zinc-300 font-sans font-light text-sm flex items-start gap-3">
                            <span className="text-[#00ff99] mt-1.5 text-[10px] opacity-80">●</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  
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
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className={`text-zinc-500 hover:text-[#00ff99] transition-all bg-black rounded-full border border-white/10 hover:border-[#00ff99]/30 flex items-center justify-center ${project.demoText ? 'px-4 py-2 gap-2 text-sm font-medium' : 'p-2'}`} title="View App">
                          {project.demoText ? project.demoText : <ExternalLink size={18} />}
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
