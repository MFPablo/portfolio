"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, { stiffness: 500, damping: 28 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 28 });
  const trailRef = useRef<{ x: number; y: number }[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window;
    if (isTouchDevice) return;

    document.body.style.cursor = "none";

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

      const trail = trailRef.current;
      for (let i = 0; i < trail.length; i++) {
        const progress = i / trail.length;
        const alpha = progress * 0.4;
        const radius = progress * 3;
        // Gradient from soft lavender to burnt coral
        const r = Math.round(181 + (212 - 181) * progress);
        const g = Math.round(163 + (131 - 163) * progress);
        const b = Math.round(196 + (107 - 196) * progress);
        ctx.beginPath();
        ctx.arc(trail[i].x, trail[i].y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.fill();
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

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[100]"
      />
      {/* Outer glow ring */}
      <motion.div
        className="pointer-events-none fixed z-[101] h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: springX,
          top: springY,
          border: "1px solid rgba(212, 131, 107, 0.4)",
          boxShadow: "0 0 10px rgba(212, 131, 107, 0.25)",
        }}
      />
      {/* Inner dot */}
      <motion.div
        className="pointer-events-none fixed z-[101] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: cursorX,
          top: cursorY,
          backgroundColor: "#D4836B",
          boxShadow: "0 0 8px rgba(212, 131, 107, 0.5)",
        }}
      />
    </>
  );
}
