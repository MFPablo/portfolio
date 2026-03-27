"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Text, Float } from "@react-three/drei";
import * as THREE from "three";
import { TERMINAL_COMMANDS } from "@/lib/constants";

function TerminalScreen() {
  const [lines, setLines] = useState<string[]>([]);
  const timeRef = useRef(0);
  const commandIndexRef = useRef(0);

  useEffect(() => {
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
  }, []);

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
              ? "#00e5ff"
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

function Monitor({ mouse }: { mouse: { current: { x: number; y: number } } }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current || !mouse.current) return;
    const targetRotY = mouse.current.x * 0.15;
    const targetRotX = -mouse.current.y * 0.1;
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.05;
  });

  const screenMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0a0a1a",
        emissive: "#001a22",
        emissiveIntensity: 0.5,
      }),
    []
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
          <meshBasicMaterial color="#00e5ff" transparent opacity={0.03} />
        </mesh>

        {/* Terminal text */}
        <group position={[0, 0, 0.07]}>
          <TerminalScreen />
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
  const mouseRef = useRef({ x: 0, y: 0 });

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

  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 50 }}
      className="cursor-none"
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[2, 2, 4]} intensity={0.8} color="#00e5ff" />
      <pointLight position={[-2, -1, 3]} intensity={0.4} color="#a855f7" />
      <Monitor mouse={mouseRef} />
    </Canvas>
  );
}
