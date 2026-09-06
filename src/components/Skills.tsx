import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaAws,
  FaFigma,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiFramer,
  SiExpress,
  SiDotnet,
  SiMysql,
  SiMongodb,
  SiPostman,
  SiRedux,
  SiVercel,
  SiMui,
} from "react-icons/si";
import { Sparkles } from "lucide-react";
import { IconType } from "react-icons";

interface Skill {
  name: string;
  category: string;
  color: string;
  icon: IconType;
  level: string;
}

const allSkills: Skill[] = [
  // Frontend
  { name: "React", category: "Frontend", color: "#06B6D4", icon: FaReact, level: "Advanced" },
  { name: "Next.js", category: "Frontend", color: "#111111", icon: SiNextdotjs, level: "Intermediate" },
  { name: "TypeScript", category: "Frontend", color: "#3178C6", icon: SiTypescript, level: "Advanced" },
  { name: "JavaScript", category: "Frontend", color: "#EAB308", icon: SiJavascript, level: "Advanced" },
  { name: "Tailwind CSS", category: "Frontend", color: "#06B6D4", icon: SiTailwindcss, level: "Advanced" },
  { name: "Framer Motion", category: "Frontend", color: "#EC4899", icon: SiFramer, level: "Advanced" },
  { name: "Redux Toolkit", category: "Frontend", color: "#7C3AED", icon: SiRedux, level: "Intermediate" },
  { name: "Material UI", category: "Frontend", color: "#007FFF", icon: SiMui, level: "Advanced" },

  // Backend
  { name: "Node.js", category: "Backend", color: "#16A34A", icon: FaNodeJs, level: "Advanced" },
  { name: "Express.js", category: "Backend", color: "#111111", icon: SiExpress, level: "Advanced" },
  { name: ".NET Core", category: "Backend", color: "#6D28D9", icon: SiDotnet, level: "Intermediate" },
  { name: "MySQL", category: "Backend", color: "#0284C7", icon: SiMysql, level: "Advanced" },
  { name: "MongoDB", category: "Backend", color: "#15803D", icon: SiMongodb, level: "Intermediate" },
  { name: "REST APIs", category: "Backend", color: "#EA580C", icon: SiPostman, level: "Advanced" },

  // Tools
  { name: "Git", category: "Tools", color: "#DC2626", icon: FaGitAlt, level: "Advanced" },
  { name: "GitHub", category: "Tools", color: "#181717", icon: FaGithub, level: "Advanced" },
  { name: "Docker", category: "Tools", color: "#0284C7", icon: FaDocker, level: "Foundational" },
  { name: "AWS", category: "Tools", color: "#D97706", icon: FaAws, level: "Foundational" },
  { name: "Figma", category: "Tools", color: "#EA580C", icon: FaFigma, level: "Intermediate" },
  { name: "Vercel", category: "Tools", color: "#111111", icon: SiVercel, level: "Advanced" },
];

const categories = ["All", "Frontend", "Backend", "Tools"];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills = activeCategory === "All"
    ? allSkills
    : allSkills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section-padding bg-[#FAF8F5] relative overflow-hidden border-t border-neutral-200/80">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container-custom relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-800 font-mono text-xs uppercase tracking-widest mb-4 font-semibold">
            <Sparkles size={12} />
            <span>Technologies & Tools</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-condensed font-extrabold uppercase tracking-tight text-neutral-900">
              Tech Stack & Arsenal
            </h2>
            <span className="hidden sm:inline font-handwriting text-cyan-600 text-2xl -rotate-6 select-none font-bold">
              tools of trade ~
            </span>
          </div>
          <p className="mt-4 max-w-2xl mx-auto text-neutral-600 text-base sm:text-lg font-sans">
            A battle-tested stack for creating high-performance, scale-ready digital products.
          </p>
        </motion.div>

        {/* Category Switcher Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-neutral-100 border border-neutral-200 shadow-sm">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-5 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-full transition-colors ${
                    isActive ? "text-neutral-900" : "text-neutral-500 hover:text-neutral-800"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeSkillCategory"
                      className="absolute inset-0 rounded-full bg-white border border-neutral-200 shadow-sm"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5"
        >
          {filteredSkills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="framer-card rounded-2xl p-5 group flex flex-col items-center text-center justify-between min-h-[140px] relative overflow-hidden border border-neutral-200/90 hover:border-neutral-300 transition-all duration-300 shadow-sm"
              >
                {/* Glow Spot */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at 50% 30%, ${skill.color}, transparent 70%)`,
                  }}
                />

                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110 border border-neutral-200/60"
                  style={{
                    backgroundColor: `${skill.color}12`,
                    color: skill.color,
                  }}
                >
                  <Icon size={26} />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-neutral-900 tracking-wide">
                    {skill.name}
                  </h4>
                  <span className="text-[10px] font-mono text-neutral-400 font-semibold uppercase tracking-wider block mt-0.5">
                    {skill.level}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
