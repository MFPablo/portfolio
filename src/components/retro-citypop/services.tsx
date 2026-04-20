"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { PalmTree } from "./palm-tree";

const NEON_COLORS = [
  { color: "#FF6B9D", glow: "rgba(255, 107, 157, 0.5)" },
  { color: "#7DF9FF", glow: "rgba(125, 249, 255, 0.5)" },
  { color: "#C77DFF", glow: "rgba(199, 125, 255, 0.5)" },
  { color: "#E8C55A", glow: "rgba(232, 197, 90, 0.5)" },
];

const ICONS: Record<string, React.ReactNode> = {
  code: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  test: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
    </svg>
  ),
  api: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
  infra: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="3" width="20" height="6" rx="1" />
      <rect x="2" y="15" width="20" height="6" rx="1" />
      <path d="M6 6h.01M6 18h.01" />
    </svg>
  ),
};

function NeonSignBoard({ service, index, neon }: {
  service: typeof SERVICES[number];
  index: number;
  neon: typeof NEON_COLORS[number];
}) {
  const t = useTranslations("services");
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      className={`flex ${isLeft ? "justify-start" : "justify-end"} w-full`}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
    >
      <div
        className="relative max-w-md w-full p-6 sm:p-8 rounded-sm"
        style={{
          backgroundColor: "rgba(26, 16, 40, 0.8)",
          border: `1px solid ${neon.color}`,
          boxShadow: `0 0 15px ${neon.glow}, 0 0 30px ${neon.glow}, inset 0 0 15px rgba(0, 0, 0, 0.3)`,
        }}
      >
        {/* Sign post */}
        <div
          className={`absolute top-full ${isLeft ? "left-8" : "right-8"} w-[3px] h-[40px]`}
          style={{ backgroundColor: "#3D2D4D" }}
        />

        {/* Icon */}
        <div
          className="mb-4 w-12 h-12 rounded-full flex items-center justify-center"
          style={{ color: neon.color, border: `1px solid ${neon.color}`, boxShadow: `0 0 10px ${neon.glow}` }}
        >
          {ICONS[service.icon]}
        </div>

        {/* Title with neon glow */}
        <h3
          className="text-xl mb-3 rc-neon-on"
          style={{
            fontFamily: "var(--font-righteous), sans-serif",
            color: neon.color,
            textShadow: `0 0 7px ${neon.glow}, 0 0 20px ${neon.glow}`,
          }}
        >
          {t(`${service.key}.title`)}
        </h3>

        <p className="font-mono text-sm leading-relaxed" style={{ color: "rgba(255, 240, 245, 0.5)" }}>
          {t(`${service.key}.description`)}
        </p>
      </div>
    </motion.div>
  );
}

export function Services() {
  const t = useTranslations("services");

  return (
    <section id="services" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl rc-chrome-text mb-8 sm:mb-16"
          style={{ fontFamily: "var(--font-righteous), sans-serif" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="flex flex-col gap-16 sm:gap-20 relative">
          {/* Palm trees between signs */}
          <div className="absolute top-[20%] right-[2%] pointer-events-none hidden md:block opacity-40">
            <PalmTree height={180} flip />
          </div>
          <div className="absolute top-[55%] left-[1%] pointer-events-none hidden md:block opacity-40">
            <PalmTree height={160} />
          </div>

          {SERVICES.map((service, i) => (
            <NeonSignBoard
              key={service.key}
              service={service}
              index={i}
              neon={NEON_COLORS[i % NEON_COLORS.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
