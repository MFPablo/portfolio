"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/theme-context";

const FLASH_COLORS: Record<string, string> = {
  "cyber-noir": "#00e5ff",
  "glitch-terminal": "#00ff41",
  "brutalist-tech": "#ff0000",
};

export function ThemeRebootOverlay() {
  const { theme, isRebooting, onRebootComplete } = useTheme();
  const flashColor = FLASH_COLORS[theme] ?? "#00e5ff";

  useEffect(() => {
    if (isRebooting) {
      const timer = setTimeout(onRebootComplete, 1500);
      return () => clearTimeout(timer);
    }
  }, [isRebooting, onRebootComplete]);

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
          <div className="absolute inset-0 bg-black" />
          <div className="absolute inset-0 reboot-static" style={{ opacity: 0.15 }} />
          <motion.div
            className="absolute inset-0"
            style={{ backgroundColor: flashColor }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0, 0.15, 0] }}
            transition={{ duration: 1.2, times: [0, 0.2, 0.4, 0.6, 1] }}
          />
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
