"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ScrollIndicator } from "./scroll-indicator";
import dynamic from "next/dynamic";

const Terminal3D = dynamic(() => import("./terminal-3d").then((m) => m.Terminal3D), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] flex items-center justify-center">
      <div className="font-mono text-cyber-cyan/50 animate-pulse">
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
    <span className="font-mono text-cyber-cyan">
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
      className="relative min-h-screen flex items-center px-6 md:px-16 lg:px-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold shimmer-text leading-tight">
            {t("name")}
          </h1>
          <div className="mt-6 text-xl md:text-2xl">
            <Typewriter texts={roles} />
          </div>
          <motion.a
            href="/MANFREDI_PABLO_CV_ES.pdf"
            download
            className="inline-block mt-10 px-8 py-3 font-mono text-sm bg-transparent glow-border rounded text-cyber-cyan hover:bg-cyber-cyan/10 transition-colors cursor-none"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {t("downloadCV")}
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-[400px] md:h-[500px]"
        >
          <Terminal3D />
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
