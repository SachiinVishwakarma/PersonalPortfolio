import { motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Calendar, Sparkles, CheckCircle2, Briefcase, Code2, Terminal, ArrowUpRight, Cpu } from 'lucide-react';

interface ExperienceItem {
  number: string;
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  status: string;
  isCurrent: boolean;
  description: string;
  highlights: string[];
  techStack: string[];
  color: string;
  accentBg: string;
  icon: typeof Briefcase;
}

const experiences: ExperienceItem[] = [
  {
    number: '01',
    period: 'June 2025 – Present',
    role: 'React Developer Intern',
    company: 'Eimple Labs',
    location: 'Remote',
    type: 'Internship',
    status: 'Active Role',
    isCurrent: true,
    description:
      'Architecting responsive, high-performance web applications using ReactJS, Material UI, Redux Toolkit, and scalable component systems while collaborating in agile sprint workflows.',
    highlights: [
      'Engineered modular, reusable React UI components following atomic design principles.',
      'Implemented robust Redux Toolkit state slices for asynchronous global data synchronization.',
      'Integrated complex REST API endpoints with typed payload validation and error boundaries.',
      'Audited and optimized Core Web Vitals, UI render cycles, and cross-browser responsiveness.',
    ],
    techStack: ['React', 'Redux Toolkit', 'Material UI', 'JavaScript', 'REST APIs', 'Git'],
    color: '#06b6d4',
    accentBg: 'from-cyan-500/10 via-blue-500/5 to-transparent',
    icon: Code2,
  },
  {
    number: '02',
    period: 'June 2024 – May 2025',
    role: 'Node.js Developer Intern',
    company: 'Eimple Labs',
    location: 'Remote',
    type: 'Internship',
    status: 'Completed',
    isCurrent: false,
    description:
      'Developed secure backend services, micro-endpoints, and relational database architectures using Node.js, Express.js, and MySQL for enterprise client applications.',
    highlights: [
      'Built scalable RESTful micro-endpoints with Express.js and structured MVC patterns.',
      'Implemented tokenized JWT authentication & role-based access control (RBAC) middleware.',
      'Designed and indexed relational MySQL schemas, optimizing complex query execution speeds.',
      'Integrated server APIs with client applications and automated request payload sanitization.',
    ],
    techStack: ['Node.js', 'Express.js', 'MySQL', 'JWT Auth', 'REST APIs', 'Postman'],
    color: '#3b82f6',
    accentBg: 'from-blue-500/10 via-indigo-500/5 to-transparent',
    icon: Terminal,
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-60px' });

  // Dynamic Scroll Progress along the timeline
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 70%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="section-padding bg-[#F8F7F4] relative overflow-hidden border-t border-neutral-200/80"
    >
      {/* Subtle Background Lighting */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-custom relative" ref={containerRef}>
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-800 font-mono text-xs uppercase tracking-widest mb-4 font-semibold">
            <Sparkles size={12} />
            <span>Career Progression</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-condensed font-black uppercase tracking-tight text-neutral-900 leading-none">
              Experience
            </h2>
            <span className="hidden sm:inline font-handwriting text-cyan-600 text-2xl md:text-3xl -rotate-3 select-none font-bold">
              work history ~
            </span>
          </div>
          <p className="mt-4 max-w-2xl mx-auto text-neutral-600 text-base sm:text-lg font-sans">
            A track record of engineering production frontend interfaces, high-throughput backend APIs, and scalable full stack architectures.
          </p>
        </motion.div>

        {/* Timeline Wrapper */}
        <div className="max-w-5xl mx-auto relative">
          
          {/* Static Background Track */}
          <div className="hidden md:block absolute left-8 lg:left-12 top-10 bottom-10 w-0.5 bg-neutral-200/80" />

          {/* Dynamic Animated Scroll Progress Line */}
          <motion.div
            style={{ scaleY, transformOrigin: 'top' }}
            className="hidden md:block absolute left-8 lg:left-12 top-10 bottom-10 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-600 to-indigo-600 z-10 shadow-[0_0_12px_rgba(6,182,212,0.6)]"
          />

          {/* Experience Cards */}
          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              return (
                <motion.div
                  key={exp.period}
                  initial={{ opacity: 0, y: 40, x: 20 }}
                  animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.15 + index * 0.2 }}
                  className="relative md:pl-24 lg:pl-32 group"
                >
                  {/* Timeline Glowing Node on Scroll Line */}
                  <div className="hidden md:flex absolute left-8 lg:left-12 top-10 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-neutral-300 group-hover:border-cyan-500 items-center justify-center z-20 transition-all duration-300 shadow-sm group-hover:scale-110">
                    <div
                      className="w-3 h-3 rounded-full transition-all duration-300"
                      style={{ backgroundColor: exp.color }}
                    />
                    {exp.isCurrent && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-40" />
                    )}
                  </div>

                  {/* Main Experience Card */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="framer-card rounded-3xl overflow-hidden border border-neutral-200/90 shadow-md hover:shadow-xl group-hover:border-neutral-300 transition-all duration-300 bg-white"
                  >
                    {/* Top Ambient Glow Header */}
                    <div className={`p-6 sm:p-8 md:p-9 bg-gradient-to-br ${exp.accentBg} border-b border-neutral-100 flex flex-col md:flex-row md:items-center justify-between gap-4`}>
                      
                      <div className="flex items-start sm:items-center gap-4">
                        {/* Icon Badge */}
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center border border-neutral-200/80 bg-white shadow-sm shrink-0"
                          style={{ color: exp.color }}
                        >
                          <Icon size={22} />
                        </div>

                        <div>
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="font-condensed font-black text-xl sm:text-2xl uppercase tracking-tight text-neutral-900">
                              {exp.company}
                            </span>
                            
                            <span className="text-neutral-300">•</span>
                            
                            <span className="inline-flex items-center gap-1 text-xs font-mono text-neutral-500 font-medium">
                              <MapPin size={12} className="text-cyan-600" />
                              {exp.location}
                            </span>

                            {exp.isCurrent && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-mono font-bold text-emerald-700 uppercase tracking-wider">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Current
                              </span>
                            )}
                          </div>

                          <h3 className="text-2xl sm:text-3xl font-condensed font-black uppercase tracking-tight text-neutral-900 mt-1 group-hover:text-cyan-700 transition-colors">
                            {exp.role}
                          </h3>
                        </div>
                      </div>

                      {/* Right Meta Badges */}
                      <div className="flex items-center gap-2.5 self-start md:self-auto flex-wrap">
                        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200 text-xs font-mono text-neutral-700 font-semibold shadow-sm">
                          <Calendar size={13} className="text-cyan-600" />
                          <span>{exp.period}</span>
                        </div>

                        <span className="px-3 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-[11px] font-mono text-neutral-600 uppercase tracking-wider font-bold">
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    {/* Card Body & Highlights */}
                    <div className="p-6 sm:p-8 md:p-9 space-y-6">
                      <p className="text-sm sm:text-base text-neutral-600 font-sans leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Bullet Highlights */}
                      <div className="pt-2 border-t border-neutral-100">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-bold mb-3.5 flex items-center gap-2">
                          <Cpu size={14} className="text-cyan-600" />
                          <span>Key Impact &amp; Contributions</span>
                        </h4>
                        
                        <div className="grid sm:grid-cols-2 gap-3">
                          {exp.highlights.map((highlight, hi) => (
                            <div
                              key={hi}
                              className="flex items-start gap-2.5 p-3 rounded-xl bg-neutral-50 border border-neutral-200/80 text-xs font-medium text-neutral-700 leading-snug"
                            >
                              <CheckCircle2 size={15} className="text-cyan-600 shrink-0 mt-0.5" />
                              <span>{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech Stack Chips */}
                      <div className="pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 font-semibold uppercase tracking-wider">
                          <span>Tech:</span>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {exp.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-full text-xs font-mono bg-neutral-100 border border-neutral-200 text-neutral-700 font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

