import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Sparkles, Layers, Code2, Smartphone, Server, Cpu, Cloud, LucideIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import GlitchText from '../Effects/GlitchText';

interface ServiceItem {
  number: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  accentColor: string;
  bgGradient: string;
  illustrationLogo: string;
  illustrationSubtitle: string;
  icon: LucideIcon;
}

const servicesList: ServiceItem[] = [
  {
    number: '001',
    tag: 'FULL STACK WEB APPS',
    title: 'Full Stack Web Development',
    subtitle: 'Modern, Scalable & High-Speed Web Solutions',
    description:
      'End-to-end web engineering from responsive, pixel-perfect React & Next.js user interfaces to secure, robust Node.js and .NET backend APIs with instant global deployment.',
    deliverables: [
      'Custom React / Next.js web applications',
      'Scalable REST & GraphQL API integrations',
      'Database architecture & state management',
      'Production Vercel / Cloud CI/CD deployment',
    ],
    techStack: ['React', 'Next.js', 'Node.js', 'Tailwind CSS', 'TypeScript'],
    accentColor: '#3b82f6',
    bgGradient: 'from-[#1e3a8a] via-[#1d4ed8] to-[#2563eb]',
    illustrationLogo: 'WEB.DEV',
    illustrationSubtitle: 'Full Stack Architecture',
    icon: Code2,
  },
  {
    number: '002',
    tag: 'MOBILE APP DEVELOPMENT',
    title: 'Cross-Platform Mobile Apps',
    subtitle: 'Native Performance on iOS & Android',
    description:
      'Native-grade mobile experiences crafted with React Native. Engineered for offline persistence, lightning gestures, push notifications, and production app store releases.',
    deliverables: [
      'React Native for iOS & Android',
      'Offline-first caching & SQLite sync',
      'Smooth 60fps gestures & micro-interactions',
      'Standalone APK generation & Play Store setup',
    ],
    techStack: ['React Native', 'Expo', 'Android SDK', 'AsyncStorage', 'Redux'],
    accentColor: '#7c3aed',
    bgGradient: 'from-[#4c1d95] via-[#6d28d9] to-[#7c3aed]',
    illustrationLogo: 'MOBILE.OS',
    illustrationSubtitle: 'Cross-Platform Engine',
    icon: Smartphone,
  },
  {
    number: '003',
    tag: 'BACKEND & DATABASE SYSTEMS',
    title: 'Backend & Database Architecture',
    subtitle: 'High-Throughput APIs & Optimized Relational Schemas',
    description:
      'Robust server architectures engineered with Node.js, Express.js, and .NET Core. Featuring tokenized JWT authentication, indexed MySQL databases, and reliable middleware.',
    deliverables: [
      'Microservices & RESTful API endpoints',
      'MySQL, PostgreSQL & MongoDB database schemas',
      'JWT Authentication & RBAC access control',
      'Server performance tuning & query optimization',
    ],
    techStack: ['Node.js', 'Express.js', '.NET Core', 'MySQL', 'MongoDB'],
    accentColor: '#059669',
    bgGradient: 'from-[#064e3b] via-[#047857] to-[#059669]',
    illustrationLogo: 'CORE.API',
    illustrationSubtitle: 'Microservices & Data',
    icon: Server,
  },
  {
    number: '004',
    tag: 'INTERACTIVE UI & 3D EXPERIENCES',
    title: 'Interactive UI & 3D Design',
    subtitle: 'Immersive WebGL & Motion Experiences',
    description:
      'Bespoke digital interactions bringing web products to life using Three.js / React Three Fiber 3D canvases, physics-based Framer Motion transitions, and fluid animations.',
    deliverables: [
      'Interactive Three.js 3D web scenes',
      'Physics-based Framer Motion choreographies',
      'Custom micro-interactions & design systems',
      'Core Web Vitals & 60fps rendering optimization',
    ],
    techStack: ['Three.js', 'React Three Fiber', 'Framer Motion', 'WebGL', 'Tailwind'],
    accentColor: '#db2777',
    bgGradient: 'from-[#831843] via-[#be185d] to-[#db2777]',
    illustrationLogo: '3D.STUDIO',
    illustrationSubtitle: 'Motion & WebGL',
    icon: Cpu,
  },
  {
    number: '005',
    tag: 'API INTEGRATION & DEVOPS',
    title: 'Cloud Deployment & DevOps',
    subtitle: 'Continuous Integration & Scalable Infrastructure',
    description:
      'Seamless integration of third-party payment gateways, AI endpoints, Docker containerization, automated build pipelines, and reliable cloud deployments.',
    deliverables: [
      'Third-party SDK & Payment Gateway Integration',
      'Docker container setups & environment parity',
      'Automated testing & GitHub Actions pipelines',
      'Vercel, AWS & Cloud monitoring setup',
    ],
    techStack: ['Docker', 'AWS', 'Vercel', 'Git', 'Postman', 'CI/CD'],
    accentColor: '#0891b2',
    bgGradient: 'from-[#164e63] via-[#0e7490] to-[#0891b2]',
    illustrationLogo: 'CLOUD.OPS',
    illustrationSubtitle: 'DevOps & Pipeline',
    icon: Cloud,
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const mobileScrollRef = useRef<HTMLDivElement | null>(null);
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const activeService = servicesList[activeIndex];

  const handleScrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToMobileService = (index: number) => {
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
    const newIndex = Math.min(servicesList.length - 1, Math.max(0, Math.round(container.scrollLeft / cardWidth)));
    if (newIndex !== mobileActiveIndex) {
      setMobileActiveIndex(newIndex);
      setActiveIndex(newIndex);
    }
  };

  return (
    <section
      id="services"
      className="section-padding bg-[#FAF8F5] relative overflow-hidden border-t border-neutral-200/80"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-custom relative" ref={ref}>
        
        {/* Giant Editorial Title Header (Matching User Reference Image) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-14 md:mb-18"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-800 font-mono text-xs uppercase tracking-widest mb-3 sm:mb-4 font-semibold">
                <Sparkles size={12} />
                <span>Capabilities &amp; Offerings</span>
              </div>
              
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-condensed font-black tracking-tight uppercase text-neutral-900 leading-none">
                Services
              </h2>
            </div>

            <div className="pb-1 sm:pb-2">
              <span className="font-handwriting text-cyan-600 text-xl sm:text-2xl -rotate-3 select-none font-bold block">
                how I can help ~
              </span>
            </div>
          </div>
        </motion.div>

        {/* MOBILE / TABLET VIEW: Classy Smooth Horizontal Scroll View (< lg) */}
        <div className="lg:hidden space-y-4">
          {/* Top Classy Category Tabs Bar */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1 -mx-4 px-4 snap-x">
            {servicesList.map((service, index) => {
              const isActive = mobileActiveIndex === index;
              const Icon = service.icon;
              return (
                <button
                  key={service.number}
                  onClick={() => scrollToMobileService(index)}
                  className={`shrink-0 snap-start flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-neutral-900 text-white font-bold shadow-md scale-[1.02]'
                      : 'bg-white text-neutral-600 border border-neutral-200/90 hover:bg-neutral-50'
                  }`}
                >
                  <Icon size={12} className={isActive ? 'text-cyan-400' : 'text-neutral-400'} />
                  <span className={isActive ? 'text-cyan-400 font-bold' : 'text-neutral-400'}>
                    {service.number}
                  </span>
                  <span className="truncate max-w-[130px]">
                    {service.tag}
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
            {servicesList.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.number}
                  ref={(el) => (mobileCardRefs.current[index] = el)}
                  className="w-[86vw] max-w-[360px] shrink-0 snap-center framer-card rounded-3xl overflow-hidden border border-neutral-200 shadow-xl bg-white flex flex-col justify-between"
                >
                  {/* Visual Graphic Banner */}
                  <div
                    className={`relative h-36 w-full bg-gradient-to-br ${service.bgGradient} p-4 flex flex-col justify-between overflow-hidden text-white`}
                  >
                    <div
                      className="absolute inset-0 opacity-10 pointer-events-none"
                      style={{
                        backgroundImage: `radial-gradient(#ffffff 2px, transparent 2px)`,
                        backgroundSize: '20px 20px',
                      }}
                    />
                    <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/15 rounded-full blur-2xl pointer-events-none" />

                    {/* Top Bar inside Graphic Banner */}
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="p-1 rounded-lg bg-white/20 backdrop-blur-md border border-white/20 text-white">
                          <Icon size={12} />
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold tracking-wider uppercase">
                          {service.number} / 005
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-white/80 tracking-widest uppercase font-medium truncate max-w-[130px]">
                        {service.illustrationSubtitle}
                      </span>
                    </div>

                    {/* Center Massive Branding Graphic Display */}
                    <div className="relative z-10 my-auto text-center py-1">
                      <h3 className="text-2xl font-condensed font-black tracking-tight text-white uppercase drop-shadow-md leading-none">
                        {service.illustrationLogo}
                      </h3>
                      <p className="font-mono text-[10px] text-white/80 uppercase tracking-widest font-semibold mt-0.5">
                        Speed &amp; Scale
                      </p>
                    </div>

                    {/* Tech Pills */}
                    <div className="relative z-10 flex flex-wrap gap-1 pt-1">
                      {service.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-full bg-black/35 backdrop-blur-md border border-white/15 text-[9px] font-mono font-semibold text-white/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Service Details & Deliverables Body */}
                  <div className="p-4 space-y-3.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-2.5">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-700 font-bold block mb-0.5">
                          {service.subtitle}
                        </span>
                        <h3 className="text-lg font-condensed font-extrabold uppercase text-neutral-900 leading-snug">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-xs text-neutral-600 font-sans leading-relaxed line-clamp-2">
                          {service.description}
                        </p>
                      </div>

                      {/* Deliverables Checklist */}
                      <div className="space-y-1.5 pt-2 border-t border-neutral-100">
                        {service.deliverables.slice(0, 3).map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 p-1.5 rounded-xl bg-neutral-50 border border-neutral-200/80 text-[11px] font-medium text-neutral-700"
                          >
                            <CheckCircle2 size={13} className="text-cyan-600 shrink-0 mt-0.5" />
                            <span className="leading-snug line-clamp-1">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action CTA Button */}
                    <div className="pt-3 border-t border-neutral-100">
                      <button
                        onClick={handleScrollToContact}
                        className="group w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer"
                      >
                        <GlitchText text="Get Started" />
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Classy Mobile Scroll Indicator & Progress Bar */}
          <div className="flex items-center justify-between px-2 pt-1">
            {/* Active Counter */}
            <div className="flex items-center gap-1.5 font-mono text-xs text-neutral-800 font-bold">
              <span className="text-cyan-700">0{mobileActiveIndex + 1}</span>
              <span className="text-neutral-300">/</span>
              <span className="text-neutral-400 font-medium">0{servicesList.length}</span>
            </div>

            {/* Smooth Dynamic Progress Bar */}
            <div className="flex items-center gap-1.5">
              {servicesList.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollToMobileService(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    mobileActiveIndex === idx
                      ? 'w-7 bg-neutral-900 shadow-sm'
                      : 'w-2 bg-neutral-200 hover:bg-neutral-300'
                  }`}
                  aria-label={`Go to service ${idx + 1}`}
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
          
          {/* Visual Showcase Card (Span 7 on lg, full width on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 relative lg:sticky lg:top-28 w-full order-1 lg:order-2"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.number}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="framer-card rounded-2xl sm:rounded-3xl overflow-hidden border border-neutral-200 shadow-lg bg-white"
              >
                {/* Visual Graphic Banner (Compact & High Contrast) */}
                <div
                  className={`relative h-36 sm:h-44 md:h-48 w-full bg-gradient-to-br ${activeService.bgGradient} p-4 sm:p-5 md:p-6 flex flex-col justify-between overflow-hidden text-white`}
                >
                  {/* Decorative Background Pattern */}
                  <div
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{
                      backgroundImage: `radial-gradient(#ffffff 2px, transparent 2px)`,
                      backgroundSize: '20px 20px',
                    }}
                  />

                  {/* Subtle Ambient Overlay Orbs */}
                  <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/15 rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-black/25 rounded-full blur-2xl pointer-events-none" />

                  {/* Top Bar inside Graphic Banner */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="p-1 sm:p-1.5 rounded-lg bg-white/20 backdrop-blur-md border border-white/20 text-white">
                        <activeService.icon size={13} />
                      </span>
                      <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase">
                        {activeService.number} / 005
                      </span>
                    </div>
                    <span className="font-mono text-[10px] sm:text-[11px] text-white/80 tracking-widest uppercase font-medium truncate max-w-[150px] sm:max-w-none">
                      {activeService.illustrationSubtitle}
                    </span>
                  </div>

                  {/* Center Massive Branding Graphic Display */}
                  <div className="relative z-10 my-auto text-center py-1 sm:py-2">
                    <motion.div
                      initial={{ scale: 0.92, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.25 }}
                      className="inline-block"
                    >
                      <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-condensed font-black tracking-tight text-white uppercase drop-shadow-md leading-none">
                        {activeService.illustrationLogo}
                      </h3>
                      <p className="font-mono text-[10px] sm:text-[11px] text-white/80 uppercase tracking-widest font-semibold mt-1">
                        Engineered for Speed &amp; Scale
                      </p>
                    </motion.div>
                  </div>

                  {/* Bottom Tech Pills inside banner */}
                  <div className="relative z-10 flex flex-wrap gap-1 pt-1">
                    {activeService.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-full bg-black/35 backdrop-blur-md border border-white/15 text-[9px] sm:text-[10px] font-mono font-semibold text-white/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Service Details & Deliverables Body */}
                <div className="p-4 sm:p-6 space-y-4">
                  <div>
                    <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-cyan-700 font-bold block mb-1">
                      {activeService.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-condensed font-extrabold uppercase text-neutral-900 leading-snug">
                      {activeService.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed">
                      {activeService.description}
                    </p>
                  </div>

                  {/* Deliverables Checklist */}
                  <div className="pt-3 border-t border-neutral-100">
                    <h4 className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-bold mb-2.5 flex items-center gap-2">
                      <Layers size={13} className="text-cyan-600" />
                      <span>Included Deliverables</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeService.deliverables.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 p-2 sm:p-2.5 rounded-xl bg-neutral-50 border border-neutral-200/80 text-xs font-medium text-neutral-700"
                        >
                          <CheckCircle2 size={14} className="text-cyan-600 shrink-0 mt-0.5" />
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA Button */}
                  <div className="pt-3 border-t border-neutral-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <span className="text-xs font-mono text-neutral-500 font-medium">
                      Ready to start building?
                    </span>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleScrollToContact}
                      className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider shadow-sm hover:shadow-md transition-all cursor-pointer w-full sm:w-auto"
                    >
                      <GlitchText text="Get Started with This Service" />
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </motion.button>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Left Column: Interactive Numbered List (Hidden on mobile/tablet, shown on lg) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="hidden lg:flex lg:col-span-5 flex-col divide-y divide-neutral-200 border-t border-b border-neutral-200 order-2 lg:order-1"
          >
            {servicesList.map((service, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={service.number}
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`group relative flex items-center justify-between py-5 sm:py-6 px-3 text-left transition-all duration-300 cursor-pointer ${
                    isActive ? 'bg-neutral-100/70 -mx-2 px-5 rounded-xl' : 'hover:bg-neutral-50/50'
                  }`}
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    {/* Monospace 001/002/003 Number */}
                    <span
                      className={`font-mono text-xs sm:text-sm tracking-wider transition-colors ${
                        isActive ? 'text-neutral-900 font-black' : 'text-neutral-400 group-hover:text-neutral-600'
                      }`}
                    >
                      {service.number}
                    </span>

                    {/* Uppercase Service Tag */}
                    <span
                      className={`font-mono text-xs sm:text-sm tracking-wider uppercase transition-all ${
                        isActive
                          ? 'text-neutral-900 font-bold tracking-widest'
                          : 'text-neutral-400 group-hover:text-neutral-700'
                      }`}
                    >
                      {service.tag}
                    </span>
                  </div>

                  {/* Active Indicator Arrow */}
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                      isActive
                        ? 'bg-neutral-900 text-white scale-100 opacity-100 shadow-sm'
                        : 'opacity-0 scale-75 group-hover:opacity-60 text-neutral-400'
                    }`}
                  >
                    <ArrowUpRight size={14} />
                  </div>

                  {/* Subtle active left accent bar */}
                  {isActive && (
                    <motion.div
                      layoutId="activeServiceBar"
                      className="absolute left-0 top-2 bottom-2 w-1 bg-neutral-900 rounded-full"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
