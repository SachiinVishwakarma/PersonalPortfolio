import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import {
  Copy,
  Check,
  Mail,
  Sparkles,
  ArrowUpRight,
  Clock,
  MapPin,
  MessageSquare,
  Phone,
  Briefcase,
  Layers,
  Terminal,
  Coffee,
  ExternalLink
} from 'lucide-react';
import { contactInfo } from './ContactInfo';
import GlitchText from '../Effects/GlitchText';

const intentPills = [
  {
    id: 'hire',
    title: 'Full-Time / Contract Role',
    desc: 'Engineering positions, hybrid or remote',
    icon: Briefcase,
    color: 'from-cyan-500/10 to-blue-500/10 border-cyan-200/80 text-cyan-800 hover:border-cyan-400',
    iconColor: 'text-cyan-600 bg-cyan-100/80',
    subject: 'Job Opportunity - Full Stack / Frontend Developer',
    body: 'Hi Sachin,\n\nWe came across your portfolio and would love to discuss a potential engineering opportunity with our team.\n\nCompany: \nRole / Tech Stack: \nTimeline / Location: \n\nBest regards,'
  },
  {
    id: 'project',
    title: 'Build Web / Mobile App',
    desc: 'Turn design & ideas into high-performance software',
    icon: Layers,
    color: 'from-indigo-500/10 to-purple-500/10 border-indigo-200/80 text-indigo-900 hover:border-indigo-400',
    iconColor: 'text-indigo-600 bg-indigo-100/80',
    subject: 'Project Inquiry - Web / Mobile Application',
    body: 'Hi Sachin,\n\nI have a project in mind and would love to discuss scope, timeline, and collaboration.\n\nProject Overview: \nKey Deliverables: \nEstimated Budget / Timeline: \n\nLooking forward to hearing from you,'
  },
  {
    id: 'backend',
    title: 'Backend & System Architecture',
    desc: 'APIs, database design, cloud scalability',
    icon: Terminal,
    color: 'from-amber-500/10 to-orange-500/10 border-amber-200/80 text-amber-900 hover:border-amber-400',
    iconColor: 'text-amber-600 bg-amber-100/80',
    subject: 'Architecture & API Consulting Inquiry',
    body: 'Hi Sachin,\n\nWe are looking for technical consulting on backend architecture, API design, or system scalability.\n\nChallenges / Scope: \n\nThanks,'
  },
  {
    id: 'coffee',
    title: 'Quick Chat & Tech Exchange',
    desc: 'Say hi, share ideas, or explore creative synergies',
    icon: Coffee,
    color: 'from-rose-500/10 to-pink-500/10 border-rose-200/80 text-rose-900 hover:border-rose-400',
    iconColor: 'text-rose-600 bg-rose-100/80',
    subject: 'Saying Hello / Tech Collaboration',
    body: 'Hi Sachin,\n\nSaw your portfolio and wanted to connect and say hello!\n\nMessage: '
  }
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  // Live IST Time clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      setCurrentTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    }
  };

  const getMailtoHref = (subject: string, body: string) => {
    return `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const whatsappHref = `https://wa.me/917209823085?text=${encodeURIComponent('Hi Sachin, I found your portfolio and would like to connect with you.')}`;

  return (
    <section id="contact" className="section-padding bg-[#FAF8F5] relative overflow-hidden border-t border-neutral-200/80">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-custom relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-14 sm:mb-18"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-800 font-mono text-xs uppercase tracking-widest mb-6 font-semibold shadow-xs">
            <Sparkles size={12} />
            <span>Direct Connect Hub</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-condensed font-black uppercase tracking-tight text-neutral-900 leading-[0.95]">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-sky-600">design</span>,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">build</span> &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-600">create</span>{' '}
            incredible work together.
          </h2>

          <p className="mt-6 text-neutral-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
            No endless forms. Reach me directly across any of the instant channels below, or choose a pre-filled intent to start a conversation in one click.
          </p>
        </motion.div>

        {/* Primary Interactive Email & Availability Radar Banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="max-w-5xl mx-auto mb-10"
        >
          <div className="framer-card rounded-3xl p-6 sm:p-8 md:p-10 border border-neutral-200/90 shadow-sm relative overflow-hidden bg-white/95 backdrop-blur-md hover:shadow-lg transition-all duration-300">
            {/* Top Status Bar inside card */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-neutral-100">
              <div className="flex flex-wrap items-center gap-2.5">
                {/* Live Availability Pill */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/90 text-emerald-800 text-xs font-mono font-semibold shadow-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span>Available for Roles & Projects</span>
                </div>

                {/* Response SLA */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200/60 text-neutral-600 text-xs font-mono font-medium">
                  <span className="text-amber-500">⚡</span>
                  <span>Avg. response &lt; 2h</span>
                </div>
              </div>

              {/* Timezone & Live Clock */}
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 bg-neutral-50 px-3 py-1 rounded-full border border-neutral-200/60">
                <MapPin size={12} className="text-cyan-600" />
                <span>Jharkhand, India (IST)</span>
                <span className="text-neutral-300">•</span>
                <Clock size={12} className="text-cyan-600" />
                <span className="text-neutral-900 font-bold">{currentTime || 'UTC+5:30'}</span>
              </div>
            </div>

            {/* Email Showcase - Single Line Optimized */}
            <div className="py-6 sm:py-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-bold block mb-1.5">
                  Primary Direct Mail
                </span>
                <a
                  href={`mailto:${contactInfo.email}`}
                  title={contactInfo.email}
                  className="text-lg sm:text-2xl md:text-3xl font-mono font-bold text-neutral-900 hover:text-cyan-600 transition-colors whitespace-nowrap tracking-tight inline-block select-all"
                >
                  <GlitchText text={contactInfo.email} />
                </a>
              </div>

              {/* Action Buttons for Email */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <motion.button
                  onClick={() => handleCopy(contactInfo.email, 'email')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-neutral-100 hover:bg-neutral-200/80 border border-neutral-200 text-xs sm:text-sm font-mono font-semibold text-neutral-800 transition-all cursor-pointer shadow-xs"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={15} className="text-emerald-600" />
                      <span className="text-emerald-700 font-sans font-bold">Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} className="text-neutral-500" />
                      <span>Copy Address</span>
                    </>
                  )}
                </motion.button>

                <motion.a
                  href={`mailto:${contactInfo.email}`}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-2xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all shadow-md shadow-neutral-900/15"
                >
                  <Mail size={15} />
                  <span>Open Mail App</span>
                  <ArrowUpRight size={14} />
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section 2: 1-Click Intent Message Pills (Enhanced Attraction) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="max-w-5xl mx-auto mb-12"
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-800 font-bold flex items-center gap-2">
                <MessageSquare size={14} className="text-cyan-600" />
                1-Click Instant Inquiries (Pre-Filled Mail Drafts)
              </span>
            </div>
            <span className="font-handwriting text-cyan-600 text-sm sm:text-base font-bold hidden sm:inline-block">
              tap to draft instantly ~
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {intentPills.map((intent) => {
              const Icon = intent.icon;
              return (
                <motion.a
                  key={intent.id}
                  href={getMailtoHref(intent.subject, intent.body)}
                  whileHover={{ y: -4, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="p-5 sm:p-6 rounded-3xl bg-white border border-neutral-200/90 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/5 transition-all duration-300 group flex items-start gap-4 relative overflow-hidden"
                >
                  {/* Subtle top-right accent glow on hover */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-bl-full pointer-events-none group-hover:scale-150 transition-transform duration-500" />

                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${intent.iconColor} border border-neutral-200/60 shadow-xs group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={22} />
                  </div>

                  <div className="flex-1 min-w-0 pr-6">
                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className="text-sm sm:text-base font-bold text-neutral-900 group-hover:text-cyan-600 transition-colors">
                        {intent.title}
                      </h3>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 font-semibold group-hover:bg-cyan-50 group-hover:text-cyan-700 transition-colors">
                        Draft ↗
                      </span>
                    </div>
                    <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed font-sans">
                      {intent.desc}
                    </p>
                  </div>

                  <div className="absolute top-5 right-5 w-8 h-8 rounded-full bg-neutral-50 group-hover:bg-cyan-50 flex items-center justify-center text-neutral-400 group-hover:text-cyan-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
                    <ArrowUpRight size={15} />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        {/* Section 3: Direct Connect Instant Channels Grid (High Attraction) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="max-w-5xl mx-auto"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-800 font-bold block">
              Direct Instant Channels & Social Profiles
            </span>
            <span className="text-xs font-mono text-neutral-400 font-medium hidden sm:inline-block">
              Fastest response via LinkedIn & WhatsApp
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* LinkedIn */}
            <motion.a
              href="https://linkedin.com/in/SachiinVishwakarma"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="p-6 rounded-3xl bg-white border border-neutral-200/90 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute -right-6 -top-6 w-20 h-20 bg-blue-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-200/80 flex items-center justify-center text-blue-600 font-bold text-sm shadow-xs group-hover:scale-105 transition-transform">
                    in
                  </div>
                  <div className="w-7 h-7 rounded-full bg-neutral-50 group-hover:bg-blue-50 flex items-center justify-center text-neutral-400 group-hover:text-blue-600 transition-colors">
                    <ArrowUpRight size={14} />
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-blue-50/80 text-blue-700 text-[10px] font-mono font-bold mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  Fast Reply
                </div>
                <h4 className="text-sm font-bold text-neutral-900 group-hover:text-blue-600 transition-colors mb-1">
                  LinkedIn DM
                </h4>
                <p className="text-xs text-neutral-500 font-sans leading-relaxed">
                  Direct networking, full-time roles & project discussions
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-mono text-blue-600 font-semibold">
                <span>Send Message</span>
                <ExternalLink size={12} />
              </div>
            </motion.a>

            {/* GitHub */}
            <motion.a
              href="https://github.com/SachiinVishwakarma"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="p-6 rounded-3xl bg-white border border-neutral-200/90 hover:border-neutral-400 hover:shadow-xl hover:shadow-neutral-500/10 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute -right-6 -top-6 w-20 h-20 bg-neutral-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-800 font-bold text-xs shadow-xs group-hover:scale-105 transition-transform">
                    GH
                  </div>
                  <div className="w-7 h-7 rounded-full bg-neutral-50 group-hover:bg-neutral-100 flex items-center justify-center text-neutral-400 group-hover:text-neutral-900 transition-colors">
                    <ArrowUpRight size={14} />
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-700 text-[10px] font-mono font-bold mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Active Code
                </div>
                <h4 className="text-sm font-bold text-neutral-900 group-hover:text-neutral-700 transition-colors mb-1">
                  GitHub Repos
                </h4>
                <p className="text-xs text-neutral-500 font-sans leading-relaxed">
                  Open source builds, code commits & sample repositories
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-mono text-neutral-700 font-semibold">
                <span>Explore Code</span>
                <ExternalLink size={12} />
              </div>
            </motion.a>

            {/* WhatsApp / Direct Chat */}
            <motion.a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="p-6 rounded-3xl bg-white border border-neutral-200/90 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute -right-6 -top-6 w-20 h-20 bg-emerald-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-600 shadow-xs group-hover:scale-105 transition-transform">
                    <MessageSquare size={20} />
                  </div>
                  <div className="w-7 h-7 rounded-full bg-neutral-50 group-hover:bg-emerald-50 flex items-center justify-center text-neutral-400 group-hover:text-emerald-600 transition-colors">
                    <ArrowUpRight size={14} />
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-mono font-bold mb-2">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                  </span>
                  Instant Chat
                </div>
                <h4 className="text-sm font-bold text-neutral-900 group-hover:text-emerald-600 transition-colors mb-1">
                  WhatsApp Direct
                </h4>
                <p className="text-xs text-neutral-500 font-sans leading-relaxed">
                  Fast mobile messaging for urgent timelines or project queries
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-mono text-emerald-600 font-semibold">
                <span>Start WhatsApp</span>
                <ExternalLink size={12} />
              </div>
            </motion.a>

            {/* Phone / Call Direct */}
            <div className="p-6 rounded-3xl bg-white border border-neutral-200/90 hover:border-purple-400 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -right-6 -top-6 w-20 h-20 bg-purple-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-purple-50 border border-purple-200/80 flex items-center justify-center text-purple-600 shadow-xs group-hover:scale-105 transition-transform">
                    <Phone size={20} />
                  </div>
                  <button
                    onClick={() => handleCopy(contactInfo.phone, 'phone')}
                    title="Copy phone number"
                    className="w-7 h-7 rounded-full bg-neutral-50 hover:bg-purple-50 flex items-center justify-center text-neutral-400 hover:text-purple-600 transition-colors cursor-pointer"
                  >
                    {copiedPhone ? <Check size={14} className="text-emerald-600" /> : <Copy size={13} />}
                  </button>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-purple-50 text-purple-800 text-[10px] font-mono font-bold mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                  Voice Line
                </div>
                <h4 className="text-sm font-bold text-neutral-900 mb-0.5">Direct Line</h4>
                <p className="text-xs font-mono text-neutral-700 font-bold mb-1">{contactInfo.phone}</p>
                <p className="text-xs text-neutral-500 font-sans leading-relaxed">
                  Available for scheduled syncs & voice calls
                </p>
              </div>
              <a
                href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                className="mt-5 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-mono text-purple-600 font-semibold hover:underline"
              >
                <span>Call Directly</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
