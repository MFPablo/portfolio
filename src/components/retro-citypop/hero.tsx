"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { RetroSun } from "./retro-sun";

const Terminal3D = dynamic(
  () => import("@/components/shared/terminal-3d").then((m) => m.Terminal3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center font-mono text-[#E8788A] opacity-50 animate-pulse">
        Loading terminal...
      </div>
    ),
  }
);

export function Hero() {
  const t = useTranslations("hero");
  const roles = t.raw("roles") as string[];

  return (
    <section id="hero" className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-16 lg:px-24 pt-20 sm:pt-0 overflow-hidden">
      {/* Retro sun behind everything */}
      <RetroSun />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full max-w-7xl mx-auto relative z-[1]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Name with chrome effect */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl rc-chrome-text leading-tight"
            style={{ fontFamily: "var(--font-righteous), sans-serif" }}
          >
            {t("name")}
          </h1>

          {/* Role with cyan glow */}
          <div className="mt-4 sm:mt-6 font-mono text-base sm:text-lg md:text-xl text-[#7EC8B8]" style={{ textShadow: "0 0 10px rgba(126, 200, 184, 0.4)" }}>
            シティポップ · {roles[0]}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-[250px] sm:h-[350px] md:h-[500px]"
        >
          <Terminal3D
            colors={{
              primary: "#E8788A",
              accent: "#B8A9E8",
              screenColor: "#F5E6F0",
              screenEmissive: "#E8D5F5",
            }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#E8788A] text-xl rc-glow-pulse">
        ▼
      </div>
    </section>
  );
}
