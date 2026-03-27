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

function getBarHeight(name: string): number {
  const hash = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return 40 + (hash % 60);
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

        <div className="relative border-t border-b border-[#B8A9E8]/30 py-8 sm:py-12">
          {/* Scanlines overlay */}
          <div className="absolute inset-0 rc-scanlines" />

          <div className="space-y-10">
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
                  <div
                    className="text-sm mb-4 text-[#F4A261]"
                    style={{ fontFamily: "var(--font-righteous), sans-serif" }}
                  >
                    {CATEGORY_LABELS[category]}
                  </div>

                  <div className="flex items-end gap-1 sm:gap-2 h-[120px] sm:h-[160px] overflow-x-auto scrollbar-hide pb-6">
                    {techs.map((node, i) => {
                      const height = getBarHeight(node.name);
                      const isHovered = hoveredTech === node.name;

                      return (
                        <div
                          key={node.name}
                          className="flex flex-col items-center cursor-none shrink-0"
                          onMouseEnter={() => setHoveredTech(node.name)}
                          onMouseLeave={() => setHoveredTech(null)}
                        >
                          {/* Hover label */}
                          {isHovered && (
                            <div className="font-mono text-xs text-[#7EC8B8] mb-1 whitespace-nowrap" style={{ textShadow: "0 0 5px rgba(126, 200, 184, 0.4)" }}>
                              {node.name}
                            </div>
                          )}

                          {/* Bar */}
                          <motion.div
                            className="w-3 sm:w-4 rounded-t-sm rc-eq-pulse"
                            style={{
                              height: `${height}%`,
                              background: isHovered
                                ? "#7EC8B8"
                                : `linear-gradient(180deg, #B8A9E8 0%, #F4A261 50%, #E8788A 100%)`,
                              boxShadow: isHovered
                                ? "0 0 10px rgba(126, 200, 184, 0.4)"
                                : "0 0 5px rgba(232, 120, 138, 0.15)",
                              animationDelay: `${i * 0.1}s`,
                            }}
                            initial={{ scaleY: 0 }}
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.03, duration: 0.5 }}
                          />

                          {/* Name */}
                          <div
                            className="font-mono text-[8px] sm:text-[10px] mt-1 origin-top-left whitespace-nowrap"
                            style={{
                              color: isHovered ? "#7EC8B8" : "rgba(45, 43, 85, 0.4)",
                              transform: "rotate(-45deg)",
                              width: "50px",
                            }}
                          >
                            {node.name}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
