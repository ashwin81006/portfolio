"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Star, GitFork, LayoutTemplate } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  language: string;
}

const detailedProjects = [
  {
    name: "ReviewFlow",
    problem: "Scheduling project evaluations and managing faculty reviews was manual, error-prone, and time-consuming.",
    solution: "A streamlined scheduling platform that automates review slot allocation and simplifies the evaluation process.",
    features: ["Automated Scheduling", "Faculty Dashboard", "Real-time Notifications", "Role-based Access"],
    tech: ["ASP.NET Core", ".NET MAUI", "PostgreSQL", "Entity Framework"],
    architecture: "Monolithic API backend with PostgreSQL, serving a cross-platform .NET MAUI client.",
    learned: "Deepened my understanding of EF Core migrations, relational database design, and building robust REST APIs.",
  },
  {
    name: "MyBeatCrest",
    problem: "Music categorization and beat management lacked scalable backend infrastructure and intelligent tagging.",
    solution: "A scalable backend service that integrates machine learning models to improve music beat categorization and search capabilities.",
    features: ["Beat Categorization", "ML Integration", "Fast Search", "Audio Metadata Processing"],
    tech: ["C#", "Machine Learning", "Backend Architecture", "SQL"],
    architecture: "Microservice-oriented approach separating the audio processing ML pipeline from the main user-facing API.",
    learned: "Gained hands-on experience integrating ML models into a C# backend and optimizing large dataset queries.",
  }
];

export default function FeaturedProjects() {
  const [repos, setRepos] = useState<Repo[]>([]);

  useEffect(() => {
    async function fetchRepos() {
      try {
        const res = await fetch("https://api.github.com/users/ashwin81006/repos?sort=updated&per_page=100");
        if (res.ok) {
          const data = await res.json();
          setRepos(data);
        }
      } catch (error) {
        console.error("Error fetching repos:", error);
      }
    }
    fetchRepos();
  }, []);

  const featuredNames = ["ReviewFlow", "MyBeatCrest"];
  
  const featuredRepos = featuredNames.map(name => {
    const found = repos.find(r => r.name.toLowerCase() === name.toLowerCase());
    const details = detailedProjects.find(d => d.name === name);
    return {
      repo: found || {
        id: Math.random(),
        name: name,
        html_url: `https://github.com/ashwin81006/${name}`,
        homepage: "",
        stargazers_count: 0,
        forks_count: 0,
      },
      details: details!
    };
  });

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
              <span className="text-[#00ff99] font-mono text-xl">06.</span>
              Engineering Case Studies
              <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
            </h2>
          </div>

          <div className="space-y-20">
            {featuredRepos.map(({ repo, details }, idx) => (
              <Tilt
                key={repo.name}
                tiltMaxAngleX={2}
                tiltMaxAngleY={2}
                scale={1.01}
                transitionSpeed={2000}
                className="w-full"
              >
                <div className="glass rounded-3xl overflow-hidden border border-white/10 bg-black/40 group">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                    
                    {/* Left: Image/Hero Placeholder */}
                    <div className="relative h-[300px] lg:h-full min-h-[400px] bg-zinc-900 border-b lg:border-b-0 lg:border-r border-white/5 flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00ff99]/10 via-black to-black opacity-50" />
                      
                      {/* Placeholder UI representing the project */}
                      <div className="relative z-10 w-3/4 h-3/4 rounded-xl border border-white/10 bg-black/50 backdrop-blur-md shadow-2xl flex flex-col items-center justify-center gap-4 group-hover:scale-105 transition-transform duration-700">
                         <LayoutTemplate size={48} className="text-[#00ff99]/50" />
                         <span className="text-zinc-500 font-mono text-sm">[ {repo.name} Screenshot ]</span>
                      </div>
                    </div>

                    {/* Right: Case Study Details */}
                    <div className="p-8 md:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-6">
                          <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-[#00ff99] transition-colors">
                            {repo.name}
                          </h3>
                          <div className="flex gap-3">
                            <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg glass hover:text-[#00ff99] hover:bg-[#00ff99]/10 transition-all">
                              <FaGithub size={20} />
                            </a>
                            {repo.homepage && (
                              <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg glass hover:text-[#00ff99] hover:bg-[#00ff99]/10 transition-all">
                                <ExternalLink size={20} />
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="space-y-6">
                          <div>
                            <h4 className="text-[#00ff99] font-mono text-sm mb-2">/ Problem</h4>
                            <p className="text-zinc-300 text-sm md:text-base leading-relaxed">{details.problem}</p>
                          </div>
                          <div>
                            <h4 className="text-[#00ff99] font-mono text-sm mb-2">/ Solution</h4>
                            <p className="text-zinc-300 text-sm md:text-base leading-relaxed">{details.solution}</p>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="text-[#00ff99] font-mono text-sm mb-2">/ Features</h4>
                              <ul className="text-zinc-400 text-sm space-y-1 list-disc list-inside">
                                {details.features.map(f => <li key={f}>{f}</li>)}
                              </ul>
                            </div>
                            <div>
                              <h4 className="text-[#00ff99] font-mono text-sm mb-2">/ Architecture</h4>
                              <p className="text-zinc-400 text-sm leading-relaxed">{details.architecture}</p>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="text-[#00ff99] font-mono text-sm mb-2">/ What I Learned</h4>
                            <p className="text-zinc-400 text-sm leading-relaxed">{details.learned}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-2">
                        {details.tech.map(t => (
                          <span key={t} className="px-3 py-1 rounded-md glass text-xs font-mono text-zinc-300">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
