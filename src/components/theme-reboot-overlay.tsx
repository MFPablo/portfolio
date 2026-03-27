"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/theme-context";

interface RebootOverlayProps {
  isRebooting: boolean;
  onComplete: () => void;
}

export function ThemeRebootOverlay({ isRebooting, onComplete }: RebootOverlayProps) {
  const { theme } = useTheme();
  const flashColors = { "cyber-noir": "#00e5ff", "glitch-terminal": "#00ff41", "brutalist-tech": "#00ffff" };
  const flashColor = flashColors[theme];

  useEffect(() => {
    if (isRebooting) {
      const timer = setTimeout(() => {
        onComplete();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isRebooting, onComplete]);

  return (
    <AnimatePresence>
      {isRebooting && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Black base */}
          <div className="absolute inset-0 bg-black" />

          {/* Noise/static effect */}
          <div
            className="absolute inset-0 reboot-static"
            style={{ opacity: 0.15 }}
          />

          {/* Color flash */}
          <motion.div
            className="absolute inset-0"
            style={{ backgroundColor: flashColor }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0, 0.15, 0] }}
            transition={{ duration: 1.2, times: [0, 0.2, 0.4, 0.6, 1] }}
          />

          {/* CRT flicker line */}
          <motion.div
            className="absolute left-0 right-0 h-[2px]"
            style={{ backgroundColor: flashColor, boxShadow: `0 0 10px ${flashColor}` }}
            initial={{ top: "0%" }}
            animate={{ top: "100%" }}
            transition={{ duration: 0.8, repeat: 1, ease: "linear" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
