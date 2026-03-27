"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { TECH_NODES, TECH_CONNECTIONS, type TechNode } from "@/lib/constants";
import { useTheme } from "@/context/theme-context";

export function TechStack() {
  const t = useTranslations("techStack");
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const hoveredRef = useRef<string | null>(null);
  const animFrameRef = useRef<number>(0);
  const timeRef = useRef(0);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const categoryColorMap: Record<string, Record<string, string>> = {
    "cyber-noir": {
      framework: "#00e5ff",
      database: "#a855f7",
      devops: "#4ade80",
      testing: "#f97316",
      monitoring: "#ec4899",
      ai: "#facc15",
    },
    "glitch-terminal": {
      framework: "#00ff41",
      database: "#ff00ff",
      devops: "#00ff41",
      testing: "#ff00ff",
      monitoring: "#00ff41",
      ai: "#ff00ff",
    },
    "brutalist-tech": {
      framework: "#000000",
      database: "#ff0000",
      devops: "#000000",
      testing: "#ff0000",
      monitoring: "#000000",
      ai: "#ff0000",
    },
  };
  const categoryColors: Record<string, string> = categoryColorMap[theme];

  const getNodePosition = useCallback(
    (node: TechNode, width: number, height: number, time: number, mouseX: number, mouseY: number) => {
      // Base position from normalized coords
      const baseX = node.x * width;
      const baseY = node.y * height;

      // Floating micro-movement (unique per node based on name hash)
      const hash = node.name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
      const floatX = Math.sin(time * 0.5 + hash) * 3;
      const floatY = Math.cos(time * 0.7 + hash * 1.3) * 3;

      // Mouse parallax (subtle gravity toward cursor)
      const parallaxX = (mouseX - 0.5) * 15;
      const parallaxY = (mouseY - 0.5) * 15;

      return {
        x: baseX + floatX + parallaxX,
        y: baseY + floatY + parallaxY,
      };
    },
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const primaryMap = {
      "cyber-noir": { rgb: "0, 229, 255", hex: "#00e5ff", gridAlpha: 0.03 },
      "glitch-terminal": { rgb: "0, 255, 65", hex: "#00ff41", gridAlpha: 0.06 },
      "brutalist-tech": { rgb: "255, 0, 0", hex: "#ff0000", gridAlpha: 0.06 },
    };
    const primaryRGB = primaryMap[theme].rgb;
    const primaryHex = primaryMap[theme].hex;
    const gridAlpha = primaryMap[theme].gridAlpha;

    const currentCategoryColors: Record<string, string> = categoryColorMap[theme];

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };

      // Check hover
      const width = canvas.width;
      const height = canvas.height;
      let found: string | null = null;
      for (const node of TECH_NODES) {
        const pos = getNodePosition(node, width, height, timeRef.current, mouseRef.current.x, mouseRef.current.y);
        const dx = (e.clientX - rect.left) * (width / rect.width) - pos.x;
        const dy = (e.clientY - rect.top) * (height / rect.height) - pos.y;
        if (Math.sqrt(dx * dx + dy * dy) < 30) {
          found = node.name;
          break;
        }
      }
      hoveredRef.current = found;
      setHoveredNode(found);
    };

    const handleMouseLeave = () => {
      hoveredRef.current = null;
      setHoveredNode(null);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: (touch.clientX - rect.left) / rect.width,
        y: (touch.clientY - rect.top) / rect.height,
      };

      const width = canvas.width;
      const height = canvas.height;
      let found: string | null = null;
      for (const node of TECH_NODES) {
        const pos = getNodePosition(node, width, height, timeRef.current, mouseRef.current.x, mouseRef.current.y);
        const dx = (touch.clientX - rect.left) * (width / rect.width) - pos.x;
        const dy = (touch.clientY - rect.top) * (height / rect.height) - pos.y;
        if (Math.sqrt(dx * dx + dy * dy) < 40) {
          found = node.name;
          break;
        }
      }
      hoveredRef.current = found;
      setHoveredNode(found);
    };

    const handleTouchEnd = () => {
      hoveredRef.current = null;
      setHoveredNode(null);
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);
    container.addEventListener("touchmove", handleTouchMove, { passive: true });
    container.addEventListener("touchend", handleTouchEnd);

    const draw = () => {
      timeRef.current += 0.016;
      const dpr = window.devicePixelRatio || 1;
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      // Draw grid background
      ctx.strokeStyle = `rgba(${primaryRGB}, ${gridAlpha})`;
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const mouse = mouseRef.current;
      const hovered = hoveredRef.current;
      const time = timeRef.current;

      // Pre-compute positions
      const positions = new Map<string, { x: number; y: number }>();
      for (const node of TECH_NODES) {
        positions.set(node.name, getNodePosition(node, width, height, time, mouse.x, mouse.y));
      }

      // Draw connections
      for (const conn of TECH_CONNECTIONS) {
        const fromPos = positions.get(conn.from);
        const toPos = positions.get(conn.to);
        if (!fromPos || !toPos) continue;

        const isHighlighted = hovered && (conn.from === hovered || conn.to === hovered);
        const pulse = Math.sin(time * 2) * 0.3 + 0.5;

        ctx.beginPath();
        ctx.moveTo(fromPos.x, fromPos.y);
        ctx.lineTo(toPos.x, toPos.y);

        if (isHighlighted) {
          ctx.strokeStyle = `rgba(${primaryRGB}, ${0.6 + pulse * 0.4})`;
          ctx.lineWidth = 2;
          // Glow effect
          ctx.shadowColor = primaryHex;
          ctx.shadowBlur = 10;
        } else {
          ctx.strokeStyle = theme === "brutalist-tech"
            ? `rgba(0, 0, 0, ${0.06 + pulse * 0.03})`
            : `rgba(255, 255, 255, ${0.04 + pulse * 0.02})`;
          ctx.lineWidth = 1;
          ctx.shadowBlur = 0;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      // Draw nodes
      for (const node of TECH_NODES) {
        const pos = positions.get(node.name)!;
        const color = currentCategoryColors[node.category] || primaryHex;
        const isHovered = node.name === hovered;
        const isConnected =
          hovered &&
          TECH_CONNECTIONS.some(
            (c) =>
              (c.from === hovered && c.to === node.name) ||
              (c.to === hovered && c.from === node.name)
          );

        const nodeRadius = isHovered ? 6 : isConnected ? 5 : 4;
        const alpha = isHovered ? 1 : isConnected ? 0.9 : 0.6;

        // Outer glow
        if (isHovered || isConnected) {
          const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 25);
          gradient.addColorStop(0, `${color}40`);
          gradient.addColorStop(1, `${color}00`);
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 25, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        // Node dot
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, nodeRadius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.globalAlpha = 1;

        // Label — always show on small screens, hover-only on desktop
        const isMobile = width < 640;
        if (isHovered || isConnected || isMobile) {
          const fontSize = isMobile ? 8 : 11;
          ctx.font = `${isHovered ? "bold " : ""}${fontSize}px "JetBrains Mono", monospace`;
          ctx.fillStyle = color;
          ctx.globalAlpha = isHovered ? 1 : isConnected ? 0.8 : isMobile ? 0.5 : 0.8;
          ctx.textAlign = "center";
          ctx.fillText(node.name, pos.x, pos.y - (isMobile ? 10 : 14));
          ctx.globalAlpha = 1;
        }
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    animFrameRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [getNodePosition, theme]);

  return (
    <section id="tech-stack" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold glow-text mb-8 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <motion.div
          ref={containerRef}
          className="relative h-[400px] sm:h-[500px] md:h-[700px] cursor-none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full"
            style={{ display: "block" }}
          />

          {/* Hovered node tooltip */}
          {hoveredNode && (
            <div
              className="absolute top-4 right-4 px-4 py-2 backdrop-blur-sm rounded font-mono text-sm"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--theme-bg) 60%, transparent)',
                color: 'var(--theme-primary)',
                borderWidth: 1,
                borderStyle: 'solid',
                borderColor: 'color-mix(in srgb, var(--theme-primary) 30%, transparent)',
              }}
            >
              {hoveredNode}
            </div>
          )}
        </motion.div>

      </div>
    </section>
  );
}
