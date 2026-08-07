"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  { ssr: false, loading: () => <div className="h-[150px] flex items-center justify-center text-zinc-500 font-mono text-sm">Loading activity graph...</div> }
);

export default function GithubActivity() {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
            <span className="text-[#00ff99] font-mono text-xl">07.</span>
            GitHub Activity
            <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
          </h2>

          <div className="glass p-8 md:p-12 rounded-3xl border border-white/5 overflow-x-auto flex justify-center bg-black/40">
            <GitHubCalendar 
              username="ashwin81006" 
              colorScheme="dark"
              theme={{
                dark: ['#171717', '#004d2e', '#00995c', '#00cc7a', '#00ff99'],
              }}
              blockSize={14}
              blockMargin={6}
              fontSize={14}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
