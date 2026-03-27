"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";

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
  const particles = useCallback(() => {
    return Array.from({ length: count }, (_, i) => (
      <Particle key={i} index={i} />
    ));
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {particles()}
    </div>
  );
}
