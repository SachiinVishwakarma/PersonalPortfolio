import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import SignatureLogo from "../Effects/SignatureLogo";
import GlitchText from "../Effects/GlitchText";

const navLinks = [
  { label: "Intro", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Calculate which section is currently active
      const scrollPosition = window.scrollY + 200;

      // Bottom of page check -> activate contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveSection("contact");
        return;
      }

      const sectionElements = navLinks
        .map((link) => {
          const id = link.href.substring(1);
          const el = document.getElementById(id);
          if (!el) return null;
          return {
            id,
            top: el.offsetTop,
            bottom: el.offsetTop + el.offsetHeight,
          };
        })
        .filter(Boolean) as { id: string; top: number; bottom: number }[];

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const sec = sectionElements[i];
        if (sec && scrollPosition >= sec.top) {
          setActiveSection(sec.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Trigger immediately on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (href: string) => {
    setMobileOpen(false);
    const element = document.querySelector(href);
    if (!element) return;
    const navbarHeight = 80;
    const y = element.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4 pointer-events-none">
        <motion.nav
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto flex items-center justify-between gap-3 px-4 sm:px-6 py-2.5 rounded-full border transition-all duration-300 w-full max-w-5xl ${
            scrolled
              ? "bg-white/90 backdrop-blur-2xl border-neutral-200/90 shadow-[0_16px_40px_rgba(0,0,0,0.08)]"
              : "bg-white/75 backdrop-blur-xl border-neutral-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
          }`}
        >
          {/* Logo / Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleClick("#home");
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <SignatureLogo />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1 bg-neutral-100/90 p-1 rounded-full border border-neutral-200/60">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <button
                  key={link.href}
                  onClick={() => handleClick(link.href)}
                  className={`relative px-3.5 py-1.5 text-xs uppercase tracking-wider font-mono font-medium rounded-full transition-colors ${
                    isActive ? "text-neutral-900 font-bold" : "text-neutral-500 hover:text-neutral-800"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full bg-white border border-neutral-200 shadow-sm"
                      transition={{
                        type: "spring",
                        stiffness: 450,
                        damping: 35,
                      }}
                    />
                  )}
                  <span className="relative z-10">
                    <GlitchText text={link.label} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Hire / CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleClick("#contact")}
              className="group inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <GlitchText text="Let's Talk" />
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            className="md:hidden p-2 text-neutral-700 hover:text-neutral-900 rounded-full bg-neutral-100 border border-neutral-200"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </motion.nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-50 rounded-3xl bg-white/98 backdrop-blur-2xl border border-neutral-200 p-5 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <button
                    key={link.href}
                    onClick={() => handleClick(link.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-left text-sm font-medium transition ${
                      isActive
                        ? "bg-neutral-100 text-cyan-600 font-bold border border-neutral-200"
                        : "text-neutral-600 hover:bg-neutral-50"
                    }`}
                  >
                    <span>
                      <GlitchText text={link.label} />
                    </span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-cyan-500" />}
                  </button>
                );
              })}

              <button
                onClick={() => handleClick("#contact")}
                className="mt-3 w-full py-3 rounded-2xl bg-neutral-900 text-white font-semibold text-sm shadow-md flex items-center justify-center gap-2"
              >
                <GlitchText text="Let's Talk" />
                <ArrowUpRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}