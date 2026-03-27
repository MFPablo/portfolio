"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const Terminal3D = dynamic(
  () => import("@/components/shared/terminal-3d").then((m) => m.Terminal3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center font-mono text-[#00ff41] opacity-50 animate-pulse">
        Loading terminal...
      </div>
    ),
  }
);

const GLITCH_CHARS = "!@#$%^&*()_+-=[]{}|;':\",./<>?~`0123456789ABCDEF";

function GlitchTypewriter({ text, startDelay = 0 }: { text: string; startDelay?: number }) {
  const [display, setDisplay] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(timer);
  }, [startDelay]);

  useEffect(() => {
    if (!started) return;

    let currentIndex = 0;
    let glitchCount = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const typeNext = () => {
      if (currentIndex >= text.length) return;

      const shouldGlitch = Math.random() < 0.3 && currentIndex > 0;

      if (shouldGlitch && glitchCount < 3) {
        glitchCount++;
        const glitchChar = GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
        setDisplay(text.substring(0, currentIndex) + glitchChar);

        const fixTimer = setTimeout(() => {
          currentIndex++;
          setDisplay(text.substring(0, currentIndex));
          const nextTimer = setTimeout(typeNext, 60 + Math.random() * 40);
          timers.push(nextTimer);
        }, 80);
        timers.push(fixTimer);
      } else {
        currentIndex++;
        setDisplay(text.substring(0, currentIndex));
        const nextTimer = setTimeout(typeNext, 60 + Math.random() * 40);
        timers.push(nextTimer);
      }
    };

    const startTimer = setTimeout(typeNext, 100);
    timers.push(startTimer);

    return () => timers.forEach(clearTimeout);
  }, [started, text]);

  return (
    <span>
      {display}
      <span className="gt-blink">█</span>
    </span>
  );
}

export function Hero() {
  const t = useTranslations("hero");
  const roles = t.raw("roles") as string[];
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState("");
  const [showRole, setShowRole] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowRole(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showRole) return;

    let charIndex = 0;
    const currentRole = roles[roleIndex];
    const timers: ReturnType<typeof setTimeout>[] = [];

    const typeRole = () => {
      if (charIndex >= currentRole.length) {
        const waitTimer = setTimeout(() => {
          setRoleText("");
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 2500);
        timers.push(waitTimer);
        return;
      }
      charIndex++;
      setRoleText(currentRole.substring(0, charIndex));
      const nextTimer = setTimeout(typeRole, 50);
      timers.push(nextTimer);
    };

    const startTimer = setTimeout(typeRole, 300);
    timers.push(startTimer);

    return () => timers.forEach(clearTimeout);
  }, [showRole, roleIndex, roles]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-16 lg:px-24 pt-12 sm:pt-0">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full max-w-7xl mx-auto">
        <div>
          <h1 className="font-mono text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#00ff41] gt-glitch-text leading-tight">
            <GlitchTypewriter text={t("name")} />
          </h1>
          {showRole && (
            <div className="mt-4 sm:mt-6 font-mono text-base sm:text-lg md:text-xl text-[#00ff41] opacity-80">
              <span className="text-[#ff00ff]">&gt;</span> role: {roleText}
              <span className="gt-blink">_</span>
            </div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-[250px] sm:h-[350px] md:h-[500px]"
        >
          <Terminal3D
            colors={{
              primary: "#00ff41",
              accent: "#ff00ff",
              screenColor: "#0a0a0a",
              screenEmissive: "#001a00",
            }}
          />
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs text-[#00ff41] opacity-50 gt-blink">
        [scroll down]
      </div>
    </section>
  );
}
