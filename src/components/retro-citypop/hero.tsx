"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { RetroSun } from "./retro-sun";

export function Hero() {
  const t = useTranslations("hero");
  const roles = t.raw("roles") as string[];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-16 lg:px-24 overflow-hidden">
      {/* Retro sun behind everything */}
      <RetroSun />

      <motion.div
        className="text-center relative z-[1]"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Name with chrome effect */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl rc-chrome-text leading-tight"
          style={{ fontFamily: "var(--font-righteous), sans-serif" }}
        >
          {t("name")}
        </h1>

        {/* Role with turquoise glow */}
        <div className="mt-4 sm:mt-6 font-mono text-base sm:text-lg md:text-xl text-[#7AACB3]" style={{ textShadow: "0 0 10px rgba(122, 172, 179, 0.4)" }}>
          シティポップ · {roles[0]}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#E8A0BF] text-xl rc-glow-pulse">
        ▼
      </div>
    </section>
  );
}
