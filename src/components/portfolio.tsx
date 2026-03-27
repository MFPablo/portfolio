"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { PROJECTS } from "@/lib/constants";
import { useTheme } from "@/context/theme-context";

function TypewriterURL({ url, isHovered }: { url: string; isHovered: boolean }) {
  const displayUrl = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const [charCount, setCharCount] = useState(0);

  if (isHovered && charCount < displayUrl.length) {
    setTimeout(() => setCharCount((c) => c + 1), 25);
  } else if (!isHovered && charCount > 0) {
    setCharCount(0);
  }

  return (
    <span className="font-mono text-xs" style={{ color: 'var(--theme-primary)', opacity: 0.7 }}>
      {isHovered ? (
        <>
          {displayUrl.substring(0, charCount)}
          <span className="animate-pulse">|</span>
        </>
      ) : (
        <span style={{ color: 'var(--theme-text-muted)', opacity: 0.4 }}>~/projects</span>
      )}
    </span>
  );
}

function TerminalCard({
  name,
  url,
  image,
  index,
}: {
  name: string;
  url: string;
  image: string;
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const { theme } = useTheme();

  const themeColors = {
    "cyber-noir": { primary: "#00e5ff", bgDeep: "#0a0a1a" },
    "glitch-terminal": { primary: "#00ff41", bgDeep: "#0a0a0a" },
    "brutalist-tech": { primary: "#ff0000", bgDeep: "#f0f0f0" },
  };
  const { primary, bgDeep } = themeColors[theme];

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block cursor-none"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="rounded-lg overflow-hidden backdrop-blur-sm transition-all duration-500"
        style={{
          backgroundColor: `color-mix(in srgb, ${bgDeep} 80%, transparent)`,
          border: `1px solid color-mix(in srgb, var(--theme-text) 10%, transparent)`,
        }}
        whileHover={{
          y: -8,
          boxShadow: `0 0 20px ${primary}33, 0 0 40px ${primary}1a, 0 20px 40px rgba(0, 0, 0, 0.5)`,
          borderColor: `${primary}66`,
        }}
      >
        {/* Terminal title bar */}
        <div className="flex items-center gap-2 px-4 py-2.5" style={{ backgroundColor: 'color-mix(in srgb, var(--theme-text) 3%, transparent)', borderBottom: '1px solid color-mix(in srgb, var(--theme-text) 5%, transparent)' }}>
          {/* Traffic light dots */}
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57] opacity-80 group-hover:opacity-100 transition-opacity" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e] opacity-80 group-hover:opacity-100 transition-opacity" />
            <div className="w-3 h-3 rounded-full bg-[#28c840] opacity-80 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* URL bar */}
          <div className="flex-1 ml-3 px-3 py-1 rounded" style={{ backgroundColor: 'color-mix(in srgb, var(--theme-text) 3%, transparent)', border: '1px solid color-mix(in srgb, var(--theme-text) 5%, transparent)' }}>
            <TypewriterURL url={url} isHovered={isHovered} />
          </div>
        </div>

        {/* Screenshot area */}
        <div className="relative overflow-hidden">
          <div className="relative aspect-video">
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover object-top transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Overlay that fades on hover */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, ${bgDeep}, color-mix(in srgb, ${bgDeep} 60%, transparent), transparent)`,
              }}
              animate={{ opacity: isHovered ? 0.3 : 0.6 }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* Project name overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3
              className="font-display text-lg font-semibold transition-colors duration-300"
              style={{ color: isHovered ? 'var(--theme-primary)' : 'var(--theme-text)' }}
            >
              {name}
            </h3>
          </div>
        </div>

        {/* Bottom bar — scan line effect */}
        <motion.div
          className="h-[1px]"
          style={{
            background: `linear-gradient(to right, transparent, ${primary}, transparent)`,
          }}
          animate={{
            opacity: isHovered ? [0.3, 1, 0.3] : 0,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </motion.a>
  );
}

export function Portfolio() {
  const t = useTranslations("portfolio");

  return (
    <section id="portfolio" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold glow-text mb-8 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {PROJECTS.map((project, i) => (
            <TerminalCard
              key={project.name}
              name={project.name}
              url={project.url}
              image={project.image}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
