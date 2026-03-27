"use client";

import { motion } from "framer-motion";

export function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <div className="w-5 h-8 rounded-full border flex items-start justify-center p-1.5" style={{ borderColor: 'color-mix(in srgb, var(--theme-primary) 40%, transparent)' }}>
        <motion.div
          className="w-1 h-1.5 rounded-full"
          style={{ backgroundColor: 'var(--theme-primary)' }}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
}
