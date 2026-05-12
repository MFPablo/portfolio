"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { TECH_NODES } from "@/lib/constants";
import { PalmTree } from "./palm-tree";

/*
 * Skyline from the city pop reference image:
 *   - Far skyline: extracted PNG with golden buildings + water + mountain
 *   - Near layer: CSS buildings (dark silhouettes) with tech names as neon signs
 *   - Palm trees scattered between buildings
 */

const TIER_1 = ["Next.js", "TypeScript", "React"];
const TIER_2 = ["Node.js", "PostgreSQL", "Docker", "Python", "Anthropic", "OpenAI"];
const TIER_3 = ["Vercel", "Prisma", "Redis", "LangChain", "Kubernetes", "Playwright"];

function getBuildingHeightPx(name: string): number {
  if (TIER_1.includes(name)) return 140 + (name.charCodeAt(0) % 20);
  if (TIER_2.includes(name)) return 100 + (name.charCodeAt(0) % 20);
  if (TIER_3.includes(name)) return 70 + (name.charCodeAt(0) % 15);
  const hash = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return 45 + (hash % 30);
}

function getBuildingWidthPx(name: string): number {
  if (TIER_1.includes(name)) return 36 + (name.charCodeAt(1) % 10);
  const hash = name.split("").reduce((a, c) => a + c.charCodeAt(0) * 3, 0);
  return 20 + (hash % 16);
}

const NEAR_COLORS = ["#151035", "#1A1040", "#12102E", "#1E1445", "#161038", "#1B1242"];

function NearBuildingWindows({ w, h, seed }: { w: number; h: number; seed: number }) {
  const cols = Math.max(2, Math.floor((w - 4) / 5));
  const rows = Math.max(2, Math.floor((h - 6) / 6));
  const windows: React.ReactNode[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const hash = ((seed + r * 7 + c * 13) * 2654435761) >>> 0;
      const lit = hash % 4 !== 0;
      if (!lit) continue;
      const isBlue = hash % 5 === 0;
      const color = isBlue
        ? `rgba(180, 200, 255, ${0.4 + (hash % 3) * 0.15})`
        : `rgba(255, 255, 255, ${0.3 + (hash % 4) * 0.1})`;
      windows.push(
        <div
          key={`${r}-${c}`}
          className="absolute"
          style={{
            left: `${3 + c * 5}px`,
            top: `${4 + r * 6}px`,
            width: "2px",
            height: "3px",
            backgroundColor: color,
          }}
        />
      );
    }
  }
  return <>{windows}</>;
}

function NearBuilding({ name, index, isHovered, onHover, onLeave }: {
  name: string;
  index: number;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const h = getBuildingHeightPx(name);
  const w = getBuildingWidthPx(name);
  const colorIdx = (name.charCodeAt(0) + index) % NEAR_COLORS.length;

  return (
    <div
      className="relative shrink-0 cursor-none"
      style={{ width: `${w}px`, height: `${h}px` }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Neon tech name */}
      {isHovered && (
        <div
          className="absolute -top-5 left-1/2 -translate-x-1/2 font-mono text-[9px] whitespace-nowrap z-20 px-1"
          style={{
            color: "#7DF9FF",
            textShadow: "0 0 6px rgba(125,249,255,0.8), 0 0 12px rgba(125,249,255,0.4)",
          }}
        >
          {name}
        </div>
      )}

      <motion.div
        className="absolute bottom-0 left-0 right-0 overflow-hidden"
        style={{
          height: `${h}px`,
          backgroundColor: NEAR_COLORS[colorIdx],
          boxShadow: isHovered
            ? "0 0 15px rgba(125,249,255,0.2), 0 -4px 12px rgba(125,249,255,0.1)"
            : "none",
          transition: "box-shadow 0.3s",
        }}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.012, duration: 0.3 }}
      >
        <NearBuildingWindows w={w} h={h} seed={index} />
      </motion.div>
    </div>
  );
}

const PALM_AFTER = new Set([8, 22, 36]);

export function TechStack() {
  const t = useTranslations("techStack");
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <section id="tech-stack" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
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

        <div className="relative">
          {/* Far skyline — extracted from reference image */}
          <div className="relative w-full h-[80px] sm:h-[120px] overflow-hidden mb-0">
            <Image
              src="portfolio/citypop/skyline"
              alt=""
              fill
              className="object-cover object-bottom"
              sizes="100vw"
            />
          </div>

          {/* Near skyline — dark CSS buildings with tech names */}
          <div className="flex items-end gap-[1px] h-[180px] sm:h-[220px] overflow-x-auto scrollbar-hide relative">
            {TECH_NODES.map((node, i) => (
              <span key={node.name} className="contents">
                <NearBuilding
                  name={node.name}
                  index={i}
                  isHovered={hoveredTech === node.name}
                  onHover={() => setHoveredTech(node.name)}
                  onLeave={() => setHoveredTech(null)}
                />
                {PALM_AFTER.has(i) && (
                  <div className="shrink-0 self-end mx-[2px]">
                    <PalmTree height={120} />
                  </div>
                )}
              </span>
            ))}
          </div>

          {/* Ground line */}
          <div
            className="h-[3px] w-full"
            style={{
              background: "linear-gradient(90deg, transparent 0%, rgba(139,58,58,0.5) 10%, rgba(139,58,58,0.6) 50%, rgba(139,58,58,0.5) 90%, transparent 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
