"use client";

import { useRef, useState, useEffect, useMemo, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Text, Float } from "@react-three/drei";
import * as THREE from "three";
import { TERMINAL_COMMANDS } from "@/lib/constants";
import { useTheme, type Theme } from "@/context/theme-context";
import { ThemeRebootOverlay } from "./theme-reboot-overlay";

function TerminalScreen({
  theme,
  overrideLines,
}: {
  theme: Theme;
  overrideLines: string[] | null;
}) {
  const [lines, setLines] = useState<string[]>([]);
  const timeRef = useRef(0);
  const commandIndexRef = useRef(0);

  useEffect(() => {
    if (overrideLines) return; // Don't run normal cycle during reboot

    const interval = setInterval(() => {
      timeRef.current += 100;

      while (
        commandIndexRef.current < TERMINAL_COMMANDS.length &&
        TERMINAL_COMMANDS[commandIndexRef.current].delay <= timeRef.current
      ) {
        const cmd = TERMINAL_COMMANDS[commandIndexRef.current];
        setLines((prev) => {
          const next = [...prev, cmd.text];
          return next.slice(-10);
        });
        commandIndexRef.current++;
      }

      if (commandIndexRef.current >= TERMINAL_COMMANDS.length) {
        const lastDelay = TERMINAL_COMMANDS[TERMINAL_COMMANDS.length - 1].delay;
        if (timeRef.current > lastDelay + 2000) {
          timeRef.current = 0;
          commandIndexRef.current = 0;
          setLines([]);
        }
      }
    }, 100);

    return () => clearInterval(interval);
  }, [overrideLines]);

  const displayLines = overrideLines ?? lines;
  const primary = theme === "glitch-terminal" ? "#00ff41" : "#00e5ff";

  return (
    <group>
      {displayLines.map((line, i) => (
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
                : line.includes("\u2714") || line.includes("PASS")
                  ? "#4ade80"
                  : "#a0a0b0"
          }
        >
          {line}
        </Text>
      ))}
    </group>
  );
}

function Monitor({
  mouse,
  theme,
  overrideLines,
}: {
  mouse: { current: { x: number; y: number } };
  theme: Theme;
  overrideLines: string[] | null;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current || !mouse.current) return;
    const targetRotY = mouse.current.x * 0.15;
    const targetRotX = -mouse.current.y * 0.1;
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.05;
  });

  const primary = theme === "glitch-terminal" ? "#00ff41" : "#00e5ff";

  const screenMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: theme === "glitch-terminal" ? "#0a0a0a" : "#0a0a1a",
        emissive: theme === "glitch-terminal" ? "#001a00" : "#001a22",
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
        {/* Monitor frame */}
        <RoundedBox args={[3.2, 2.2, 0.15]} radius={0.08} smoothness={4}>
          <primitive object={frameMaterial} attach="material" />
        </RoundedBox>

        {/* Screen */}
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[2.9, 1.9]} />
          <primitive object={screenMaterial} attach="material" />
        </mesh>

        {/* Screen border glow */}
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[3.0, 2.0]} />
          <meshBasicMaterial color={primary} transparent opacity={0.03} />
        </mesh>

        {/* Terminal text */}
        <group position={[0, 0, 0.07]}>
          <TerminalScreen theme={theme} overrideLines={overrideLines} />
        </group>

        {/* Stand */}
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
  const [showSwitchPrompt, setShowSwitchPrompt] = useState(false);
  const [isRebooting, setIsRebooting] = useState(false);
  const [rebootLines, setRebootLines] = useState<string[] | null>(null);
  const promptTimerRef = useRef<ReturnType<typeof setInterval>>(undefined);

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

  // Show switch-theme prompt periodically after command cycles
  useEffect(() => {
    if (isRebooting) return;

    const lastDelay = TERMINAL_COMMANDS[TERMINAL_COMMANDS.length - 1].delay;
    const cycleLength = lastDelay + 2000; // full cycle duration

    // Show prompt near the end of each cycle
    const showPrompt = () => {
      setShowSwitchPrompt(true);
      // Hide after the cycle resets
      setTimeout(() => setShowSwitchPrompt(false), 1800);
    };

    // Start showing after first cycle
    const initialTimer = setTimeout(showPrompt, lastDelay + 500);
    promptTimerRef.current = setInterval(showPrompt, cycleLength);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(promptTimerRef.current);
    };
  }, [isRebooting]);

  const handleSwitchTheme = useCallback(() => {
    setShowSwitchPrompt(false);
    clearInterval(promptTimerRef.current);

    const targetTheme: Theme = theme === "cyber-noir" ? "glitch-terminal" : "cyber-noir";

    // Show reboot sequence in the terminal
    const sequence = [
      { text: "$ switch-theme", delay: 0 },
      { text: "> shutting down...", delay: 300 },
      { text: "> clearing framebuffer...", delay: 600 },
      { text: `> loading theme: ${targetTheme}`, delay: 900 },
      { text: "> rebooting...", delay: 1100 },
    ];

    setRebootLines(["$ switch-theme"]);

    sequence.slice(1).forEach(({ text, delay }) => {
      setTimeout(() => {
        setRebootLines((prev) => [...(prev ?? []), text]);
      }, delay);
    });

    // Trigger overlay and switch theme
    setTimeout(() => {
      setIsRebooting(true);
      setTheme(targetTheme);
    }, 1200);
  }, [theme, setTheme]);

  const handleRebootComplete = useCallback(() => {
    setIsRebooting(false);
    setRebootLines(null);
  }, []);

  const primary = theme === "glitch-terminal" ? "#00ff41" : "#00e5ff";
  const accent = theme === "glitch-terminal" ? "#ff00ff" : "#a855f7";

  return (
    <div className="relative w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        className="cursor-none"
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[2, 2, 4]} intensity={0.8} color={primary} />
        <pointLight position={[-2, -1, 3]} intensity={0.4} color={accent} />
        <Monitor mouse={mouseRef} theme={theme} overrideLines={rebootLines} />
      </Canvas>

      {/* Switch theme prompt - HTML overlay */}
      {showSwitchPrompt && !isRebooting && (
        <button
          onClick={handleSwitchTheme}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs px-4 py-2 rounded border cursor-none transition-all duration-300 hover:scale-105 backdrop-blur-sm"
          style={{
            color: primary,
            borderColor: `color-mix(in srgb, ${primary} 40%, transparent)`,
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            textShadow: `0 0 8px ${primary}`,
          }}
        >
          $ switch-theme <span style={{ opacity: 0.5 }}>[click to run]</span>
        </button>
      )}

      <ThemeRebootOverlay isRebooting={isRebooting} onComplete={handleRebootComplete} />
    </div>
  );
}
