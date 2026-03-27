"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { TECH_NODES, TECH_CONNECTIONS } from "@/lib/constants";

function getPermissions(category: string): string {
  switch (category) {
    case "framework": return "drwxr-xr-x";
    case "database":  return "-rw-r--r--";
    case "devops":    return "drwx------";
    case "testing":   return "-rwxr-xr-x";
    case "monitoring": return "-rw-r-----";
    case "ai":        return "drwxrwxr-x";
    default:          return "-rw-r--r--";
  }
}

function getRelatedTechs(name: string): string[] {
  return TECH_CONNECTIONS
    .filter((c) => c.from === name || c.to === name)
    .map((c) => (c.from === name ? c.to : c.from));
}

export function TechStack() {
  const t = useTranslations("techStack");
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const related = hoveredTech ? getRelatedTechs(hoveredTech) : [];

  return (
    <section id="tech-stack" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold text-[#00ff41] gt-glitch-text mb-8 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="font-mono text-xs sm:text-sm text-[#00ff41]/50 mb-2">
          $ ls -la /usr/local/stack/
        </div>
        <div className="font-mono text-xs text-[#00ff41]/30 mb-4">
          total {TECH_NODES.length}
        </div>

        <motion.div
          className="overflow-x-auto scrollbar-hide"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="min-w-[500px]">
            {TECH_NODES.map((node, i) => {
              const isHovered = hoveredTech === node.name;
              const isRelated = related.includes(node.name);

              return (
                <div key={node.name}>
                  <motion.div
                    className="font-mono text-xs sm:text-sm py-1 px-2 flex gap-2 sm:gap-4 cursor-none transition-colors"
                    style={{
                      color: isHovered ? "#ff00ff" : isRelated ? "#00ff41" : "rgba(0, 255, 65, 0.6)",
                      backgroundColor: isHovered ? "rgba(0, 255, 65, 0.05)" : "transparent",
                    }}
                    onMouseEnter={() => setHoveredTech(node.name)}
                    onMouseLeave={() => setHoveredTech(null)}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.02 }}
                  >
                    <span className="w-[10ch] shrink-0 hidden sm:inline">{getPermissions(node.category)}</span>
                    <span className="w-[5ch] shrink-0">pablo</span>
                    <span className="w-[5ch] shrink-0">staff</span>
                    <span className="flex-1">{node.name}</span>
                  </motion.div>

                  {isHovered && related.length > 0 && (
                    <motion.div
                      className="font-mono text-xs py-1 px-2 ml-4 sm:ml-8 text-[#00ff41]/50"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.15 }}
                    >
                      $ cat dependencies.json → [{related.join(", ")}]
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
