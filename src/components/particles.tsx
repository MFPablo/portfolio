"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/context/theme-context";

function MatrixChar({ index }: { index: number }) {
  const hash = (index * 2654435761) >>> 0;
  const chars = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789";
  const char = chars[hash % chars.length];
  const x = (hash * 7) % 100;
  const duration = ((hash * 13) % 8) + 4;
  const delay = ((hash * 17) % 10);
  const fontSize = (hash % 3) + 10;

  return (
    <motion.div
      className="absolute font-mono"
      style={{
        left: `${x}%`,
        fontSize: `${fontSize}px`,
        color: `rgba(0, 255, 65, ${0.3 + (hash % 5) * 0.1})`,
        textShadow: '0 0 8px rgba(0, 255, 65, 0.5)',
      }}
      initial={{ y: "-10vh", opacity: 0 }}
      animate={{
        y: "110vh",
        opacity: [0, 0.9, 0.9, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {char}
    </motion.div>
  );
}

function BrutalistParticle({ index }: { index: number }) {
  const hash = (index * 2654435761) >>> 0;
  const isLine = (hash % 2) === 0;
  const y = ((hash * 7) % 100);
  const duration = ((hash * 13) % 6) + 3;
  const delay = ((hash * 17) % 8);
  const isCyan = (hash % 3) === 0;

  return (
    <motion.div
      className="absolute"
      style={{
        top: `${y}%`,
        width: isLine ? `${(hash % 30) + 10}px` : '4px',
        height: isLine ? '1px' : '4px',
        backgroundColor: isCyan ? '#00ffff' : 'rgba(255, 255, 255, 0.3)',
      }}
      initial={{ x: "-10vw", opacity: 0 }}
      animate={{
        x: "110vw",
        opacity: [0, 0.6, 0.6, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}

function Particle({ index }: { index: number }) {
  // Deterministic pseudo-random from index
  const hash = (index * 2654435761) >>> 0;
  const size = (hash % 30) / 10 + 1;
  const x = ((hash * 7) % 100);
  const duration = ((hash * 13) % 20) + 15;
  const delay = ((hash * 17) % 10);
  const isCyan = (hash % 10) > 3;

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        left: `${x}%`,
        backgroundColor: isCyan
          ? "rgba(0, 229, 255, 0.4)"
          : "rgba(168, 85, 247, 0.3)",
      }}
      initial={{ y: "100vh", opacity: 0 }}
      animate={{
        y: "-10vh",
        opacity: [0, 0.8, 0.8, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}

export function Particles({ count = 30 }: { count?: number }) {
  const { theme } = useTheme();

  const elements = Array.from({ length: count }, (_, i) =>
    theme === "glitch-terminal" ? (
      <MatrixChar key={i} index={i} />
    ) : theme === "brutalist-tech" ? (
      <BrutalistParticle key={i} index={i} />
    ) : (
      <Particle key={i} index={i} />
    )
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {elements}
      {theme === "glitch-terminal" && <div className="scanlines" />}
    </div>
  );
}
