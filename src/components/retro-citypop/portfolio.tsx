"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { PROJECTS } from "@/lib/constants";

function MarqueeLights({ color }: { color: string }) {
  return (
    <div className="flex gap-[6px] px-2">
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={i}
          className="w-[4px] h-[4px] rounded-full"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 4px ${color}`,
            opacity: 0.6 + (i % 3) * 0.15,
          }}
        />
      ))}
    </div>
  );
}

export function Portfolio() {
  const t = useTranslations("portfolio");

  return (
    <section id="portfolio" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl rc-chrome-text mb-8 sm:mb-16"
          style={{ fontFamily: "var(--font-righteous), sans-serif" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PROJECTS.map((project, i) => (
            <CinemaCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CinemaCard({ project, index }: { project: typeof PROJECTS[number]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const neonColors = ["#FF6B9D", "#7DF9FF", "#C77DFF", "#E8C55A", "#FF6B9D", "#7DF9FF"];
  const neon = neonColors[index % neonColors.length];

  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block cursor-none group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Building frame */}
      <div
        className="rounded-sm overflow-hidden transition-all duration-300"
        style={{
          backgroundColor: "#1A1028",
          border: `1px solid ${isHovered ? neon : "rgba(45, 27, 61, 0.6)"}`,
          boxShadow: isHovered
            ? `0 0 20px ${neon}40, 0 0 40px ${neon}20`
            : "0 0 10px rgba(0, 0, 0, 0.3)",
        }}
      >
        {/* Marquee header */}
        <div
          className="py-2 px-3 flex items-center justify-between"
          style={{ backgroundColor: "#2D1B3D" }}
        >
          <MarqueeLights color={neon} />
          <h3
            className="text-sm sm:text-base font-bold text-center flex-1 truncate px-2"
            style={{
              fontFamily: "var(--font-righteous), sans-serif",
              color: neon,
              textShadow: `0 0 8px ${neon}80`,
            }}
          >
            {project.name}
          </h3>
          <MarqueeLights color={neon} />
        </div>

        {/* Project screen */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover object-top transition-transform duration-500"
            style={{ transform: isHovered ? "scale(1.05)" : "none" }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* CRT overlay */}
          <div className="absolute inset-0 rc-scanlines opacity-30" />
        </div>
      </div>
    </motion.a>
  );
}
