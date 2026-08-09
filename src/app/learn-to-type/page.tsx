"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import CustomCursor from "@/components/CustomCursor";

export default function LearnToType() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      <CustomCursor color="red" />
      {/* Background Warning Effect */}
      <div className="absolute inset-0 bg-red-950/20 animate-pulse pointer-events-none" />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="relative z-10 max-w-2xl bg-zinc-950 border-2 border-red-500/50 p-8 md:p-12 rounded-3xl shadow-[0_0_100px_rgba(239,68,68,0.2)]"
      >
        <div className="flex justify-center mb-6">
          <motion.div
            animate={{ rotate: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 0.5, ease: "linear" }}
          >
            <AlertTriangle size={80} className="text-red-500" />
          </motion.div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold font-display text-white mb-4 uppercase tracking-wider">
          Critical System Failure
        </h1>
        
        <h2 className="text-2xl font-mono text-red-400 mb-8">
          Error Code: PEBKAC
          <br />
          <span className="text-sm text-zinc-500">(Problem Exists Between Keyboard And Chair)</span>
        </h2>

        <div className="space-y-4 text-zinc-300 font-sans text-lg mb-12">
          <p>
            You attempted to execute a command, but you couldn't even type it without a spelling mistake.
          </p>
          <p>
            Yes, you clearly need help. 
            Unfortunately, this portfolio is not equipped to teach basic touch typing.
          </p>
        </div>

        <Link href="/">
          <button className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/50 font-mono py-4 px-8 rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:scale-105 active:scale-95">
            I accept my shame. Take me back.
          </button>
        </Link>
      </motion.div>
    </div>
  );
}
