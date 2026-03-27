"use client";

import { useEffect } from "react";
import { motion, useMotionValue } from "framer-motion";

export function CustomCursor() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window;
    if (isTouchDevice) return;

    document.body.style.cursor = "none";

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      document.body.style.cursor = "auto";
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="pointer-events-none fixed z-[101] w-3 h-5 -translate-x-1/2 -translate-y-1/2 gt-blink"
      style={{
        left: cursorX,
        top: cursorY,
        backgroundColor: "#00ff41",
        opacity: 0.8,
      }}
    />
  );
}
