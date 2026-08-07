"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      id: 1,
      role: "Data Analyst Intern",
      company: "UVS Cube Infotech",
      date: "Summer Intern",
      description: "[Editable placeholder: Conducted data analysis, created visual dashboards, and developed data pipelines to support business decision-making.]",
    },
    {
      id: 2,
      role: "Software Development Intern",
      company: "MyBeatCrest",
      date: "Internship",
      description: "[Editable placeholder: Developed backend services using C# and integrated machine learning models to improve music beat categorization and search capabilities.]",
    },
  ];

  const leadership = [
    {
      id: 1,
      role: "Placement Representative",
      company: "Department of Applied Mathematics and Computational Sciences, PSG College of Technology",
      date: "Current",
    }
  ];

  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
            <span className="text-[#00ff99] font-mono text-xl">04.</span>
            Experience
            <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
          </h2>

          <div className="space-y-8">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative pl-8 md:pl-0">
                <div className="md:grid md:grid-cols-4 md:gap-8 items-start">
                  <div className="hidden md:block text-zinc-400 font-mono text-sm mt-1">
                    {exp.date}
                  </div>
                  <div className="md:col-span-3 glass p-6 rounded-2xl group hover:border-[#00ff99]/30 transition-colors">
                    <div className="md:hidden text-[#00ff99] font-mono text-xs mb-2">
                      {exp.date}
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#00ff99] transition-colors">
                      {exp.role}
                    </h3>
                    <div className="text-lg text-zinc-300 mb-4 flex items-center gap-2">
                      <Briefcase size={16} className="text-zinc-500" />
                      {exp.company}
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mt-24 mb-12 flex items-center gap-4">
            <span className="text-[#00ff99] font-mono text-xl">05.</span>
            Leadership
            <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
          </h2>

          <div className="space-y-8">
            {leadership.map((lead) => (
              <div key={lead.id} className="glass p-6 rounded-2xl border-l-4 border-l-[#00ff99]">
                <h3 className="text-xl font-bold text-white mb-2">
                  {lead.role}
                </h3>
                <p className="text-zinc-400">
                  {lead.company}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
