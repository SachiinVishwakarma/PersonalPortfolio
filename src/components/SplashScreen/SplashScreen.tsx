import { FC, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SignatureLogo from "../../Effects/SignatureLogo";

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: FC<SplashScreenProps> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 1200; // Fast 1.2s load

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const currentProgress = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(timer);
        setTimeout(() => setExit(true), 150);
        setTimeout(() => onFinish(), 700);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -40,
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FAF8F5] text-neutral-900 select-none px-6"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 flex flex-col items-center gap-6 text-center max-w-sm w-full"
          >
            {/* Logo Tag */}
            <SignatureLogo />

            {/* Minimal Progress Bar */}
            <div className="w-full relative h-1 bg-neutral-200/80 rounded-full overflow-hidden border border-neutral-300">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>

            {/* Status & Counter */}
            <div className="w-full flex items-center justify-between text-xs font-mono text-neutral-500 font-semibold">
              <span className="tracking-widest uppercase text-[10px]">
                {progress < 100 ? "Loading Portfolio..." : "Ready"}
              </span>
              <span className="font-bold text-cyan-700">{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;