"use client";

import { motion } from "framer-motion";
import { Terminal as TerminalIcon } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface OutputLine {
  id: string;
  type: "command" | "output" | "error";
  text: string;
}

// Helper to check for typos
function getLevenshteinDistance(a: string, b: string): number {
  const matrix = [];
  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) == a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(matrix[i - 1][j - 1] + 1, Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1));
      }
    }
  }
  return matrix[b.length][a.length];
}

export default function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<OutputLine[]>([
    { id: "init-1", type: "output", text: "Portfolio OS [Version 1.0.0]" },
    { id: "init-2", type: "output", text: "Type 'help' to see available commands." },
  ]);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: Record<string, string> = {
    help: "Available commands: whoami, experience, stack, dotnet, projects, online, resume, contact, clear",
    whoami: "Navigating to About section...",
    experience: "Navigating to Experience timeline...",
    stack: "Navigating to Tech Stack...",
    dotnet: "Navigating to Building with .NET...",
    projects: "Navigating to Featured Projects...",
    online: "Navigating to Find Me Online...",
    resume: "Downloading resume PDF...",
    contact: "Navigating to Contact section...",
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();

    if (!cmd) return;

    const newHistory: OutputLine[] = [
      ...history,
      { id: Date.now().toString(), type: "command", text: `ashwin@portfolio:~$ ${input}` }
    ];

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    if (commands[cmd]) {

      // Handle Navigation & Download
      if (cmd === 'resume') {
        newHistory.push({ id: Date.now().toString() + "-out", type: "output", text: "Downloading resume PDF..." });
        setTimeout(() => {
          const link = document.createElement('a');
          link.href = '/resume.pdf';
          link.download = 'Ashwin_Siva_Resume.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }, 500);
      } else {
        newHistory.push({ id: Date.now().toString() + "-out", type: "output", text: commands[cmd] });

        // Handle Navigation
        const navMap: Record<string, string> = {
          whoami: "about-section",
          experience: "experience",
          stack: "stack",
          dotnet: "focus",
          projects: "projects",
          online: "online",
          contact: "resume"
        };

        if (navMap[cmd]) {
          setTimeout(() => {
            const el = document.getElementById(navMap[cmd]);
            if (el) {
              // Scroll to element accounting for fixed header if any
              const y = el.getBoundingClientRect().top + window.scrollY - 100;
              window.scrollTo({ top: y, behavior: 'smooth' });
            }
          }, 300);
        }
      }
    } else {
      const allCommands = [...Object.keys(commands), "clear"];
      const isTypo = allCommands.some(validCmd => {
        const dist = getLevenshteinDistance(cmd, validCmd);
        // Only trigger for close typos (1 or 2 characters off, depending on length)
        const threshold = validCmd.length <= 4 ? 1 : 2;
        return dist > 0 && dist <= threshold;
      });

      if (isTypo || ["hlelp", "hep", "hepl", "helpp", "hlp", "hlep", "he;p"].includes(cmd)) {
        newHistory.push({ id: Date.now().toString() + "-err1", type: "error", text: `ERROR: Syntax failure.` });
        newHistory.push({ id: Date.now().toString() + "-err2", type: "output", text: `Redirecting to mandatory typing classes...` });
        setTimeout(() => {
          window.location.href = '/learn-to-type';
        }, 1500);
      } else {
        newHistory.push({ id: Date.now().toString() + "-err", type: "error", text: `'${cmd}' is not recognized as an internal or external command.` });
      }
    }

    setHistory(newHistory);
    setInput("");
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  // Keep focus on input when clicking terminal area
  const focusInput = () => {
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className="w-full relative z-20 pt-8 px-4 md:px-6 mb-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <div
          className="rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#0a0a0a] flex flex-col h-[350px]"
          onClick={focusInput}
        >
          {/* Terminal Header */}
          <div className="bg-zinc-900/80 px-4 py-3 flex items-center gap-2 border-b border-white/5 flex-shrink-0">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="flex-1 flex justify-center items-center gap-2 text-zinc-400 text-xs font-mono">
              <TerminalIcon size={14} />
              <span>terminal</span>
            </div>
          </div>

          {/* Terminal Body */}
          <div ref={containerRef} className="p-4 md:p-6 font-mono text-sm md:text-base flex-1 overflow-y-auto hide-scrollbar flex flex-col gap-2">
            {history.map((line) => (
              <div
                key={line.id}
                className={`${line.type === 'error' ? 'text-red-400' : line.type === 'command' ? 'text-white' : 'text-[#00ff99]'}`}
              >
                {line.text}
              </div>
            ))}

            <form onSubmit={handleCommand} className="flex gap-2 mt-2 group relative">
              <span className="text-white shrink-0">ashwin@portfolio:~$ </span>
              <div className="relative flex-1 flex items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-[#00ff99] caret-transparent z-10"
                  autoFocus
                  spellCheck={false}
                />
                {/* Custom Blinking Cursor */}
                <div
                  className="absolute left-0 top-0 bottom-0 pointer-events-none"
                  style={{ transform: `translateX(${input.length}ch)` }}
                >
                  <div className="w-2.5 h-5 bg-[#00ff99] animate-pulse opacity-80" />
                </div>
              </div>
            </form>
            <div className="h-4 shrink-0" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
