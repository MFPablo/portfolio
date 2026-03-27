"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { PROJECTS } from "@/lib/constants";

function VinylDisc() {
  return (
    <div
      className="absolute top-1/2 -translate-y-1/2 right-0 w-[80%] aspect-square rounded-full"
      style={{
        background: `
          radial-gradient(circle at 50% 50%,
            #1a1a1a 20%,
            transparent 20.5%,
            transparent 23%,
            #222 23.5%,
            #222 24%,
            transparent 24.5%,
            transparent 30%,
            #1a1a1a 30.5%,
            #1a1a1a 31%,
            transparent 31.5%,
            transparent 40%,
            #222 40.5%,
            #222 41%,
            transparent 41.5%,
            transparent 55%,
            #1a1a1a 55.5%,
            #1a1a1a 56%,
            transparent 56.5%
          ),
          linear-gradient(135deg, #111 0%, #333 50%, #111 100%)
        `,
        border: "1px solid rgba(232, 120, 138, 0.15)",
      }}
    >
      {/* Center label */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[25%] aspect-square rounded-full" style={{ background: "linear-gradient(135deg, #E8788A, #F4A261)" }} />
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
            <VinylCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function VinylCard({ project, index }: { project: typeof PROJECTS[number]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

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
      <div className="relative overflow-hidden" style={{ border: "2px solid", borderImage: "linear-gradient(135deg, #E8788A, #B8A9E8) 1" }}>
        {/* Album cover (square crop) */}
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover object-top transition-transform duration-500"
            style={{ transform: isHovered ? "rotate(2deg) scale(1.05)" : "none" }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Vinyl disc sliding out on hover */}
          <div
            className="absolute inset-0 transition-transform duration-500"
            style={{ transform: isHovered ? "translateX(20%)" : "translateX(100%)" }}
          >
            <VinylDisc />
          </div>
        </div>

        {/* Project name */}
        <div className="p-3 sm:p-4" style={{ backgroundColor: "rgba(245, 230, 240, 0.9)" }}>
          <h3
            className="text-lg sm:text-xl text-[#E8788A]"
            style={{ fontFamily: "var(--font-righteous), sans-serif", textShadow: "0 0 10px rgba(232, 120, 138, 0.3)" }}
          >
            {project.name}
          </h3>
        </div>
      </div>
    </motion.a>
  );
}
