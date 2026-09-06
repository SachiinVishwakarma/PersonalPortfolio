import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, ArrowUp, Mail } from "lucide-react";
import { contactInfo } from "./ContactInfo";
import SignatureLogo from "../Effects/SignatureLogo";

const socials = [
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

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#F4F2EC] border-t border-neutral-200/90 relative overflow-hidden py-14 sm:py-16">
      <div className="container-custom px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-neutral-200/80">
          
          {/* Logo & Bio */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-3">
            <SignatureLogo />
            <p className="text-xs sm:text-sm text-neutral-600 max-w-sm font-sans">
              Full Stack Engineer & Creative Developer crafting resilient, high-speed digital products.
            </p>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-cyan-600 hover:border-cyan-400 hover:bg-cyan-50/50 shadow-sm transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  title={social.label}
                >
                  <Icon size={16} />
                </motion.a>
              );
            })}

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center shadow-md hover:bg-neutral-800 transition-all ml-2"
              title="Back to Top"
            >
              <ArrowUp size={16} />
            </motion.button>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <p>
            © {new Date().getFullYear()} Sachin Kumar Vishwakarma • All Rights Reserved.
          </p>
          <p className="flex items-center gap-1.5 font-handwriting text-cyan-700 text-base font-bold">
            Crafted with passion &amp; precision ~
          </p>
        </div>
      </div>
    </footer>
  );
}