"use client";

import { useRef, useState, useEffect, useCallback, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Text, Float } from "@react-three/drei";
import * as THREE from "three";
import { TERMINAL_COMMANDS } from "@/lib/constants";
import { useTheme, THEME_ORDER } from "@/context/theme-context";

type Phase = "boot" | "ready" | "reboot";

function buildRoundedRect(width: number, height: number, radius: number): THREE.Shape {
  const w = width / 2;
  const h = height / 2;
  const r = Math.min(radius, Math.min(w, h));
  const s = new THREE.Shape();
  s.moveTo(-w + r, -h);
  s.lineTo(w - r, -h);
  s.quadraticCurveTo(w, -h, w, -h + r);
  s.lineTo(w, h - r);
  s.quadraticCurveTo(w, h, w - r, h);
  s.lineTo(-w + r, h);
  s.quadraticCurveTo(-w, h, -w, h - r);
  s.lineTo(-w, -h + r);
  s.quadraticCurveTo(-w, -h, -w + r, -h);
  return s;
}

export interface TerminalThemeConfig {
  primary: string;
  accent: string;
  screenColor: string;
  screenEmissive: string;
  frameColor?: string;
  bezelEmissive?: string;
  bezelEmissiveIntensity?: number;
  haloOpacity?: number;
  screenEmissiveIntensity?: number;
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

  const LINE_HEIGHT = 0.14;
  const FONT_SIZE = 0.078;
  const START_X = -1.32;
  const START_Y = 0.78;
  const MAX_WIDTH = 2.5;
  const CHAR_ADVANCE = 0.047;

  return (
    <group>
      {lines.map((line, i) => (
        <Text
          key={`${i}-${line}`}
          position={[START_X, START_Y - i * LINE_HEIGHT, 0.52]}
          fontSize={FONT_SIZE}
          maxWidth={MAX_WIDTH}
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
          x={START_X + cursorCharOffset * CHAR_ADVANCE}
          y={START_Y - cursorLineIndex * LINE_HEIGHT - FONT_SIZE / 2}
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

  const {
    primary,
    accent,
    screenColor,
    screenEmissive,
    frameColor = "#1a1a2e",
    bezelEmissive,
    bezelEmissiveIntensity = 0,
    haloOpacity = 0,
    screenEmissiveIntensity = 0.5,
  } = colors;

  const screenShape = useMemo(() => buildRoundedRect(2.9, 1.9, 0.08), []);
  const overlayShape = useMemo(() => buildRoundedRect(3.0, 2.0, 0.09), []);

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={groupRef}>
        {!hideFrame && (
          <>
            {haloOpacity > 0 && (
              <mesh position={[0, 0, -0.15]}>
                <planeGeometry args={[4.0, 3.0]} />
                <meshBasicMaterial
                  color={primary}
                  transparent
                  opacity={haloOpacity}
                  blending={THREE.AdditiveBlending}
                  depthWrite={false}
                />
              </mesh>
            )}

            <RoundedBox
              args={[3.34, 2.34, 0.04]}
              radius={0.1}
              smoothness={4}
              position={[0, 0, -0.05]}
            >
              <meshBasicMaterial color={primary} transparent opacity={0.55} />
            </RoundedBox>

            <RoundedBox args={[3.2, 2.2, 0.15]} radius={0.08} smoothness={4}>
              <meshStandardMaterial
                color={frameColor}
                emissive={bezelEmissive ?? frameColor}
                emissiveIntensity={bezelEmissiveIntensity}
                metalness={0.8}
                roughness={0.25}
              />
            </RoundedBox>

            <mesh position={[0, 0, 0.06]}>
              <shapeGeometry args={[screenShape]} />
              <meshStandardMaterial
                color={screenColor}
                emissive={screenEmissive}
                emissiveIntensity={screenEmissiveIntensity}
              />
            </mesh>

            <mesh position={[0, 0, 0.055]}>
              <shapeGeometry args={[overlayShape]} />
              <meshBasicMaterial color={primary} transparent opacity={0.06} />
            </mesh>

            <mesh position={[0, 1.02, 0.075]}>
              <planeGeometry args={[2.9, 0.04]} />
              <meshBasicMaterial color={primary} transparent opacity={0.7} />
            </mesh>
            <mesh position={[0, -1.02, 0.075]}>
              <planeGeometry args={[2.9, 0.04]} />
              <meshBasicMaterial color={accent} transparent opacity={0.7} />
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
              <meshStandardMaterial color={frameColor} metalness={0.8} roughness={0.25} />
            </mesh>
            <mesh position={[0, -1.55, 0]}>
              <boxGeometry args={[1, 0.05, 0.5]} />
              <meshStandardMaterial color={frameColor} metalness={0.8} roughness={0.25} />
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
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          powerPreference: "high-performance",
          alpha: true,
          stencil: false,
          depth: true,
          preserveDrawingBuffer: false,
          failIfMajorPerformanceCaveat: false,
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          canvas.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
          });
        }}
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
