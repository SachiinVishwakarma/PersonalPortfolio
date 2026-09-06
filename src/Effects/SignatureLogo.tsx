import { motion } from 'framer-motion';

export default function SignatureLogo() {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="flex flex-col select-none cursor-pointer text-left group py-0.5"
    >
      <div className="flex items-center gap-1.5">
        <span className="font-condensed font-black text-2xl sm:text-[26px] tracking-tight uppercase text-neutral-900 group-hover:text-cyan-600 transition-colors leading-none">
          Sachin
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 group-hover:scale-125 transition-transform shrink-0 self-center" />
      </div>
      <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-[0.28em] uppercase text-neutral-500 group-hover:text-neutral-800 transition-colors leading-none mt-1">
        Vishwakarma
      </span>
    </motion.div>
  );
}