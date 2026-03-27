"use client";

import { useRef, useState, useEffect, useMemo, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Text, Float } from "@react-three/drei";
import * as THREE from "three";
import { TERMINAL_COMMANDS } from "@/lib/constants";
import { useTheme, type Theme } from "@/context/theme-context";
import { ThemeRebootOverlay } from "./theme-reboot-overlay";

type Phase = "boot" | "ready" | "reboot";

const THEME_COLORS: Record<Theme, { primary: string; accent: string; screenColor: string; screenEmissive: string }> = {
  "cyber-noir": { primary: "#00e5ff", accent: "#a855f7", screenColor: "#0a0a1a", screenEmissive: "#001a22" },
  "glitch-terminal": { primary: "#00ff41", accent: "#ff00ff", screenColor: "#0a0a0a", screenEmissive: "#001a00" },
  "brutalist-tech": { primary: "#00ffff", accent: "#ff0000", screenColor: "#000000", screenEmissive: "#001a1a" },
};

/** Blinking block cursor rendered in 3D */
function BlinkingCursor({
  x,
  y,
  color,
}: {
  x: number;
  y: number;
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.visible = Math.floor(clock.getElapsedTime() * 2) % 2 === 0;
    }
  });

  return (
    <mesh ref={ref} position={[x, y, 0.52]}>
      <planeGeometry args={[0.055, 0.1]} />
      <meshBasicMaterial color={color} transparent opacity={0.9} />
    </mesh>
  );
}

function TerminalScreen({
  theme,
  lines,
  showCursor,
  cursorLineIndex,
  cursorCharOffset,
}: {
  theme: Theme;
  lines: string[];
  showCursor: boolean;
  cursorLineIndex: number;
  cursorCharOffset: number;
}) {
  const { primary } = THEME_COLORS[theme];

  return (
    <group>
      {lines.map((line, i) => (
        <Text
          key={`${i}-${line}`}
          position={[-1.35, 0.7 - i * 0.18, 0.52]}
          fontSize={0.09}
          maxWidth={2.6}
          anchorX="left"
          anchorY="top"
          font="/fonts/JetBrainsMono-Regular.ttf"
          color={
            line.startsWith("$")
              ? primary
              : line.startsWith(">")
                ? primary
                : line.includes("\u2714") || line.includes("PASS") || line.includes("ready")
                  ? "#4ade80"
                  : "#a0a0b0"
          }
        >
          {line}
        </Text>
      ))}

      {showCursor && (
        <BlinkingCursor
          x={-1.35 + cursorCharOffset * 0.054}
          y={0.7 - cursorLineIndex * 0.18 - 0.04}
          color={primary}
        />
      )}
    </group>
  );
}

function Monitor({
  mouse,
  theme,
  lines,
  showCursor,
  cursorLineIndex,
  cursorCharOffset,
}: {
  mouse: { current: { x: number; y: number } };
  theme: Theme;
  lines: string[];
  showCursor: boolean;
  cursorLineIndex: number;
  cursorCharOffset: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current || !mouse.current) return;
    const targetRotY = mouse.current.x * 0.15;
    const targetRotX = -mouse.current.y * 0.1;
    groupRef.current.rotation.y +=
      (targetRotY - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x +=
      (targetRotX - groupRef.current.rotation.x) * 0.05;
  });

  const { primary } = THEME_COLORS[theme];

  const screenMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: THEME_COLORS[theme].screenColor,
        emissive: THEME_COLORS[theme].screenEmissive,
        emissiveIntensity: 0.5,
      }),
    [theme]
  );

  const frameMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1a1a2e",
        metalness: 0.8,
        roughness: 0.2,
      }),
    []
  );

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={groupRef}>
        <RoundedBox args={[3.2, 2.2, 0.15]} radius={0.08} smoothness={4}>
          <primitive object={frameMaterial} attach="material" />
        </RoundedBox>

        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[2.9, 1.9]} />
          <primitive object={screenMaterial} attach="material" />
        </mesh>

        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[3.0, 2.0]} />
          <meshBasicMaterial color={primary} transparent opacity={0.03} />
        </mesh>

        <group position={[0, 0, 0.07]}>
          <TerminalScreen
            theme={theme}
            lines={lines}
            showCursor={showCursor}
            cursorLineIndex={cursorLineIndex}
            cursorCharOffset={cursorCharOffset}
          />
        </group>

        <mesh position={[0, -1.3, -0.1]}>
          <boxGeometry args={[0.3, 0.5, 0.1]} />
          <primitive object={frameMaterial} attach="material" />
        </mesh>
        <mesh position={[0, -1.55, 0]}>
          <boxGeometry args={[1, 0.05, 0.5]} />
          <primitive object={frameMaterial} attach="material" />
        </mesh>
      </group>
    </Float>
  );
}

