"use client";

import { motion } from "framer-motion";
import { Briefcase, Users } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Data Analyst Intern",
      company: "UVS Cube Infotech",
      location: "Remote / On-site",
      period: "Summer Internship",
      icon: Briefcase,
      achievements: [
        "Contributed to the development of MyBeat Crest, a hospital management and analytics application used for administrative and operational monitoring.",
        "Built predictive machine learning models in Python and deployed them via FastAPI to provide data-driven insights for hospital operations.",
        "Developed cross-platform data visualization dashboards and application interfaces using C#, .NET, and .NET MAUI."
      ]
    },
    {
      role: "Placement Representative",
      company: "M.Sc. Data Science, PSG College of Technology",
      location: "Coimbatore, India",
      period: "Current",
      icon: Users,
      achievements: [
        "Coordinate placement activities and opportunities for the M.Sc. Data Science class."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative z-10 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-display flex items-center gap-4">
              <span className="text-[#00ff99] font-mono text-xl">06.</span>
              Experience
              <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
            </h2>
          </div>

          <div className="flex flex-col gap-6">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-white/[0.02] border border-white/10 rounded-xl p-6 md:p-8 hover:border-[#00ff99]/30 hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className="grid grid-cols-1 md:grid-cols-[minmax(220px,0.8fr)_minmax(0,1.6fr)] gap-6 md:gap-12 items-start">
                  
                  {/* Left Column: Metadata */}
                  <div className="flex flex-col h-full relative pt-1 md:pt-0">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center text-zinc-400 group-hover:text-[#00ff99] group-hover:border-[#00ff99]/30 transition-all">
                        <exp.icon size={18} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold font-display text-white group-hover:text-[#00ff99] transition-colors">{exp.role}</h3>
                        <div className="text-zinc-400 text-sm font-sans">{exp.company}</div>
                      </div>
                    </div>
                    
                    <div className="ml-[3.25rem]">
                      <div className="text-zinc-500 font-mono text-sm">{exp.period}</div>
                      <div className="text-zinc-600 text-sm mt-1">{exp.location}</div>
                    </div>
                  </div>
                  
                  {/* Right Column: Content */}
                  <div className="relative pt-1">
                    <ul className="space-y-4">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-zinc-300 font-sans font-light leading-relaxed flex items-start gap-4">
                          <span className="text-[#00ff99] mt-1.5 text-xs opacity-80">▹</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
