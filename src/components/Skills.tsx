"use client";

import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Languages",
    items: ["C#", "Python", "Java", "C++", "SQL"],
  },
  {
    category: "Frameworks",
    items: ["ASP.NET Core", ".NET MAUI", "Entity Framework", "FastAPI"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "SQL Server", "MySQL"],
  },
  {
    category: "Developer Tools",
    items: ["Git", "GitHub", "Visual Studio", "VS Code", "Postman", "Swagger", "Docker"],
  },
];

const highlightSkills = ["C#", "ASP.NET Core", ".NET MAUI", "Entity Framework", "PostgreSQL", "SQL Server"];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
            <span className="text-[#00ff99] font-mono text-xl">04.</span>
            Technical Arsenal
            <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
          </h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {skillsData.map((skillGroup) => (
              <motion.div
                key={skillGroup.category}
                variants={itemVariants}
                className="glass p-8 rounded-2xl hover:bg-white/[0.03] transition-colors duration-300 border border-white/5"
              >
                <h3 className="text-xl font-bold mb-6 text-white tracking-wide">
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skillGroup.items.map((item) => {
                    const isHighlighted = highlightSkills.includes(item);
                    return (
                      <span
                        key={item}
                        className={`px-4 py-2 text-sm rounded-lg border transition-all duration-300 cursor-default shadow-sm hover:-translate-y-1 ${
                          isHighlighted
                            ? "bg-[#00ff99]/10 border-[#00ff99]/50 text-[#00ff99] font-medium shadow-[0_0_15px_rgba(0,255,153,0.1)] hover:shadow-[0_0_20px_rgba(0,255,153,0.3)]"
                            : "bg-white/5 border-white/10 text-zinc-300 hover:border-white/30 hover:text-white"
                        }`}
                      >
                        {item}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
