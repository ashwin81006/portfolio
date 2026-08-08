"use client";

import { motion } from "framer-motion";
import { Code2, Server, Layers, Database, LayoutTemplate, Terminal, Cpu } from "lucide-react";
import { FaJava, FaPython, FaJs, FaHtml5, FaCss3Alt, FaGithub, FaLinux } from "react-icons/fa";

export default function TechStack() {
  const categories = [
    {
      title: "LANGUAGES",
      items: [
        { name: "C#", icon: Code2 },
        { name: "Python", icon: FaPython },
        { name: "C++", icon: Code2 },
        { name: "Java", icon: FaJava },
        { name: "JavaScript", icon: FaJs },
        { name: "SQL", icon: Database }
      ]
    },
    {
      title: ".NET",
      items: [
        { name: "ASP.NET Core", icon: Layers },
        { name: ".NET MAUI", icon: LayoutTemplate },
        { name: "Entity Framework Core", icon: Database }
      ]
    },
    {
      title: "DATA & ML",
      items: [
        { name: "Pandas", icon: Database },
        { name: "NumPy", icon: Code2 },
        { name: "scikit-learn", icon: Code2 },
        { name: "Machine Learning", icon: Code2 }
      ]
    },
    {
      title: "WEB",
      items: [
        { name: "HTML", icon: FaHtml5 },
        { name: "CSS", icon: FaCss3Alt }
      ]
    },
    {
      title: "DATABASES",
      items: [
        { name: "PostgreSQL", icon: Database },
        { name: "SQL Server", icon: Database },
        { name: "MySQL", icon: Database }
      ]
    },
    {
      title: "TOOLS",
      items: [
        { name: "Git", icon: FaGithub },
        { name: "GitHub", icon: FaGithub },
        { name: "Swagger", icon: Server },
        { name: "Postman", icon: Server },
        { name: "Visual Studio", icon: Code2 },
        { name: "VS Code", icon: Code2 },
        { name: "Linux", icon: FaLinux }
      ]
    },
    {
      title: "HARDWARE & IOT",
      items: [
        { name: "Arduino", icon: Cpu },
        { name: "Raspberry Pi", icon: Cpu },
        { name: "ESP8266", icon: Cpu },
        { name: "IoT", icon: Layers }
      ]
    }
  ];

  return (
    <section id="stack" className="py-20 relative z-10">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-display flex items-center gap-4">
              <span className="text-[#00ff99] font-mono text-xl">03.</span>
              Skills
              <div className="h-[1px] flex-1 bg-white/10 ml-4 hidden sm:block" />
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {categories.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="flex flex-col bg-white/[0.02] border border-white/10 rounded-xl p-6 md:p-8 hover:border-[#00ff99]/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 rounded-full bg-[#00ff99] opacity-80" />
                  <h3 className="text-sm font-bold tracking-widest text-white font-mono">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 text-zinc-300 font-sans">
                  {category.items.map((item) => (
                    <span 
                      key={item.name} 
                      className="whitespace-nowrap flex items-center gap-2 bg-white/5 border border-white/10 rounded-md px-3 py-1.5 text-sm hover:bg-[#00ff99]/10 hover:text-[#00ff99] hover:border-[#00ff99]/30 transition-all cursor-default"
                    >
                      <item.icon size={14} className="opacity-80" />
                      {item.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
