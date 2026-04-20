"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { RetroSun } from "./retro-sun";
import { PalmTree } from "./palm-tree";

const Terminal3D = dynamic(
  () => import("@/components/shared/terminal-3d").then((m) => m.Terminal3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center font-mono text-[#FF6B9D] opacity-50 animate-pulse">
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

      {/* Palm tree silhouettes — left group like the reference */}
      <div className="absolute bottom-[86px] left-[1%] z-[2] pointer-events-none">
        <PalmTree height={450} />
      </div>
      {/* Flipped group on the right, smaller and further back */}
      <div className="absolute bottom-[86px] right-[-2%] z-[2] pointer-events-none hidden lg:block opacity-60">
        <PalmTree height={320} flip />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full max-w-7xl mx-auto relative z-[3]">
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
          <div
            className="mt-4 sm:mt-6 font-mono text-base sm:text-lg md:text-xl text-[#7DF9FF]"
            style={{ textShadow: "0 0 10px rgba(125, 249, 255, 0.5)" }}
          >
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
            hideFrame
            colors={{
              primary: "#FF6B9D",
              accent: "#C77DFF",
              screenColor: "#1A1028",
              screenEmissive: "#2D1B3D",
            }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-[100px] left-1/2 -translate-x-1/2 text-[#FF6B9D] text-xl rc-glow-pulse z-[5]">
        ▼
      </div>
    </section>
  );
}
