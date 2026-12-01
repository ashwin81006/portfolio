"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import CountUp from "react-countup";

export default function QuickStats() {
  const [stats, setStats] = useState({ leetcode: 142, github: 16 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/stats');
        if (res.ok) {
          const data = await res.json();
          setStats({ leetcode: data.leetcodeSolved, github: data.githubRepos });
        }
      } catch (error) {
        console.error("Failed to fetch stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const displayStats = [
    { label: "LeetCode Problems", value: stats.leetcode, suffix: "" },
    { label: "GitHub Repositories", value: stats.github, suffix: "" },
  ];

  return (
    <section className="pb-12 relative z-10 -mt-8">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="bg-white/[0.02] border border-white/10 rounded-2xl shadow-xl flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-white/10 overflow-hidden">
            {displayStats.map((stat, idx) => (
              <div
                key={stat.label}
                className="flex-1 p-6 flex flex-col justify-center items-center group hover:bg-white/[0.02] transition-all duration-300"
              >
                <div className="text-4xl font-bold font-display text-white mb-2 group-hover:scale-105 transition-transform duration-300">
                  {!loading ? (
                    <CountUp end={stat.value} duration={2.5} separator="," />
                  ) : (
                    "..."
                  )}
                  <span className="text-[#00ff99]">{stat.suffix}</span>
                </div>
                <div className="text-zinc-400 font-sans font-medium text-xs md:text-sm tracking-widest uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
