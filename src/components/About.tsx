import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Briefcase, Zap, Terminal, Sparkles, BookOpen, Compass, MapPin, Coffee, Headphones, Target } from 'lucide-react';

const stats = [
  {
    icon: Code2,
    value: '10+',
    label: 'Projects Built',
    desc: 'From games to enterprise ERP',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Briefcase,
    value: '2',
    label: 'Internships',
    desc: 'React & Node.js at Eimple Labs',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Terminal,
    value: 'MERN',
    label: '+ .NET Core',
    desc: 'Full stack mastery',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Zap,
    value: '100%',
    label: 'Commitment',
    desc: 'Continuous learner & builder',
    color: 'from-emerald-500 to-teal-500',
  },
];

const milestones = [
  {
    year: '2023',
    title: 'Started B.Tech Journey',
    desc: 'Began Computer Science Engineering at YBN University and deep-dived into core algorithms and modern web development.',
  },
  {
    year: '2024',
    title: 'Node.js Developer Intern',
    desc: 'Developed RESTful backend APIs, JWT authentication protocols, and MySQL database optimizations at Eimple Labs.',
  },
  {
    year: '2025',
    title: 'React Developer Intern',
    desc: 'Architected responsive frontend applications using ReactJS, Redux state management, and modern component systems.',
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="section-padding bg-[#F8F7F4] relative overflow-hidden border-t border-neutral-200/80">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-custom relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-800 font-mono text-xs uppercase tracking-widest mb-4 font-semibold">
            <Sparkles size={12} />
            <span>About Me</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-condensed font-extrabold uppercase tracking-tight text-neutral-900">
              Behind The Screen
            </h2>
            <span className="hidden sm:inline font-handwriting text-cyan-600 text-2xl -rotate-6 select-none font-bold">
              get to know me ~
            </span>
          </div>
          <p className="mt-4 max-w-2xl mx-auto text-neutral-600 text-base sm:text-lg font-sans">
            A developer passionate about crafting intuitive interfaces, scalable server architectures, and impactful digital experiences.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          
          {/* Main Story Bento Card (Span 2 cols on md/lg) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 lg:col-span-2 rounded-3xl p-8 sm:p-10 framer-card framer-card-hover relative overflow-hidden group flex flex-col justify-between"
          >
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-widest text-cyan-800 bg-cyan-50 border border-cyan-200 px-3 py-1 rounded-full font-bold">
                  My Story
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500 font-medium">
                  <MapPin size={13} className="text-cyan-600" />
                  <span>Jharkhand, India</span>
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-condensed font-bold uppercase tracking-tight text-neutral-900 mt-4">
                Turning complex problems into clean, scalable software.
              </h3>

              <div className="space-y-4 text-neutral-600 text-sm sm:text-base leading-relaxed font-sans">
                <p>
                  I'm <span className="text-neutral-900 font-bold">Sachin Kumar Vishwakarma</span>, a Computer Science Engineering student and full stack software developer with hands-on experience across modern frontend and backend ecosystems.
                </p>
                <p>
                  From designing fluid user experiences with <span className="text-cyan-800 font-mono text-xs font-semibold bg-cyan-50 px-2 py-0.5 rounded-lg border border-cyan-200/70 inline-block">React, Next.js &amp; Framer Motion</span> to building bulletproof REST APIs with <span className="text-indigo-800 font-mono text-xs font-semibold bg-indigo-50 px-2 py-0.5 rounded-lg border border-indigo-200/70 inline-block">Node.js, Express, MySQL &amp; .NET</span>, I bridge the gap between design precision and engineering power.
                </p>
              </div>
            </div>

            {/* Handwritten cursive accent */}
            <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
                <span>Passions:</span>
                <span className="text-neutral-800 font-medium">Clean Code</span>
                <span>•</span>
                <span className="text-neutral-800 font-medium">Fast UI</span>
                <span>•</span>
                <span className="text-neutral-800 font-medium">AI & Web3</span>
              </div>
              <span className="font-handwriting text-cyan-600 text-base font-bold">Always learning ~</span>
            </div>
          </motion.div>

          {/* Bento Card 2: Current Read / Mindset */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl p-6 sm:p-8 framer-card framer-card-hover flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="p-2.5 rounded-xl bg-cyan-50 text-cyan-700 border border-cyan-200/80">
                  <BookOpen size={18} />
                </span>
                <span className="font-handwriting text-neutral-500 text-lg font-bold">recent read ~</span>
              </div>

              <h4 className="text-lg font-condensed font-bold uppercase tracking-wide text-neutral-900">
                Engineering & Architecture
              </h4>
              <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Constantly studying distributed systems, clean code principles, and reactive UI architecture to write sustainable codebases.
              </p>
            </div>

            <div className="mt-6 p-3 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-100/80 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
                <Zap size={16} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider font-medium">Current Focus</span>
                <span className="text-xs font-bold text-cyan-700">Full Stack Scalability</span>
              </div>
            </div>
          </motion.div>

          {/* Bento Card 3: Lifestyle / Hobbies */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="rounded-3xl p-6 sm:p-8 framer-card framer-card-hover flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="p-2.5 rounded-xl bg-purple-50 text-purple-700 border border-purple-200/80">
                  <Compass size={18} />
                </span>
                <span className="font-handwriting text-purple-600 text-lg font-bold">curiosity ~</span>
              </div>

              <h4 className="text-lg font-condensed font-bold uppercase tracking-wide text-neutral-900">
                Beyond The Code
              </h4>
              <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                When I'm not writing code, you'll find me exploring tech articles, playing chess, optimizing UI workflows, and learning new stacks.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-[11px] font-mono text-neutral-700 border border-neutral-200">
                <Target size={12} className="text-neutral-500" />
                <span>Strategy</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-[11px] font-mono text-neutral-700 border border-neutral-200">
                <Coffee size={12} className="text-amber-700" />
                <span>Coffee</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-[11px] font-mono text-neutral-700 border border-neutral-200">
                <Headphones size={12} className="text-indigo-600" />
                <span>Lo-Fi</span>
              </span>
            </div>
          </motion.div>

          {/* Bento Stats Row (Span all cols on grid) */}
          <div className="col-span-1 md:col-span-3 lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                className="framer-card framer-card-hover rounded-2xl p-5 text-center relative overflow-hidden group"
              >
                <div className="w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-200/80 mx-auto flex items-center justify-center text-cyan-700 mb-3 group-hover:scale-110 transition-transform">
                  <stat.icon size={18} />
                </div>
                <div className={`text-3xl sm:text-4xl font-condensed font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-neutral-800 mt-1">
                  {stat.label}
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5">
                  {stat.desc}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Milestones / Education & Career Journey (Full width) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="col-span-1 md:col-span-3 lg:col-span-4 framer-card rounded-3xl p-8 sm:p-10 mt-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-4 border-b border-neutral-100">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-cyan-800 font-bold">Timeline</span>
                <h3 className="text-2xl sm:text-3xl font-condensed font-bold uppercase tracking-tight text-neutral-900 mt-1">
                  Education & Growth Milestones
                </h3>
              </div>
              <span className="font-handwriting text-cyan-600 text-lg mt-2 sm:mt-0 font-bold">
                The Journey so far ~
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-6 relative">
              {milestones.map((item, i) => (
                <div key={item.year} className="relative p-5 rounded-2xl bg-neutral-50 border border-neutral-200 hover:border-cyan-400 hover:bg-white transition-all group shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold text-cyan-800 bg-cyan-100/70 border border-cyan-300 px-2.5 py-0.5 rounded-full">
                      {item.year}
                    </span>
                    <span className="text-[10px] font-mono text-neutral-400 font-semibold">Stage 0{i + 1}</span>
                  </div>
                  <h4 className="text-base font-bold text-neutral-900 group-hover:text-cyan-700 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-neutral-600 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
