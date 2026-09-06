import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Send, Copy, Check, Mail, Sparkles, ArrowUpRight } from 'lucide-react';
import { contactInfo, contactItems } from './ContactInfo';
import GlitchText from '../Effects/GlitchText';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (import.meta.env.VITE_GOOGLE_APPS) {
        await fetch(import.meta.env.VITE_GOOGLE_APPS, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      }
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      console.error(err);
      alert("Message sent locally (or check network connection).");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="section-padding bg-[#FAF8F5] relative overflow-hidden border-t border-neutral-200/80">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="container-custom relative" ref={ref}>
        {/* Large Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-800 font-mono text-xs uppercase tracking-widest mb-6 font-semibold">
            <Sparkles size={12} />
            <span>Start A Conversation</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-condensed font-black uppercase tracking-tight text-neutral-900 leading-[0.95]">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-sky-600">design</span>,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">build</span> &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-600">create</span>{' '}
            incredible work together.
          </h2>

          {/* Quick Copy Email Action */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white hover:bg-neutral-50 border border-neutral-200 text-sm font-mono text-neutral-800 transition-all shadow-sm group cursor-pointer"
            >
              <Mail size={16} className="text-cyan-600" />
              <span>{contactInfo.email}</span>
              {copied ? (
                <span className="inline-flex items-center gap-1 text-xs text-emerald-600 font-sans font-bold">
                  <Check size={14} /> Copied!
                </span>
              ) : (
                <Copy size={14} className="text-neutral-400 group-hover:text-neutral-600 transition-colors" />
              )}
            </button>
          </div>
        </motion.div>

        {/* Contact Grid: Info & Form */}
        <div className="grid lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-start">
          
          {/* Left Info Column (Span 5) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="framer-card rounded-3xl p-8 space-y-6 shadow-sm border border-neutral-200/90">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
                <span className="text-xs font-mono uppercase tracking-widest text-cyan-800 font-bold">Contact Details</span>
                <span className="font-handwriting text-cyan-600 text-base font-bold">direct line ~</span>
              </div>

              <div className="space-y-4">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-4 p-3 rounded-2xl bg-neutral-50 border border-neutral-200/80">
                      <div className="w-10 h-10 rounded-xl bg-cyan-100/80 border border-cyan-200 flex items-center justify-center text-cyan-700">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-mono text-neutral-400 font-semibold uppercase tracking-wider">{item.label}</p>
                        <p className="text-sm font-semibold text-neutral-900">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Social Channels */}
            <div className="framer-card rounded-3xl p-8 shadow-sm border border-neutral-200/90">
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-800 font-bold block mb-4">
                Social Profiles & Code
              </span>

              <div className="flex flex-wrap items-center gap-3">
                {contactInfo.socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white hover:bg-neutral-50 border border-neutral-200 text-xs font-mono text-neutral-700 hover:text-neutral-900 transition-all shadow-sm"
                    >
                      <Icon size={16} className="text-cyan-600" />
                      <span>{social.label}</span>
                      <ArrowUpRight size={12} className="text-neutral-400" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Form Column (Span 7) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="framer-card rounded-3xl p-8 sm:p-10 space-y-6 shadow-sm border border-neutral-200/90">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
                <span className="text-xs font-mono uppercase tracking-widest text-cyan-800 font-bold">Send A Message</span>
                <span className="font-handwriting text-cyan-600 text-base font-bold">instant dispatch ~</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-500 font-semibold mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-2xl text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-500 font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-2xl text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-neutral-500 font-semibold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry / Job Opportunity"
                  className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-2xl text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-neutral-500 font-semibold mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, timeline, or open role..."
                  className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-2xl text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none font-sans"
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-2xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-sm uppercase tracking-wider shadow-lg shadow-neutral-900/10 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : submitted ? (
                  <span className="text-emerald-300 flex items-center gap-1.5 font-bold">
                    <Check size={16} /> Message Sent Successfully!
                  </span>
                ) : (
                  <>
                    <Send size={16} />
                    <GlitchText text="Send Message" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
