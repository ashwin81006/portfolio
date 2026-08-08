"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useEffect, useState } from "react";

export default function FindMeOnline() {
  const [leetcodeSolved, setLeetcodeSolved] = useState<number | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/stats');
        if (res.ok) {
          const data = await res.json();
          setLeetcodeSolved(data.leetcodeSolved);
        }
      } catch (error) {
        console.error("Failed to fetch LeetCode stats", error);
      }
    };
    fetchStats();
  }, []);

  const links = [
    {
      platform: "GitHub",
      username: "@ashwin81006",
      url: "https://github.com/ashwin81006",
      icon: FaGithub,
      extra: null
    },
    {
      platform: "LeetCode",
      username: "@ASHWIN878",
      url: "https://leetcode.com/u/ASHWIN878/",
      icon: Code2,
      extra: leetcodeSolved ? `${leetcodeSolved}+ Problems Solved` : "93+ Problems Solved"
    },
    {
      platform: "LinkedIn",
      username: "Ashwin Siva",
      url: "#", // Update with actual LinkedIn
      icon: FaLinkedin,
      extra: null
    }
  ];

  return (
    <section id="online" className="py-24 relative z-10 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-display flex items-center gap-4">
              <span className="text-[#00ff99] font-mono text-xl">07.</span>
              Find Me Online
              <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {links.map((link, idx) => (
              <motion.a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#00ff99]/30 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center text-zinc-400 group-hover:text-[#00ff99] group-hover:shadow-[0_0_15px_rgba(0,255,153,0.2)] transition-all">
                    <link.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-display text-white mb-1">{link.platform}</h3>
                    <div className="flex items-center gap-3">
                      <span className="text-zinc-400 text-sm font-mono">{link.username}</span>
                      {link.extra && (
                        <>
                          <span className="w-1 h-1 rounded-full bg-zinc-600" />
                          <span className="text-[#00ff99] text-xs font-mono bg-[#00ff99]/10 px-2 py-0.5 rounded-md">
                            {link.extra}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-zinc-600 group-hover:text-[#00ff99] transition-colors pr-4">
                  <ExternalLink size={20} />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
