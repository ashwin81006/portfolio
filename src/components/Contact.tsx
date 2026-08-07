"use client";

import { Code2, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="resume" className="py-24 relative z-10 border-t border-white/5 bg-black/50">
      <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Let&apos;s build something <span className="text-gradient-emerald">together.</span>
        </h2>
        <p className="text-zinc-400 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
          I&apos;m always open to discussing new opportunities, exploring software architecture, or simply talking about the latest in the .NET ecosystem. If you are looking for a backend engineer who values practical execution and continuous refinement, my inbox is open.
        </p>

        <div className="flex justify-center gap-6 mb-16">
          <a
            href="https://github.com/ashwin81006"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-[#00ff99]/10 hover:text-[#00ff99] transition-all hover:-translate-y-2 group"
          >
            <FaGithub size={24} className="text-zinc-400 group-hover:text-[#00ff99]" />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-[#00ff99]/10 hover:text-[#00ff99] transition-all hover:-translate-y-2 group"
          >
            <FaLinkedin size={24} className="text-zinc-400 group-hover:text-[#00ff99]" />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-[#00ff99]/10 hover:text-[#00ff99] transition-all hover:-translate-y-2 group"
          >
            <Code2 size={24} className="text-zinc-400 group-hover:text-[#00ff99]" />
          </a>
          <a
            href="mailto:ashwinsiva.2k6@gmail.com"
            className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-[#00ff99]/10 hover:text-[#00ff99] transition-all hover:-translate-y-2 group"
          >
            <Mail size={24} className="text-zinc-400 group-hover:text-[#00ff99]" />
          </a>
        </div>

        <div className="text-zinc-500 font-mono text-sm">
          <p>© {new Date().getFullYear()} Ashwin Siva. Built with Next.js & TailwindCSS.</p>
        </div>
      </div>
    </section>
  );
}
