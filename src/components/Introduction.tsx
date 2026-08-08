"use client";

import { useState, useEffect, useRef } from "react";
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
  { name: ".NET", x: 15, y: -110, delay: 0 },
  { name: "C#", x: 90, y: -60, delay: 0.2 },
  { name: "Git", x: 135, y: 10, delay: 0.8 },
  { name: "Python", x: 160, y: 80, delay: 1.2 },
  { name: "MAUI", x: 60, y: 120, delay: 0.4 },
  { name: "SQL", x: -30, y: 140, delay: 0.6 },
  { name: "IoT", x: -110, y: 90, delay: 1.4 },
  { name: "Data", x: -130, y: 15, delay: 1.8 },
  { name: "ML", x: -150, y: -45, delay: 1.6 },
  { name: "API", x: -80, y: -90, delay: 1.0 }
];

export default function Introduction() {
  const [titleIndex, setTitleIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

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
              I enjoy learning by building. I work with C#, .NET, databases, web technologies and machine learning, and I like turning ideas into working applications through hands-on experimentation. Whether it&apos;s a software application, a machine learning model, or a hardware and IoT experiment, I learn best by actually building and figuring things out along the way.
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
              <a
                href="/resume.pdf"
                download="Ashwin_Siva_Resume.pdf"
                className="px-6 py-3 rounded-full glass text-white font-medium flex items-center gap-2 hover:bg-white/10 transition-all hover:scale-105 active:scale-95"
              >
                Resume <Download size={18} />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a href="https://github.com/ashwin81006" target="_blank" rel="noopener noreferrer" title="GitHub Profile" className="px-4 py-2.5 rounded-full bg-white/[0.02] border border-white/10 text-zinc-400 hover:text-[#00ff99] hover:border-[#00ff99]/30 transition-all hover:scale-105 flex items-center gap-2">
                <FaGithub size={18} />
                <span className="text-sm font-medium font-sans">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/ashwin-siva-ab5217377/" target="_blank" rel="noopener noreferrer" title="LinkedIn Profile" className="px-4 py-2.5 rounded-full bg-white/[0.02] border border-white/10 text-zinc-400 hover:text-[#00ff99] hover:border-[#00ff99]/30 transition-all hover:scale-105 flex items-center gap-2">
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
            ref={containerRef}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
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
                className="absolute left-1/2 top-1/2 -ml-8 -mt-8 z-20 flex justify-center items-center pointer-events-none"
                initial={{
                  x: icon.x,
                  y: icon.y
                }}
                animate={{
                  x: [icon.x, icon.x + (i % 2 === 0 ? 15 : -15), icon.x + (i % 2 === 0 ? -15 : 15), icon.x],
                  y: [icon.y, icon.y - (i % 3 === 0 ? 20 : -15), icon.y + 15, icon.y],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 8 + i * 1.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0
                }}
              >
                <motion.div
                  className="min-w-[64px] h-16 px-4 rounded-2xl glass flex items-center justify-center font-bold text-sm text-white/90 shadow-lg border-white/10 whitespace-nowrap"
                >
                  {icon.name}
                </motion.div>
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
