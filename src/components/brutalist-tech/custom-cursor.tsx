"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion, useMotionValue } from "framer-motion";

export function CustomCursor() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const colorRef = useRef("#000000");
  const divRef = useRef<HTMLDivElement>(null);

  const updateColor = useCallback((y: number) => {
    const sections = document.querySelectorAll("section");
    let onDark = false;
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (y >= rect.top && y <= rect.bottom) {
        const bg = getComputedStyle(section).backgroundColor;
        onDark = bg === "rgb(0, 0, 0)" || section.classList.contains("bg-black");
        break;
      }
    }
    const newColor = onDark ? "#ffffff" : "#000000";
    if (newColor !== colorRef.current) {
      colorRef.current = newColor;
      if (divRef.current) {
        const lines = divRef.current.querySelectorAll(".crosshair-line");
        lines.forEach((line) => {
          (line as HTMLElement).style.backgroundColor = newColor;
        });
      }
    }
  }, []);

  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window;
    if (isTouchDevice) return;

    document.body.style.cursor = "none";

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      updateColor(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      document.body.style.cursor = "auto";
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [cursorX, cursorY, updateColor]);

  return (
    <div ref={divRef}>
      {/* Horizontal line */}
      <motion.div
        className="pointer-events-none fixed z-[101] -translate-x-1/2 -translate-y-1/2 crosshair-line"
        style={{
          left: cursorX,
          top: cursorY,
          width: "24px",
          height: "2px",
          backgroundColor: "#000000",
        }}
      />
      {/* Vertical line */}
      <motion.div
        className="pointer-events-none fixed z-[101] -translate-x-1/2 -translate-y-1/2 crosshair-line"
        style={{
          left: cursorX,
          top: cursorY,
          width: "2px",
          height: "24px",
          backgroundColor: "#000000",
        }}
      />
    </div>
  );
}
