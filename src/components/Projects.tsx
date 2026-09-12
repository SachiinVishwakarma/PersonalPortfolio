import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, ArrowUpRight, Sparkles, X, Download, Layers, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import GlitchText from '../Effects/GlitchText';

interface Project {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  features: string[];
  github?: string;
  demo?: string;
  download?: string;
  featured: boolean;
  color: string;
}

const projects: Project[] = [
  {
    number: '001',
    title: 'FUNFINITY GAMING HUB',
    subtitle: 'Interactive Web Entertainment Platform',
    description:
      'A high-performance modern gaming platform featuring instant browser games, dynamic category browsing, responsive touch controls, and immersive gameplay.',
    longDescription:
      'Funfinity is an interactive gaming portal engineered with React and Vite for blazing-fast load times. It provides curated browser-based games, responsive controls, category filters, and an optimized canvas rendering layer.',
    image: './funfinity.png',
    tags: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'HTML5 Canvas'],
    features: [
      'Multi-game interactive catalog with instant load',
      'Smooth keyboard & touch responsive controls',
      'Custom theme toggle and score tracking',
      'Mobile-optimized lightweight architecture'
    ],
    github: 'https://github.com/SachiinVishwakarma/GameHub.git',
    demo: 'https://fun-finity.vercel.app',
    featured: true,
    color: '#06b6d4',
  },
  {
    number: '002',
    title: 'ACADEMIC CAMPUS ERP',
    subtitle: 'Full-Stack Institutional Management System',
    description:
      'An enterprise academic management ecosystem with role-based JWT authentication, student records, fee automation, and administrative dashboards.',
    longDescription:
      'Designed to streamline university operations, Academic ERP handles complex workflows including admissions, attendance tracking, grade calculations, faculty records, and secure student portals.',
    image:
      'https://cdn.libsys.co.in/fetch/15/1/CONTENT/BACKGROUND/Academic%20Campus%20ERP_1683790130843.jpg',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST API'],
    features: [
      'Role-based Access Control (Admin, Faculty, Student)',
      'Secure token-based JWT authentication',
      'Real-time grade and attendance tracking',
      'Comprehensive database query optimization'
    ],
    github: 'https://github.com/SachiinVishwakarma',
    demo: '#',
    featured: true,
    color: '#3b82f6',
  },
  {
    number: '003',
    title: 'KRIYAHUB TASK OS',
    subtitle: 'Cross-Platform Mobile Task Manager',
    description:
      'A native mobile productivity application crafted for seamless daily workflow management, smart notifications, and intuitive gestures.',
    longDescription:
      'KriyaHub is an Android productivity application built with React Native. It offers offline persistence, categorised task boards, priority matrix, and smooth micro-interactions.',
    image: './kriyahub.png',
    tags: ['React Native', 'JavaScript', 'AsyncStorage', 'Android SDK'],
    features: [
      'Offline-first architecture with local cache',
      'Categorized task lists with priority indicators',
      'Smooth gestures and haptic-ready interactions',
      'Exportable standalone APK build'
    ],
    download: '/kriyahub.apk',
    featured: false,
    color: '#a855f7',
  },
  {
    number: '004',
    title: 'COMMONSENSE AI RESEARCH',
    subtitle: 'Natural Language Reasoning Exploration',
    description:
      'An advanced AI exploration investigating commonsense reasoning benchmarks using transformer architectures, NLP pipelines, and machine learning.',
    longDescription:
      'This research initiative investigates semantic understanding and commonsense inference in deep neural models, evaluating NLP models against structured benchmark datasets.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMheEmdQGdDgE3tIsZHc1dHCq-ayxrKEmzXQ&s',
    tags: ['Python', 'Machine Learning', 'NLP', 'TensorFlow', 'Data Science'],
    features: [
      'Custom NLP tokenization and dataset preprocessing',
      'Evaluation against commonsense QA benchmarks',
      'Model performance analysis and metrics',
      'Research documentation and comparative findings'
    ],
    github: 'https://github.com/SachiinVishwakarma',
    demo: '#',
    featured: false,
    color: '#ec4899',
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const mobileScrollRef = useRef<HTMLDivElement | null>(null);
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const activeProject = projects[activeIndex];

  const scrollToMobileCard = (index: number) => {
    setMobileActiveIndex(index);
    setActiveIndex(index);
    const cardEl = mobileCardRefs.current[index];
    if (cardEl && mobileScrollRef.current) {
      cardEl.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  };

  const handleMobileScroll = () => {
    if (!mobileScrollRef.current) return;
    const container = mobileScrollRef.current;
    const cardWidth = container.offsetWidth * 0.86;
    const newIndex = Math.min(projects.length - 1, Math.max(0, Math.round(container.scrollLeft / cardWidth)));
    if (newIndex !== mobileActiveIndex) {
      setMobileActiveIndex(newIndex);
      setActiveIndex(newIndex);
    }
  };

  return (
    <section
      id="projects"
      className="section-padding bg-[#FAF8F5] relative overflow-hidden border-t border-neutral-200/80"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/3 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-custom relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-14 md:mb-18 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-800 font-mono text-xs uppercase tracking-widest mb-3 sm:mb-4 font-semibold">
              <Sparkles size={12} />
              <span>Selected Works</span>
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-condensed font-black uppercase tracking-tight text-neutral-900 leading-none">
              Featured Work
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-handwriting text-cyan-600 text-xl sm:text-2xl md:text-3xl -rotate-3 select-none font-bold">
              curated projects ~
            </span>
          </div>
        </motion.div>

        {/* MOBILE / TABLET VIEW: Classy Smooth Horizontal Scroll View (< lg) */}
        <div className="lg:hidden space-y-4">
          {/* Top Classy Category Chips Bar */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1 -mx-4 px-4 snap-x">
            {projects.map((project, index) => {
              const isActive = mobileActiveIndex === index;
              return (
                <button
                  key={project.number}
                  onClick={() => scrollToMobileCard(index)}
                  className={`shrink-0 snap-start flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-neutral-900 text-white font-bold shadow-md scale-[1.02]'
                      : 'bg-white text-neutral-600 border border-neutral-200/90 hover:bg-neutral-50'
                  }`}
                >
                  <span className={isActive ? 'text-cyan-400 font-bold' : 'text-neutral-400'}>
                    {project.number}
                  </span>
                  <span className="truncate max-w-[130px]">
                    {project.title.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Horizontal Snap Scroll Track */}
          <div
            ref={mobileScrollRef}
            onScroll={handleMobileScroll}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar -mx-4 px-4 pb-4 pt-1"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {projects.map((project, index) => (
              <div
                key={project.number}
                ref={(el) => (mobileCardRefs.current[index] = el)}
                className="w-[86vw] max-w-[360px] shrink-0 snap-center framer-card rounded-3xl overflow-hidden border border-neutral-200 shadow-xl bg-white flex flex-col justify-between"
              >
                {/* Visual Media Preview Banner */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="relative h-48 sm:h-56 w-full overflow-hidden bg-neutral-100 cursor-pointer group/preview"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover/preview:scale-105 transition-transform duration-700 ease-out"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/25 to-transparent" />

                  {/* Top Bar Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold tracking-wider text-white shadow-sm">
                        {project.number} / 004
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200 text-[10px] font-mono font-bold tracking-wider text-neutral-900 shadow-sm truncate max-w-[130px]">
                        {project.subtitle}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-neutral-900/80 backdrop-blur-md text-white text-[10px] font-mono font-medium shadow-sm shrink-0">
                      <Layers size={11} className="text-cyan-400" />
                      <span>{project.tags[0]}</span>
                    </div>
                  </div>

                  {/* Bottom Title Overlay inside Image */}
                  <div className="absolute bottom-3 left-3 right-3 z-10 text-white">
                    <h3 className="text-xl font-condensed font-black uppercase tracking-tight drop-shadow-md leading-tight">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Project Details & Actions Body */}
                <div className="p-4 sm:p-5 space-y-3.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <p className="text-xs text-neutral-600 font-sans leading-relaxed line-clamp-2">
                      {project.description}
                    </p>

                    {/* Key Capabilities Pills */}
                    <div className="space-y-1.5">
                      {project.features.slice(0, 2).map((feat, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 p-2 rounded-xl bg-neutral-50 border border-neutral-200/80 text-[11px] font-medium text-neutral-700"
                        >
                          <CheckCircle2 size={13} className="text-cyan-600 shrink-0 mt-0.5" />
                          <span className="leading-snug line-clamp-1">{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-1 pt-1 border-t border-neutral-100">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-neutral-100 border border-neutral-200 text-neutral-700 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons Bar */}
                  <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-1">
                      {project.download ? (
                        <a
                          href={project.download}
                          download
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm flex-1"
                        >
                          <Download size={13} />
                          <GlitchText text="APK" />
                        </a>
                      ) : (
                        <>
                          {project.demo && project.demo !== '#' && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-neutral-900 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm flex-1"
                            >
                              <GlitchText text="Demo" />
                              <ExternalLink size={12} />
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-white border border-neutral-200 text-neutral-800 text-[11px] font-mono uppercase tracking-wider shadow-sm"
                            >
                              <Github size={12} />
                              <GlitchText text="Code" />
                            </a>
                          )}
                        </>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-[11px] font-mono text-neutral-700 bg-neutral-100 hover:bg-neutral-200 font-semibold cursor-pointer"
                    >
                      <GlitchText text="Details" />
                      <ArrowUpRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Classy Mobile Scroll Indicator & Progress Bar */}
          <div className="flex items-center justify-between px-2 pt-1">
            {/* Active Counter */}
            <div className="flex items-center gap-1.5 font-mono text-xs text-neutral-800 font-bold">
              <span className="text-cyan-700">0{mobileActiveIndex + 1}</span>
              <span className="text-neutral-300">/</span>
              <span className="text-neutral-400 font-medium">0{projects.length}</span>
            </div>

            {/* Smooth Dynamic Progress Bar */}
            <div className="flex items-center gap-1.5">
              {projects.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollToMobileCard(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    mobileActiveIndex === idx
                      ? 'w-7 bg-neutral-900 shadow-sm'
                      : 'w-2 bg-neutral-200 hover:bg-neutral-300'
                  }`}
                  aria-label={`Go to project ${idx + 1}`}
                />
              ))}
            </div>

            {/* Subtle Swipe Helper */}
            <span className="text-[10px] font-mono text-neutral-400 font-semibold uppercase tracking-widest">
              Swipe →
            </span>
          </div>
        </div>

        {/* DESKTOP VIEW: 2-Column Split Layout (Visible on lg+) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Showcase Preview Card (Span 7 on lg, full width on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 relative lg:sticky lg:top-28 w-full"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.number}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="framer-card rounded-2xl sm:rounded-3xl overflow-hidden border border-neutral-200 shadow-lg bg-white"
              >
                {/* Visual Media Preview Banner */}
                <div
                  onClick={() => setSelectedProject(activeProject)}
                  className="relative h-52 sm:h-64 md:h-80 w-full overflow-hidden bg-neutral-100 cursor-pointer group/preview"
                >
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover group-hover/preview:scale-105 transition-transform duration-700 ease-out"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/25 to-transparent" />

                  {/* Top Bar Badges inside Media */}
                  <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between z-10 gap-2">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[10px] sm:text-xs font-mono font-bold tracking-wider text-white shadow-sm">
                        {activeProject.number} / 004
                      </span>
                      <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200 text-[10px] sm:text-xs font-mono font-bold tracking-wider text-neutral-900 shadow-sm truncate max-w-[120px] sm:max-w-none">
                        {activeProject.subtitle}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-neutral-900/80 backdrop-blur-md text-white text-[10px] sm:text-xs font-mono font-medium shadow-sm shrink-0">
                      <Layers size={11} className="text-cyan-400" />
                      <span>{activeProject.tags[0]}</span>
                    </div>
                  </div>

                  {/* Center Quick View Trigger Overlay on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/preview:opacity-100 transition-opacity bg-black/30 backdrop-blur-[2px]">
                    <span className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-white text-neutral-900 text-xs font-mono font-bold uppercase tracking-wider shadow-xl scale-95 group-hover/preview:scale-100 transition-transform">
                      <GlitchText text="Expand Project Details" />
                      <ArrowUpRight size={14} />
                    </span>
                  </div>

                  {/* Bottom Title Overlay inside Image */}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-5 sm:right-5 z-10 text-white">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-condensed font-black uppercase tracking-tight drop-shadow-md">
                      {activeProject.title}
                    </h3>
                  </div>
                </div>

                {/* Project Details & Actions Body */}
                <div className="p-4 sm:p-6 md:p-7 space-y-4 sm:space-y-5">
                  <p className="text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed">
                    {activeProject.description}
                  </p>

                  {/* Key Capabilities Pills */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {activeProject.features.slice(0, 2).map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 p-2 sm:p-2.5 rounded-xl bg-neutral-50 border border-neutral-200/80 text-xs font-medium text-neutral-700"
                      >
                        <CheckCircle2 size={14} className="text-cyan-600 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1 border-t border-neutral-100">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono bg-neutral-100 border border-neutral-200 text-neutral-700 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons Bar */}
                  <div className="pt-3 border-t border-neutral-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                      {activeProject.download ? (
                        <motion.a
                          href={activeProject.download}
                          download
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer flex-1 sm:flex-initial"
                        >
                          <Download size={14} />
                          <GlitchText text="Download APK" />
                        </motion.a>
                      ) : (
                        <>
                          {activeProject.demo && activeProject.demo !== '#' && (
                            <motion.a
                              href={activeProject.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.04 }}
                              whileTap={{ scale: 0.96 }}
                              className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer flex-1 sm:flex-initial"
                            >
                              <GlitchText text="Live Demo" />
                              <ExternalLink size={13} />
                            </motion.a>
                          )}

                          {activeProject.github && (
                            <motion.a
                              href={activeProject.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.04 }}
                              whileTap={{ scale: 0.96 }}
                              className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white hover:bg-neutral-50 border border-neutral-200 text-neutral-700 hover:text-neutral-900 text-xs font-mono uppercase tracking-wider transition-all shadow-sm cursor-pointer"
                            >
                              <Github size={13} />
                              <GlitchText text="Source" />
                            </motion.a>
                          )}
                        </>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedProject(activeProject)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs font-mono text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-colors font-semibold cursor-pointer"
                    >
                      <GlitchText text="Full Case Study" />
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right Column: Interactive Numbered Project List (Hidden on mobile/tablet, shown on lg) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="hidden lg:flex lg:col-span-5 flex-col divide-y divide-neutral-200 border-t border-b border-neutral-200"
          >
            {projects.map((project, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={project.number}
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`group relative flex flex-col gap-2 py-6 px-4 text-left transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-neutral-100/80 -mx-2 px-6 rounded-2xl shadow-sm'
                      : 'hover:bg-neutral-50/60'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    {/* Number & Subtitle */}
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs tracking-wider transition-colors ${
                          isActive ? 'text-neutral-900 font-black' : 'text-neutral-400 group-hover:text-neutral-600'
                        }`}
                      >
                        {project.number}
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-700 font-bold">
                        {project.subtitle}
                      </span>
                    </div>

                    {/* Arrow Indicator */}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                        isActive
                          ? 'bg-neutral-900 text-white scale-100 opacity-100 shadow-sm'
                          : 'opacity-0 scale-75 group-hover:opacity-60 text-neutral-400'
                      }`}
                    >
                      <ArrowUpRight size={14} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    className={`text-xl sm:text-2xl font-condensed font-extrabold uppercase tracking-tight transition-colors ${
                      isActive ? 'text-neutral-900' : 'text-neutral-600 group-hover:text-neutral-900'
                    }`}
                  >
                    {project.title}
                  </h3>

                  {/* Concise Description preview */}
                  <p className="text-xs text-neutral-500 font-sans line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Active Left Indicator Bar */}
                  {isActive && (
                    <motion.div
                      layoutId="activeProjectBar"
                      className="absolute left-0 top-3 bottom-3 w-1 bg-neutral-900 rounded-full"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </motion.div>

        </div>
      </div>

      {/* Project Deep Dive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-neutral-900/60 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl z-10 text-neutral-900"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900 border border-neutral-200 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-xs font-bold text-cyan-800 bg-cyan-100 border border-cyan-300 px-3 py-1 rounded-full">
                  {selectedProject.number}
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 font-semibold">
                  {selectedProject.subtitle}
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-condensed font-extrabold uppercase text-neutral-900 mt-2">
                {selectedProject.title}
              </h3>

              {/* Image Preview */}
              <div className="w-full h-64 sm:h-72 rounded-2xl overflow-hidden my-6 bg-neutral-100 border border-neutral-200">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Overview & Architecture */}
              <div className="space-y-4 text-neutral-600 text-sm sm:text-base leading-relaxed">
                <h4 className="text-lg font-condensed font-bold uppercase tracking-wide text-neutral-900 flex items-center gap-2">
                  <Layers size={18} className="text-cyan-600" />
                  <span>Architecture &amp; Overview</span>
                </h4>
                <p>{selectedProject.longDescription}</p>
              </div>

              {/* Key Features */}
              <div className="mt-6 space-y-3">
                <h4 className="text-lg font-condensed font-bold uppercase tracking-wide text-neutral-900">
                  Key Technical Capabilities
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {selectedProject.features.map((feat, fi) => (
                    <div
                      key={fi}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-700"
                    >
                      <CheckCircle2 size={16} className="text-cyan-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech stack */}
              <div className="mt-6 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-neutral-100 text-neutral-700 border border-neutral-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {selectedProject.download ? (
                    <a
                      href={selectedProject.download}
                      download
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
                    >
                      <Download size={14} />
                      <GlitchText text="Download APK" />
                    </a>
                  ) : (
                    <>
                      {selectedProject.demo && selectedProject.demo !== '#' && (
                        <a
                          href={selectedProject.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
                        >
                          <GlitchText text="Open Demo" />
                          <ExternalLink size={14} />
                        </a>
                      )}
                      {selectedProject.github && (
                        <a
                          href={selectedProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-200 text-xs font-mono uppercase tracking-wider transition-all shadow-sm cursor-pointer"
                        >
                          <Github size={14} />
                          <GlitchText text="GitHub" />
                        </a>
                      )}
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
