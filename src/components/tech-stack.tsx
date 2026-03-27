"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { TECH_STACK } from "@/lib/constants";

const categoryColors: Record<string, string> = {
  framework: "#00e5ff",
  database: "#a855f7",
  devops: "#4ade80",
  testing: "#f97316",
  monitoring: "#ec4899",
};

function TechItem({
  name,
  category,
  index,
}: {
  name: string;
  category: string;
  index: number;
}) {
  const color = categoryColors[category] || "#00e5ff";

  const seed = index * 2654435761;
  const col = index % 5;
  const row = Math.floor(index / 5);
  const totalRows = Math.ceil(TECH_STACK.length / 5);
  const offsetX = ((seed % 40) - 20);
  const offsetY = ((seed % 30) - 15);

  return (
    <motion.div
      className="absolute cursor-none select-none"
      style={{
        left: `${col * 18 + 5 + offsetX * 0.2}%`,
        top: `${(row / totalRows) * 80 + 5 + offsetY * 0.2}%`,
      }}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.03 }}
      whileHover={{ scale: 1.3, zIndex: 10 }}
    >
      <motion.div
        className="px-4 py-2 rounded-lg border border-white/10 bg-white/[0.03] backdrop-blur-sm font-mono text-sm whitespace-nowrap transition-all duration-300"
        whileHover={{
          borderColor: color,
          boxShadow: `0 0 15px ${color}40, 0 0 30px ${color}20`,
        }}
        style={{ color }}
      >
        {name}
      </motion.div>
    </motion.div>
  );
}

export function TechStack() {
  const t = useTranslations("techStack");
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) * 0.02);
    mouseY.set((e.clientY - centerY) * 0.02);
  };

  return (
    <section id="tech-stack" className="py-32 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-display text-4xl md:text-5xl font-bold glow-text mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative h-[500px] md:h-[600px]"
        >
          <motion.div
            className="relative w-full h-full"
            style={{ x: springX, y: springY }}
          >
            {TECH_STACK.map((tech, i) => (
              <TechItem
                key={tech.name}
                name={tech.name}
                category={tech.category}
                index={i}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
