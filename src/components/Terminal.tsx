"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Terminal() {
  const [activeTab, setActiveTab] = useState("whoami");

  const tabs = [
    { id: "whoami", label: "whoami", href: "#about-section" },
    { id: "journey", label: "journey", href: "#journey" },
    { id: "stack", label: "stack", href: "#skills" },
    { id: "projects", label: "projects", href: "#projects" },
    { id: "resume", label: "resume", href: "#resume" },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto mt-12 mb-24 px-4">
      <div className="glass rounded-xl overflow-hidden border border-white/10 shadow-2xl">
        <div className="flex items-center px-4 py-3 bg-white/5 border-b border-white/5">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="mx-auto text-xs text-zinc-400 font-mono">
            ashwin@portfolio ~ zsh
          </div>
        </div>
        <div className="p-6 font-mono text-sm md:text-base">
          <div className="flex flex-col gap-4">
            {tabs.map((tab) => (
              <div key={tab.id} className="flex items-center gap-2 group">
                <span className="text-[#00ff99]">❯</span>
                <a
                  href={tab.href}
                  onClick={() => setActiveTab(tab.id)}
                  className={`transition-colors duration-200 ${
                    activeTab === tab.id
                      ? "text-white font-medium"
                      : "text-zinc-400 group-hover:text-zinc-200"
                  }`}
                >
                  {tab.label}
                </a>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="cursor"
                    className="w-2 h-5 bg-[#00ff99] ml-2 animate-pulse"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
