"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Text, Float } from "@react-three/drei";
import * as THREE from "three";
import { TERMINAL_COMMANDS } from "@/lib/constants";
import { useTheme, THEME_ORDER } from "@/context/theme-context";

type Phase = "boot" | "ready" | "reboot";

export interface TerminalThemeConfig {
  primary: string;
  accent: string;
  screenColor: string;
  screenEmissive: string;
}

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
  colors,
  lines,
  showCursor,
  cursorLineIndex,
  cursorCharOffset,
}: {
  colors: TerminalThemeConfig;
  lines: string[];
  showCursor: boolean;
  cursorLineIndex: number;
  cursorCharOffset: number;
}) {
  const { primary } = colors;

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
  colors,
  lines,
  showCursor,
  cursorLineIndex,
  cursorCharOffset,
  hideFrame,
}: {
  mouse: { current: { x: number; y: number } };
  colors: TerminalThemeConfig;
  lines: string[];
  showCursor: boolean;
  cursorLineIndex: number;
  cursorCharOffset: number;
  hideFrame?: boolean;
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

  const { primary, screenColor, screenEmissive } = colors;

  const screenMaterialRef = useRef<THREE.MeshStandardMaterial>(
    new THREE.MeshStandardMaterial({
      color: screenColor,
      emissive: screenEmissive,
      emissiveIntensity: 0.5,
    })
  );

  useEffect(() => {
    const mat = screenMaterialRef.current;
    mat.color.set(screenColor);
    mat.emissive.set(screenEmissive);
    mat.needsUpdate = true;
  }, [screenColor, screenEmissive]);

  useEffect(() => {
    return () => {
      screenMaterialRef.current.dispose();
    };
  }, []);

  const frameMaterialRef = useRef<THREE.MeshStandardMaterial>(
    new THREE.MeshStandardMaterial({
      color: "#1a1a2e",
      metalness: 0.8,
      roughness: 0.2,
    })
  );

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={groupRef}>
        {!hideFrame && (
          <>
            <RoundedBox args={[3.2, 2.2, 0.15]} radius={0.08} smoothness={4}>
              <primitive object={frameMaterialRef.current} attach="material" />
            </RoundedBox>

            <mesh position={[0, 0, 0.06]}>
              <planeGeometry args={[2.9, 1.9]} />
              <primitive object={screenMaterialRef.current} attach="material" />
            </mesh>

            <mesh position={[0, 0, 0.05]}>
              <planeGeometry args={[3.0, 2.0]} />
              <meshBasicMaterial color={primary} transparent opacity={0.03} />
            </mesh>
          </>
        )}

        <group position={[0, 0, hideFrame ? 0 : 0.07]}>
          <TerminalScreen
            colors={colors}
            lines={lines}
            showCursor={showCursor}
            cursorLineIndex={cursorLineIndex}
            cursorCharOffset={cursorCharOffset}
          />
        </group>

        {!hideFrame && (
          <>
            <mesh position={[0, -1.3, -0.1]}>
              <boxGeometry args={[0.3, 0.5, 0.1]} />
              <primitive object={frameMaterialRef.current} attach="material" />
            </mesh>
            <mesh position={[0, -1.55, 0]}>
              <boxGeometry args={[1, 0.05, 0.5]} />
              <primitive object={frameMaterialRef.current} attach="material" />
            </mesh>
          </>
        )}
      </group>
    </Float>
  );
}

export function Terminal3D({ colors, hideFrame }: { colors: TerminalThemeConfig; hideFrame?: boolean }) {
  const { theme, triggerReboot } = useTheme();
  const mouseRef = useRef({ x: 0, y: 0 });
  const [phase, setPhase] = useState<Phase>("boot");
  const [lines, setLines] = useState<string[]>([]);
  const rebootTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      rebootTimersRef.current.forEach(clearTimeout);
    };
  }, []);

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

    const currentIndex = THEME_ORDER.indexOf(theme);
    const targetTheme = THEME_ORDER[(currentIndex + 1) % THEME_ORDER.length];

    const sequence = [
      { text: "$ switch-theme", delay: 0 },
      { text: "> shutting down...", delay: 300 },
      { text: "> clearing framebuffer...", delay: 600 },
      { text: `> loading theme: ${targetTheme}`, delay: 900 },
      { text: "> rebooting...", delay: 1100 },
    ];

    setLines(["$ switch-theme"]);
    const timers: ReturnType<typeof setTimeout>[] = [];

    for (const step of sequence.slice(1)) {
      const t = setTimeout(() => {
        setLines((prev) => [...prev, step.text]);
      }, step.delay);
      timers.push(t);
    }

    // Trigger reboot via context
    triggerReboot(targetTheme);

    // Reset to boot phase after reboot completes
    const resetTimer = setTimeout(() => {
      setPhase("boot");
      setLines([]);
    }, 2700);
    timers.push(resetTimer);

    rebootTimersRef.current = timers;
  }, [phase, theme, triggerReboot]);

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

  // Click on terminal area to execute (only in ready phase)
  const handleClick = useCallback(() => {
    if (phase === "ready") {
      executeSwitch();
    }
  }, [phase, executeSwitch]);

  const { primary, accent } = colors;

  // Cursor position: end of the prompt line "$ switch-theme"
  const showCursor = phase === "ready";
  const cursorLineIndex = 0;
  const cursorCharOffset = "$ switch-theme".length;

  return (
    <div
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
          colors={colors}
          lines={lines}
          showCursor={showCursor}
          cursorLineIndex={cursorLineIndex}
          cursorCharOffset={cursorCharOffset}
          hideFrame={hideFrame}
        />
      </Canvas>

      {phase === "ready" && (
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] sm:text-xs cursor-none select-none transition-opacity duration-500"
          style={{ color: primary, opacity: 0.4 }}
        >
          press enter or click to run
        </div>
      )}
    </div>
  );
}
