"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useTheme } from "@/context/theme-context";

export function CustomCursor() {
  const { theme } = useTheme();
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, { stiffness: 500, damping: 28 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 28 });
  const trailRef = useRef<{ x: number; y: number }[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const themeRef = useRef(theme);

  // Keep themeRef in sync so the animation loop reads the latest theme
  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    document.body.style.cursor = "none";

    const isTouchDevice = "ontouchstart" in window;
    if (isTouchDevice) {
      document.body.style.cursor = "auto";
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      trailRef.current.push({ x: e.clientX, y: e.clientY });
      if (trailRef.current.length > 20) trailRef.current.shift();
    };

    const drawTrail = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        animFrameRef.current = requestAnimationFrame(drawTrail);
        return;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        animFrameRef.current = requestAnimationFrame(drawTrail);
        return;
      }

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Only draw trail for cyber-noir theme
      if (themeRef.current === "cyber-noir") {
        const trail = trailRef.current;
        const primaryRGB = "0, 229, 255";
        for (let i = 0; i < trail.length; i++) {
          const alpha = (i / trail.length) * 0.4;
          const radius = (i / trail.length) * 3;
          ctx.beginPath();
          ctx.arc(trail[i].x, trail[i].y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${primaryRGB}, ${alpha})`;
          ctx.fill();
        }
      }

      animFrameRef.current = requestAnimationFrame(drawTrail);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animFrameRef.current = requestAnimationFrame(drawTrail);

    return () => {
      document.body.style.cursor = "auto";
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [cursorX, cursorY]);

  if (theme === "glitch-terminal") {
    return (
      <>
        <canvas
          ref={canvasRef}
          className="pointer-events-none fixed inset-0 z-[100]"
        />
        <motion.div
          className="pointer-events-none fixed z-[101] w-3 h-5 -translate-x-1/2 -translate-y-1/2"
          style={{
            left: cursorX,
            top: cursorY,
            backgroundColor: 'var(--theme-primary)',
            opacity: 0.8,
          }}
        />
      </>
    );
  }

  if (theme === "brutalist-tech") {
    return (
      <>
        <canvas
          ref={canvasRef}
          className="pointer-events-none fixed inset-0 z-[100]"
        />
        {/* Horizontal line */}
        <motion.div
          className="pointer-events-none fixed z-[101] -translate-x-1/2 -translate-y-1/2"
          style={{
            left: cursorX,
            top: cursorY,
            width: "20px",
            height: "1px",
            backgroundColor: "#ffffff",
          }}
        />
        {/* Vertical line */}
        <motion.div
          className="pointer-events-none fixed z-[101] -translate-x-1/2 -translate-y-1/2"
          style={{
            left: cursorX,
            top: cursorY,
            width: "1px",
            height: "20px",
            backgroundColor: "#ffffff",
          }}
        />
      </>
    );
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[100]"
      />
      <motion.div
        className="pointer-events-none fixed z-[101] h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: springX,
          top: springY,
          borderColor: 'var(--theme-primary)',
          borderWidth: 1,
          borderStyle: 'solid',
        }}
      />
      <motion.div
        className="pointer-events-none fixed z-[101] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: cursorX,
          top: cursorY,
          backgroundColor: 'var(--theme-primary)',
        }}
      />
    </>
  );
}
