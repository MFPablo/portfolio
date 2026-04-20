"use client";

import { motion } from "framer-motion";

const KATAKANA = ["シティ", "ポップ", "東京", "ネオン", "夜", "夢", "音楽", "光", "風", "波", "星", "虹", "空", "海", "花", "月", "雨", "雲", "炎", "影"];

const COLORS = ["#FF6B9D", "#C77DFF", "#7DF9FF", "#E8C55A"];

function KatakanaChar({ index }: { index: number }) {
  const hash = (index * 2654435761) >>> 0;
  const char = KATAKANA[hash % KATAKANA.length];
  const color = COLORS[hash % COLORS.length];
  const x = ((hash * 7) % 100);
  const duration = ((hash * 13) % 15) + 10;
  const delay = ((hash * 17) % 12);
  const fontSize = (hash % 3) + 12;
  const opacity = 0.08 + (hash % 3) * 0.05;

  return (
    <motion.div
      className="absolute font-mono"
      style={{
        left: `${x}%`,
        fontSize: `${fontSize}px`,
        color,
        opacity,
      }}
      initial={{ y: "110vh" }}
      animate={{ y: "-10vh" }}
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

export function KatakanaParticles() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {Array.from({ length: 20 }, (_, i) => (
        <KatakanaChar key={i} index={i} />
      ))}
    </div>
  );
}