export function Terminal3D() {
  const { theme, setTheme } = useTheme();
  const mouseRef = useRef({ x: 0, y: 0 });
  const [phase, setPhase] = useState<Phase>("boot");
  const [lines, setLines] = useState<string[]>([]);
  const [isRebooting, setIsRebooting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const rebootTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Boot phase: play commands once, then transition to ready
  useEffect(() => {
    if (phase !== "boot") return;

    setLines([]);
    const timers: ReturnType<typeof setTimeout>[] = [];

    for (const cmd of TERMINAL_COMMANDS) {
      const t = setTimeout(() => {
        setLines((prev) => {
          const next = [...prev, cmd.text];
          return next.slice(-10);
        });
      }, cmd.delay);
      timers.push(t);
    }

    // After last command + pause, transition to ready
    const lastDelay = TERMINAL_COMMANDS[TERMINAL_COMMANDS.length - 1].delay;
    const readyTimer = setTimeout(() => {
      setLines([]);
      setPhase("ready");
    }, lastDelay + 2000);
    timers.push(readyTimer);

    return () => timers.forEach(clearTimeout);
  }, [phase]);

  // Ready phase: show the prompt
  useEffect(() => {
    if (phase !== "ready") return;
    setLines(["$ switch-theme"]);
  }, [phase]);

  // Execute theme switch
  const executeSwitch = useCallback(() => {
    if (phase !== "ready") return;
    setPhase("reboot");

    const themeOrder: Theme[] = ["cyber-noir", "glitch-terminal", "brutalist-tech"];
    const currentIndex = themeOrder.indexOf(theme);
    const targetTheme = themeOrder[(currentIndex + 1) % themeOrder.length];

    const sequence = [
      { text: "$ switch-theme", delay: 0 },
      { text: "> shutting down...", delay: 300 },
      { text: "> clearing framebuffer...", delay: 600 },
      { text: `> loading theme: ${targetTheme}`, delay: 900 },
      { text: "> rebooting...", delay: 1100 },
      { text: "> \u2714 system ready", delay: 1500 },
    ];

    setLines(["$ switch-theme"]);
    const timers: ReturnType<typeof setTimeout>[] = [];

    for (const step of sequence.slice(1)) {
      const t = setTimeout(() => {
        setLines((prev) => [...prev, step.text]);
      }, step.delay);
      timers.push(t);
    }

    // Trigger overlay + theme switch
    const overlayTimer = setTimeout(() => {
      setIsRebooting(true);
      setTheme(targetTheme);
    }, 1200);
    timers.push(overlayTimer);

    rebootTimersRef.current = timers;

    return () => timers.forEach(clearTimeout);
  }, [phase, theme, setTheme]);

  // Keyboard: Enter to execute
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && phase === "ready") {
        executeSwitch();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [phase, executeSwitch]);

  const handleRebootComplete = useCallback(() => {
    setIsRebooting(false);
    rebootTimersRef.current.forEach(clearTimeout);
    rebootTimersRef.current = [];
    // Back to ready with new theme's prompt
    setLines([]);
    setPhase("ready");
  }, []);

  // Click on terminal area to execute (only in ready phase)
  const handleClick = useCallback(() => {
    if (phase === "ready") {
      executeSwitch();
    }
  }, [phase, executeSwitch]);

  const { primary } = THEME_COLORS[theme];
  const { accent } = THEME_COLORS[theme];

  // Cursor position: end of the prompt line "$ switch-theme"
  const showCursor = phase === "ready";
  const cursorLineIndex = 0;
  const cursorCharOffset = "$ switch-theme".length;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full"
      onClick={handleClick}
    >
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        className="cursor-none"
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[2, 2, 4]} intensity={0.8} color={primary} />
        <pointLight position={[-2, -1, 3]} intensity={0.4} color={accent} />
        <Monitor
          mouse={mouseRef}
          theme={theme}
          lines={lines}
          showCursor={showCursor}
          cursorLineIndex={cursorLineIndex}
          cursorCharOffset={cursorCharOffset}
        />
      </Canvas>

      {/* Hint text — only in ready phase */}
      {phase === "ready" && (
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] sm:text-xs cursor-none select-none transition-opacity duration-500"
          style={{ color: primary, opacity: 0.4 }}
        >
          press enter or click to run
        </div>
      )}

      <ThemeRebootOverlay
        isRebooting={isRebooting}
        onComplete={handleRebootComplete}
      />
    </div>
  );
}
