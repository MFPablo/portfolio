"use client";

import { motion } from "framer-motion";

const CHARS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789";

function RainDrop({ column, index }: { column: number; index: number }) {
  const hash = ((column * 31 + index) * 2654435761) >>> 0;
  const char = CHARS[hash % CHARS.length];
  const duration = ((hash * 13) % 8) + 4;
  const delay = ((hash * 17) % 10);
  const fontSize = (hash % 3) + 10;
  const opacity = 0.3 + (hash % 5) * 0.1;

  return (
    <motion.div
      className="absolute font-mono"
      style={{
        left: `${column * 2.5}%`,
        fontSize: `${fontSize}px`,
        color: `rgba(0, 255, 65, ${opacity})`,
        textShadow: "0 0 8px rgba(0, 255, 65, 0.5)",
      }}
      initial={{ y: "-5vh", opacity: 0 }}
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

export function MatrixRain() {
  const columns = 40;
  const dropsPerColumn = 1;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {Array.from({ length: columns * dropsPerColumn }, (_, i) => (
        <RainDrop
          key={i}
          column={i % columns}
          index={Math.floor(i / columns)}
        />
      ))}
    </div>
  );
}
