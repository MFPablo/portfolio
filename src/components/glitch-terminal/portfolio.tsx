"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { PROJECTS } from "@/lib/constants";

const OFFSETS = [
  { x: 0, y: 0, rotate: -0.5 },
  { x: 8, y: -4, rotate: 0.3 },
  { x: -4, y: 8, rotate: -0.2 },
  { x: 12, y: 4, rotate: 0.4 },
  { x: -8, y: -8, rotate: -0.3 },
  { x: 4, y: 12, rotate: 0.2 },
];

export function Portfolio() {
  const t = useTranslations("portfolio");

  return (
    <section id="portfolio" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold text-[#00ff41] gt-glitch-text mb-8 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PROJECTS.map((project, i) => {
            const offset = OFFSETS[i % OFFSETS.length];

            return (
              <motion.a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block cursor-none gt-flicker"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  transform: `translate(${offset.x}px, ${offset.y}px) rotate(${offset.rotate}deg)`,
                }}
              >
                <div className="border border-[#00ff41]/30 bg-black overflow-hidden">
                  {/* Title bar */}
                  <div className="flex items-center gap-2 px-3 py-1.5 border-b border-[#00ff41]/20 font-mono text-xs">
                    <span className="text-[#ff00ff]">[x]</span>
                    <span className="text-[#00ff41]/40">[_]</span>
                    <span className="text-[#00ff41]/40">[□]</span>
                    <span className="text-[#00ff41] ml-2 flex-1 truncate">{project.name}</span>
                  </div>

                  {/* Screenshot with CRT filter */}
                  <div className="relative aspect-video">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover object-top gt-crt-filter"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {/* Scanlines on top of image */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.15) 2px, rgba(0, 0, 0, 0.15) 4px)",
                      }}
                    />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
