"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ScrollIndicator } from "./scroll-indicator";
import dynamic from "next/dynamic";

const Terminal3D = dynamic(() => import("@/components/shared/terminal-3d").then((m) => m.Terminal3D), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[250px] sm:h-[350px] md:h-[400px] flex items-center justify-center">
      <div className="font-mono animate-pulse" style={{ color: 'var(--theme-primary)', opacity: 0.5 }}>
        Loading terminal...
      </div>
    </div>
  ),
});

function Typewriter({ texts }: { texts: string[] }) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullText = texts[currentTextIndex];
    const speed = isDeleting ? 40 : 80;

    if (!isDeleting && displayText === currentFullText) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? currentFullText.substring(0, displayText.length - 1)
          : currentFullText.substring(0, displayText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentTextIndex, texts]);

  return (
    <span className="font-mono" style={{ color: 'var(--theme-primary)' }}>
      {displayText}
      <span className="animate-pulse">_</span>
    </span>
  );
}

export function Hero() {
  const t = useTranslations("hero");
  const roles = t.raw("roles") as string[];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-16 lg:px-24 pt-20 sm:pt-0"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-[family-name:var(--font-syne)] text-4xl sm:text-5xl md:text-6xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-black shimmer-text leading-[1.05] tracking-tighter">
            {t("name")}
          </h1>
          <div className="mt-4 sm:mt-6 text-lg sm:text-xl md:text-2xl">
            <Typewriter texts={roles} />
          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-[250px] sm:h-[350px] md:h-[500px]"
        >
          <Terminal3D colors={{
            primary: "#00e5ff",
            accent: "#a855f7",
            screenColor: "#06101f",
            screenEmissive: "#003845",
            screenEmissiveIntensity: 0.9,
            frameColor: "#101428",
            bezelEmissive: "#00181f",
            bezelEmissiveIntensity: 0.6,
            haloOpacity: 0.18,
          }} />
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
