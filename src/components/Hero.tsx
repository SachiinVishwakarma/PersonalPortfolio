import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, Instagram, Sparkles, Download, ArrowUpRight, Code2, Zap, Compass } from 'lucide-react';
import HeroScene from './HeroScene';
import MouseLight from '../Effects/MouseLight';
import FloatingParticles from '../Effects/FloatingParticles';
import GlitchText from '../Effects/GlitchText';
import { contactInfo } from './ContactInfo';

const NAME_GLYPHS = "§∆$#@!%&?*+~<>";

function GlitchIntroName() {
  const original = "Sachin";
  const [name, setName] = useState(original);
  const [isGlitching, setIsGlitching] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const triggerGlitch = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsGlitching(true);

    let iteration = 0;
    intervalRef.current = setInterval(() => {
      setName(
        original
          .split("")
          .map((char, index) => {
            if (index < iteration) return original[index];
            return NAME_GLYPHS[Math.floor(Math.random() * NAME_GLYPHS.length)];
          })
          .join("")
      );

      if (iteration >= original.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setName(original);
        setIsGlitching(false);
      }

      iteration += 1 / 3;
    }, 30);
  };

  useEffect(() => {
    // Initial entrance glitch
    const initialTimeout = setTimeout(() => triggerGlitch(), 800);

    // Periodic ambient glitch every 6.5s
    const timer = setInterval(() => {
      triggerGlitch();
    }, 6500);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(timer);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <h1
      onMouseEnter={triggerGlitch}
      className="relative inline-block text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-condensed font-black tracking-tight text-neutral-900 uppercase leading-none cursor-pointer select-none tracking-[-0.02em]"
    >
      {/* Primary Name */}
      <span className="relative z-10">{name}</span>

      {/* Cyber RGB Chromatic Aberration Glitch Overlays */}
      {isGlitching && (
        <>
          <span
            aria-hidden="true"
            className="absolute inset-0 text-cyan-500 font-condensed font-black uppercase leading-none select-none pointer-events-none opacity-80 translate-x-[3px] -translate-y-[1px] blur-[0.3px] mix-blend-darken"
          >
            {name}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 text-rose-500 font-condensed font-black uppercase leading-none select-none pointer-events-none opacity-80 -translate-x-[3px] translate-y-[1px] blur-[0.3px] mix-blend-darken"
          >
            {name}
          </span>
        </>
      )}
    </h1>
  );
}

interface RoleItem {
  title: string;
  blockColor: string;
  borderColor: string;
  glowColor: string;
}

const roles: RoleItem[] = [
  {
    title: 'FULL STACK DEVELOPER',
    blockColor: '#86efac', // Pastel Lime/Sage Green (matching user reference screenshot)
    borderColor: '#4ade80',
    glowColor: 'rgba(134, 239, 172, 0.45)',
  },
  {
    title: 'REACT NATIVE BUILDER',
    blockColor: '#7dd3fc', // Soft Sky Blue
    borderColor: '#38bdf8',
    glowColor: 'rgba(125, 211, 252, 0.45)',
  },
  {
    title: 'BACKEND ARCHITECT',
    blockColor: '#fde047', // Warm Sunshine Amber
    borderColor: '#facc15',
    glowColor: 'rgba(253, 224, 71, 0.45)',
  },
  {
    title: 'CREATIVE PROBLEM SOLVER',
    blockColor: '#c4b5fd', // Pastel Violet / Lavender
    borderColor: '#a78bfa',
    glowColor: 'rgba(196, 181, 253, 0.45)',
  },
  {
    title: 'OPEN SOURCE CONTRIBUTOR',
    blockColor: '#fca5a5', // Soft Peach / Coral
    borderColor: '#f87171',
    glowColor: 'rgba(252, 165, 165, 0.45)',
  },
];

