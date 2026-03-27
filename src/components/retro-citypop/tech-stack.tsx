"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { TECH_NODES } from "@/lib/constants";

const CATEGORIES = ["framework", "database", "devops", "testing", "monitoring", "ai"] as const;

const CATEGORY_LABELS: Record<string, string> = {
  framework: "Frameworks",
  database: "Databases",
  devops: "DevOps",
  testing: "Testing",
  monitoring: "Monitoring",
  ai: "AI / ML",
};

const BUILDING_COLORS = [
  "#1a2a3a", "#1e2d3d", "#162535", "#1b2838", "#192c3c", "#1d2f3f",
];

function getBuildingHeight(name: string): number {
  const hash = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return 50 + (hash % 50);
}

function getBuildingWidth(name: string): number {
  const hash = name.split("").reduce((a, c) => a + c.charCodeAt(0) * 3, 0);
  return 24 + (hash % 16);
}

function BuildingWindows({ width, height, seed }: { width: number; height: number; seed: number }) {
  const windows: { x: number; y: number; lit: boolean }[] = [];
  const cols = Math.floor((width - 6) / 7);
  const rows = Math.floor((height - 10) / 9);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const hash = ((seed + r * 7 + c * 13) * 2654435761) >>> 0;
      windows.push({
        x: 4 + c * 7,
        y: 6 + r * 9,
        lit: hash % 3 !== 0, // ~66% of windows lit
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
            width: "4px",
            height: "5px",
            backgroundColor: w.lit
              ? `rgba(240, 230, 216, ${0.3 + ((((seed + i) * 2654435761) >>> 0) % 5) * 0.12})`
              : "transparent",
            boxShadow: w.lit ? `0 0 3px rgba(212, 149, 107, 0.3)` : "none",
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
      {/* Name label on hover */}
      {isHovered && (
        <div
          className="absolute -top-7 left-1/2 -translate-x-1/2 font-mono text-[10px] whitespace-nowrap z-10 px-1.5 py-0.5 rounded"
          style={{
            color: "#7AACB3",
            textShadow: "0 0 6px rgba(122, 172, 179, 0.5)",
            backgroundColor: "rgba(15, 26, 46, 0.9)",
          }}
        >
          {name}
        </div>
      )}

      {/* Building */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 rounded-t-sm overflow-hidden"
        style={{
          height: `${height}%`,
          backgroundColor: BUILDING_COLORS[colorIndex],
          border: `1px solid rgba(232, 160, 191, ${isHovered ? 0.3 : 0.08})`,
          borderBottom: "none",
          boxShadow: isHovered
            ? "0 0 15px rgba(232, 160, 191, 0.15)"
            : "none",
          transition: "border-color 0.3s, box-shadow 0.3s",
        }}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.02, duration: 0.5 }}
      >
        <BuildingWindows width={width} height={Math.round(height * 1.6)} seed={index} />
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

        <div className="space-y-12">
          {CATEGORIES.map((category) => {
            const techs = TECH_NODES.filter((n) => n.category === category);
            if (techs.length === 0) return null;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {/* Category label */}
                <div
                  className="text-sm mb-3 tracking-wider uppercase"
                  style={{
                    fontFamily: "var(--font-righteous), sans-serif",
                    color: "#D4956B",
                  }}
                >
                  {CATEGORY_LABELS[category]}
                </div>

                {/* Skyline container */}
                <div className="relative">
                  {/* Sky gradient */}
                  <div
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background: "linear-gradient(180deg, rgba(15, 26, 46, 0) 0%, rgba(15, 26, 46, 0.4) 60%, rgba(122, 172, 179, 0.08) 100%)",
                    }}
                  />

                  {/* Buildings row */}
                  <div className="flex items-end gap-[2px] h-[120px] sm:h-[160px] overflow-x-auto scrollbar-hide relative pb-[1px]">
                    {techs.map((node, i) => (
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

                  {/* Horizon / water reflection line */}
                  <div
                    className="h-[2px] w-full"
                    style={{
                      background: "linear-gradient(90deg, transparent 0%, rgba(122, 172, 179, 0.3) 30%, rgba(122, 172, 179, 0.3) 70%, transparent 100%)",
                    }}
                  />
                  {/* Water reflection */}
                  <div
                    className="h-3 w-full"
                    style={{
                      background: "linear-gradient(180deg, rgba(122, 172, 179, 0.06) 0%, transparent 100%)",
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
