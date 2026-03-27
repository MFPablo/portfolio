"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { TECH_NODES } from "@/lib/constants";

const BUILDING_COLORS = [
  "#8B7D72", "#7D7168", "#9B8E82", "#857868", "#8E8278", "#948779",
];

function getBuildingHeight(name: string): number {
  const hash = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return 40 + (hash % 50);
}

function getBuildingWidth(name: string): number {
  const hash = name.split("").reduce((a, c) => a + c.charCodeAt(0) * 3, 0);
  return 16 + (hash % 12);
}

function BuildingWindows({ width, height, seed }: { width: number; height: number; seed: number }) {
  const windows: { x: number; y: number; lit: boolean }[] = [];
  const cols = Math.max(1, Math.floor((width - 4) / 6));
  const rows = Math.max(1, Math.floor((height - 8) / 8));

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const hash = ((seed + r * 7 + c * 13) * 2654435761) >>> 0;
      windows.push({
        x: 3 + c * 6,
        y: 4 + r * 8,
        lit: hash % 3 !== 0,
      });
    }
  }

  return (
    <>
      {windows.map((w, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: `${w.x}px`,
            top: `${w.y}px`,
            width: "3px",
            height: "4px",
            backgroundColor: w.lit
              ? `rgba(232, 184, 122, ${0.4 + ((((seed + i) * 2654435761) >>> 0) % 4) * 0.15})`
              : "transparent",
            boxShadow: w.lit ? "0 0 2px rgba(232, 184, 122, 0.3)" : "none",
          }}
        />
      ))}
    </>
  );
}

function Building({ name, index, isHovered, onHover, onLeave }: {
  name: string;
  index: number;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const height = getBuildingHeight(name);
  const width = getBuildingWidth(name);
  const colorIndex = (name.charCodeAt(0) + index) % BUILDING_COLORS.length;

  return (
    <div
      className="relative cursor-none shrink-0"
      style={{ width: `${width}px` }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {isHovered && (
        <div
          className="absolute -top-7 left-1/2 -translate-x-1/2 font-mono text-[10px] whitespace-nowrap z-10 px-1.5 py-0.5 rounded"
          style={{
            color: "#D4836B",
            textShadow: "0 0 4px rgba(212, 131, 107, 0.3)",
            backgroundColor: "rgba(255, 245, 235, 0.95)",
            border: "1px solid rgba(212, 131, 107, 0.2)",
          }}
        >
          {name}
        </div>
      )}

      <motion.div
        className="absolute bottom-0 left-0 right-0 rounded-t-sm overflow-hidden"
        style={{
          height: `${height}%`,
          backgroundColor: BUILDING_COLORS[colorIndex],
          border: `1px solid rgba(212, 131, 107, ${isHovered ? 0.25 : 0.06})`,
          borderBottom: "none",
          boxShadow: isHovered
            ? "0 0 12px rgba(212, 131, 107, 0.12)"
            : "none",
          transition: "border-color 0.3s, box-shadow 0.3s",
        }}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.015, duration: 0.4 }}
      >
        <BuildingWindows width={width} height={Math.round(height * 1.4)} seed={index} />
      </motion.div>
    </div>
  );
}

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
          {/* Single continuous skyline */}
          <div className="flex items-end gap-[1px] h-[100px] sm:h-[140px] overflow-x-auto scrollbar-hide relative">
            {TECH_NODES.map((node, i) => (
              <Building
                key={node.name}
                name={node.name}
                index={i}
                isHovered={hoveredTech === node.name}
                onHover={() => setHoveredTech(node.name)}
                onLeave={() => setHoveredTech(null)}
              />
            ))}
          </div>

          {/* Horizon line */}
          <div
            className="h-[1px] w-full"
            style={{
              background: "linear-gradient(90deg, transparent 0%, rgba(212, 131, 107, 0.3) 20%, rgba(232, 184, 122, 0.3) 50%, rgba(212, 131, 107, 0.3) 80%, transparent 100%)",
            }}
          />
          {/* Subtle water reflection */}
          <div
            className="h-2 w-full"
            style={{
              background: "linear-gradient(180deg, rgba(133, 181, 176, 0.06) 0%, transparent 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
