import { useState, useRef, useEffect } from 'react';

const GLITCH_GLYPHS = "§∆$#@!%&?*+~<>/[]{}0101XYZ_#";

interface GlitchTextProps {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
  periodic?: boolean;
  periodicInterval?: number;
  speed?: number;
}

export default function GlitchText({
  text,
  className = "",
  triggerOnHover = true,
  periodic = false,
  periodicInterval = 6000,
  speed = 26,
}: GlitchTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isGlitching, setIsGlitching] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startGlitch = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsGlitching(true);

    let iteration = 0;
    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) {
              return text[index];
            }
            return GLITCH_GLYPHS[Math.floor(Math.random() * GLITCH_GLYPHS.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setDisplayText(text);
        setIsGlitching(false);
      }

      iteration += 1 / 2.2;
    }, speed);
  };

  useEffect(() => {
    setDisplayText(text);
  }, [text]);

  useEffect(() => {
    if (!periodic) return;
    const timer = setInterval(() => {
      startGlitch();
    }, periodicInterval);

    return () => {
      clearInterval(timer);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [periodic, periodicInterval]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <span
      onMouseEnter={triggerOnHover ? startGlitch : undefined}
      className={`relative inline-block ${className}`}
    >
      {/* Primary Display Text */}
      <span className="relative z-10">{displayText}</span>

      {/* Cyan RGB Shift Layer */}
      {isGlitching && (
        <>
          <span
            aria-hidden="true"
            className="absolute inset-0 text-cyan-400 font-inherit select-none pointer-events-none opacity-85 translate-x-[2px] -translate-y-[0.8px] blur-[0.25px]"
          >
            {displayText}
          </span>
          {/* Rose/Pink RGB Shift Layer */}
          <span
            aria-hidden="true"
            className="absolute inset-0 text-rose-500 font-inherit select-none pointer-events-none opacity-85 -translate-x-[2px] translate-y-[0.8px] blur-[0.25px]"
          >
            {displayText}
          </span>
        </>
      )}
    </span>
  );
}
