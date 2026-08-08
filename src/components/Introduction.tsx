"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Code2, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";

const subtitles = [
  "C# Developer",
  ".NET Developer",
  "Data Science Student"
];

const floatingIcons = [
  { name: ".NET", color: "#512BD4", x: -20, y: -40, delay: 0 },
  { name: "C#", color: "#9B4993", x: 40, y: -20, delay: 0.2 },
  { name: "MAUI", color: "#512BD4", x: 60, y: 30, delay: 0.4 },
  { name: "SQL", color: "#00758F", x: -30, y: 50, delay: 0.6 },
  { name: "Git", color: "#F05032", x: 10, y: 70, delay: 0.8 },
  { name: "API", color: "#00ff99", x: -50, y: 10, delay: 1.0 },
];

export default function Introduction() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % subtitles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-10 overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full relative z-10">
        
        {/* Left Content */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight text-white mb-2">
              ASHWIN <span className="text-gradient-emerald">SIVA</span>
            </h1>
            
            <div className="h-10 relative overflow-hidden flex items-center">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={titleIndex}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "anticipate" }}
                  className="text-xl md:text-2xl font-mono text-zinc-400 absolute"
                >
                  {subtitles[titleIndex]}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-zinc-400 max-w-xl flex flex-col gap-4 leading-relaxed"
          >
            <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl font-light">
              I enjoy learning by building. I work with C#, .NET, databases, web technologies and machine learning, and I like turning ideas into working applications through hands-on experimentation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-6 mt-4"
          >
            <div className="flex flex-wrap gap-4">
              <Link
                href="#projects"
                className="px-6 py-3 rounded-full bg-[#00ff99] text-black font-semibold flex items-center gap-2 hover:bg-[#00cc7a] transition-all hover:scale-105 active:scale-95"
              >
                Projects <ArrowRight size={18} />
              </Link>
              <Link
                href="#resume"
                className="px-6 py-3 rounded-full glass text-white font-medium flex items-center gap-2 hover:bg-white/10 transition-all hover:scale-105 active:scale-95"
              >
                Resume <Download size={18} />
              </Link>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <a href="https://github.com/ashwin81006" target="_blank" rel="noopener noreferrer" title="GitHub Profile" className="px-4 py-2.5 rounded-full bg-white/[0.02] border border-white/10 text-zinc-400 hover:text-[#00ff99] hover:border-[#00ff99]/30 transition-all hover:scale-105 flex items-center gap-2">
                <FaGithub size={18} />
                <span className="text-sm font-medium font-sans">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/ashwin-siva" target="_blank" rel="noopener noreferrer" title="LinkedIn Profile" className="px-4 py-2.5 rounded-full bg-white/[0.02] border border-white/10 text-zinc-400 hover:text-[#00ff99] hover:border-[#00ff99]/30 transition-all hover:scale-105 flex items-center gap-2">
                <FaLinkedin size={18} />
                <span className="text-sm font-medium font-sans">LinkedIn</span>
              </a>
              <a href="https://leetcode.com/u/ASHWIN878/" target="_blank" rel="noopener noreferrer" title="LeetCode Profile" className="px-4 py-2.5 rounded-full bg-white/[0.02] border border-white/10 text-zinc-400 hover:text-[#00ff99] hover:border-[#00ff99]/30 transition-all hover:scale-105 flex items-center gap-2">
                <Code2 size={18} />
                <span className="text-sm font-medium font-sans">LeetCode</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Content - 3D/Floating Elements */}
        <div className="relative h-[400px] md:h-[500px] hidden lg:flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative w-64 h-64 md:w-80 md:h-80"
          >
            {/* Center core */}
            <div className="absolute inset-0 m-auto w-32 h-32 rounded-full glass-emerald flex items-center justify-center shadow-[0_0_50px_rgba(0,255,153,0.3)] border border-[#00ff99]/30 z-10">
              <Code2 size={48} className="text-[#00ff99]" />
            </div>

            {/* Floating Orbits */}
            {floatingIcons.map((icon, i) => (
              <motion.div
                key={icon.name}
                className="absolute left-1/2 top-1/2 -ml-8 -mt-8 w-16 h-16 rounded-2xl glass flex items-center justify-center font-bold text-sm text-white/80 shadow-lg border-white/10"
                initial={{ 
                  x: icon.x * 2, 
                  y: icon.y * 2,
                  opacity: 0
                }}
                animate={{
                  x: [icon.x * 3, icon.x * 3 + 10, icon.x * 3],
                  y: [icon.y * 3, icon.y * 3 - 15, icon.y * 3],
                  opacity: 1,
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: icon.delay
                }}
              >
                {icon.name}
              </motion.div>
            ))}
            
            {/* Background glowing rings */}
            <motion.div 
              className="absolute inset-[-50%] border border-[#00ff99]/10 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute inset-[-25%] border border-[#00ff99]/20 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