function BlockWipeRole() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isWiping, setIsWiping] = useState(false);
  const [activeColor, setActiveColor] = useState(roles[0].blockColor);
  const [activeBorder, setActiveBorder] = useState(roles[0].borderColor);
  const [activeGlow, setActiveGlow] = useState(roles[0].glowColor);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsWiping(true);

      // Midpoint: switch text and block color when rectangle completely covers the text
      const changeTimeout = setTimeout(() => {
        setCurrentRoleIndex((prev) => {
          const nextIndex = (prev + 1) % roles.length;
          setActiveColor(roles[nextIndex].blockColor);
          setActiveBorder(roles[nextIndex].borderColor);
          setActiveGlow(roles[nextIndex].glowColor);
          return nextIndex;
        });
      }, 380);

      // Reset wipe state when rectangle sweeps off to the right
      const resetTimeout = setTimeout(() => {
        setIsWiping(false);
      }, 780);

      return () => {
        clearTimeout(changeTimeout);
        clearTimeout(resetTimeout);
      };
    }, 2900);

    return () => clearInterval(interval);
  }, []);

  const currentRole = roles[currentRoleIndex];

  return (
    <div className="relative inline-flex items-center justify-center overflow-hidden py-1 sm:py-1.5 px-3 sm:px-4 -my-1 rounded-xl sm:rounded-2xl max-w-full text-center">
      {/* Active Role Text (Bold & High Contrast) */}
      <span className="text-neutral-900 font-condensed font-black tracking-tight leading-none inline-block select-none text-center">
        {currentRole.title}
      </span>

      {/* Textured Colorful Rectangle Cover (Inspired by User Reference Image) */}
      <AnimatePresence>
        {isWiping && (
          <motion.div
            key="wipe-curtain"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{
              scaleX: [0, 1, 1, 0],
              originX: [0, 0, 1, 1],
            }}
            transition={{
              duration: 0.78,
              times: [0, 0.46, 0.54, 1],
              ease: [0.77, 0, 0.175, 1],
            }}
            className="absolute inset-0 rounded-2xl z-20 pointer-events-none shadow-lg border"
            style={{
              backgroundColor: activeColor,
              borderColor: activeBorder,
              boxShadow: `0 8px 24px ${activeGlow}`,
            }}
          >
            {/* Sleek Modern Sheen & Subtle Line Overlay */}
            <div
              className="absolute inset-0 opacity-40 pointer-events-none rounded-xl sm:rounded-2xl"
              style={{
                backgroundImage: `repeating-linear-gradient(-45deg, rgba(255,255,255,0.3) 0, rgba(255,255,255,0.3) 2px, transparent 2px, transparent 10px)`,
              }}
            />
            {/* Top Gloss Specular Highlight */}
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-white/70 pointer-events-none rounded-t-xl sm:rounded-t-2xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const socialLinks = [
  {
    icon: Github,
    href: contactInfo.socials.find((s) => s.label === "GitHub")?.href || "https://github.com/SachiinVishwakarma",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: contactInfo.socials.find((s) => s.label === "LinkedIn")?.href || "https://linkedin.com/in/SachiinVishwakarma",
    label: "LinkedIn",
  },
  {
    icon: Instagram,
    href: contactInfo.socials.find((s) => s.label === "Instagram")?.href || "https://instagram.com/imsachiiin",
    label: "Instagram",
  },
  {
    icon: Mail,
    href: `mailto:${contactInfo.email}`,
    label: "Email",
  },
];

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-28 pb-10 sm:pb-16 bg-[#FAF8F5]">
      {/* 3D Interactive Canvas */}
      <HeroScene />

      {/* Lighting & Particle Atmosphere */}
      <MouseLight />
      <FloatingParticles />

      {/* Subtle Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      {/* Ambient Gradient Glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Floating Sticker / Polaroid 1 (Left top) */}
      <motion.div
        drag
        dragConstraints={{ left: -30, right: 30, top: -30, bottom: 30 }}
        whileHover={{ scale: 1.08, rotate: -6 }}
        className="hidden lg:flex absolute left-8 top-36 z-20 flex-col items-center p-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-neutral-200/90 shadow-xl shadow-neutral-900/5 cursor-grab active:cursor-grabbing -rotate-6 transition-shadow hover:shadow-cyan-500/15"
      >
        <div className="w-24 h-24 rounded-xl bg-gradient-to-tr from-amber-50 to-orange-100/70 border border-amber-200/60 flex items-center justify-center overflow-hidden relative group text-amber-700">
          <Code2 size={36} className="group-hover:scale-110 transition-transform" />
          <div className="absolute inset-0 bg-amber-400/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <span className="font-handwriting text-amber-700 text-lg mt-2 font-bold rotate-1">
          clean code architect ~
        </span>
      </motion.div>

      {/* Floating Sticker / Polaroid 2 (Right middle) */}
      <motion.div
        drag
        dragConstraints={{ left: -30, right: 30, top: -30, bottom: 30 }}
        whileHover={{ scale: 1.08, rotate: 6 }}
        className="hidden lg:flex absolute right-12 top-48 z-20 flex-col items-center p-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-neutral-200/90 shadow-xl shadow-neutral-900/5 cursor-grab active:cursor-grabbing rotate-6 transition-shadow hover:shadow-indigo-500/15"
      >
        <div className="w-28 h-24 rounded-xl bg-gradient-to-tr from-cyan-50 to-blue-100/70 border border-cyan-200/60 flex items-center justify-center relative overflow-hidden group text-cyan-700">
          <Zap size={36} className="group-hover:scale-110 transition-transform" />
          <span className="absolute bottom-1 right-2 text-[10px] font-mono text-cyan-800 uppercase font-bold">
            MERN + .NET
          </span>
        </div>
        <span className="font-handwriting text-cyan-700 text-lg mt-2 font-bold -rotate-2">
          fast & scalable ~
        </span>
      </motion.div>

      {/* Floating Sticker 3 (Right bottom) */}
      <motion.div
        drag
        dragConstraints={{ left: -30, right: 30, top: -30, bottom: 30 }}
        whileHover={{ scale: 1.08, rotate: -4 }}
        className="hidden xl:flex absolute right-24 bottom-24 z-20 items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-xl border border-neutral-200/90 shadow-xl shadow-neutral-900/5 cursor-grab active:cursor-grabbing -rotate-3"
      >
        <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700">
          <Compass size={18} />
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">Mindset</span>
          <span className="font-handwriting text-indigo-700 text-base font-bold">Strategic Problem Solver</span>
        </div>
      </motion.div>

      {/* Main Hero Content */}
      <div className="container-custom relative z-10 px-4 sm:px-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-neutral-200 shadow-sm mb-6 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-700 font-semibold">
              Open to Opportunities
            </span>
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-neutral-300" />
            <span className="hidden sm:inline font-handwriting text-cyan-600 text-sm font-bold">
              Ready to ship
            </span>
          </motion.div>

          {/* Large Editorial Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-2 sm:space-y-3 w-full"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-3.5">
              <span className="font-handwriting text-2xl sm:text-3xl md:text-4xl text-cyan-600 -rotate-3 select-none font-bold">
                Hey, I'm
              </span>
              <GlitchIntroName />
            </div>

            <div className="text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-condensed font-black uppercase tracking-tight leading-tight">
              <BlockWipeRole />
            </div>
          </motion.div>

          {/* Editorial Bio Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-3.5 sm:mt-8 max-w-2xl text-xs sm:text-base md:text-lg text-neutral-600 font-sans leading-relaxed text-balance px-2 sm:px-0"
          >
            Full Stack Developer specializing in building high-performance web & mobile applications with <span className="text-neutral-900 font-semibold">React, Node.js, Express, MySQL, and .NET</span>. Focused on clean architecture, intuitive interfaces, and scalable engineering.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mt-4 sm:mt-9"
          >
            <motion.a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToProjects();
              }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-neutral-900/10 transition-all cursor-pointer"
            >
              <GlitchText text="Explore Work" />
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.a>

            <motion.a
              href="/SachinVishw.pdf"
              download
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 px-3.5 sm:px-6 py-2.5 sm:py-3.5 rounded-full bg-white hover:bg-neutral-50 border border-neutral-200 text-neutral-800 font-semibold text-xs sm:text-sm uppercase tracking-wider shadow-sm transition-all cursor-pointer"
            >
              <Download size={15} className="text-cyan-600" />
              <GlitchText text="Download CV" />
            </motion.a>

            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-1.5 px-3 sm:px-5 py-2 sm:py-3.5 rounded-full bg-transparent hover:bg-neutral-100 border border-neutral-200/80 text-neutral-600 hover:text-neutral-900 font-mono text-[11px] sm:text-xs uppercase tracking-widest transition-all cursor-pointer"
            >
              <Sparkles size={13} className="text-indigo-600" />
              <GlitchText text="Get In Touch" />
            </motion.a>
          </motion.div>

          {/* Social Links Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex items-center gap-2.5 sm:gap-3 mt-4 sm:mt-10 pt-3.5 sm:pt-6 border-t border-neutral-200/60"
          >
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 sm:p-3 rounded-full bg-white border border-neutral-200 text-neutral-600 hover:text-cyan-600 hover:border-cyan-400 hover:bg-cyan-50/40 shadow-sm transition-all cursor-pointer"
                title={social.label}
              >
                <social.icon size={16} className="sm:w-[18px] sm:h-[18px]" />
              </motion.a>
            ))}
          </motion.div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-neutral-400 hover:text-cyan-600 transition-colors flex flex-col items-center gap-1.5"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        aria-label="Scroll down"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 font-semibold">Scroll</span>
        <ArrowDown size={16} />
      </motion.button>
    </section>
  );
}
