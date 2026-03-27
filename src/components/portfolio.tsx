"use client";

import { useRef, useMemo, Suspense } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Text, RoundedBox, Float } from "@react-three/drei";
import * as THREE from "three";
import { PROJECTS } from "@/lib/constants";

function ProjectCard({
  name,
  url,
  image,
  index,
  total,
}: {
  name: string;
  url: string;
  image: string;
  index: number;
  total: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const texture = useLoader(THREE.TextureLoader, image);
  const angle = (index / total) * Math.PI * 2;
  const radius = 3;

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime() * 0.15;
    const currentAngle = angle + t;
    groupRef.current.position.x = Math.cos(currentAngle) * radius;
    groupRef.current.position.z = Math.sin(currentAngle) * radius;
    groupRef.current.position.y = Math.sin(currentAngle * 2) * 0.3;
    groupRef.current.lookAt(0, 0, 0);
    groupRef.current.rotateY(Math.PI);
  });

  const handleClick = () => {
    window.open(url, "_blank");
  };

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1a1a2e",
        metalness: 0.5,
        roughness: 0.3,
      }),
    []
  );

  return (
    <Float speed={1} rotationIntensity={0.05} floatIntensity={0.1}>
      <group ref={groupRef} onClick={handleClick}>
        <RoundedBox args={[2, 1.3, 0.08]} radius={0.05} smoothness={4}>
          <primitive object={material} attach="material" />
        </RoundedBox>

        {/* Screen with screenshot texture */}
        <mesh position={[0, 0.1, 0.045]}>
          <planeGeometry args={[1.7, 0.9]} />
          <meshBasicMaterial map={texture} />
        </mesh>

        <Text
          position={[0, -0.45, 0.05]}
          fontSize={0.1}
          color="#00e5ff"
          anchorY="middle"
          font="/fonts/JetBrainsMono-Regular.ttf"
        >
          {name}
        </Text>
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 3, 0]} intensity={0.6} color="#00e5ff" />
      <pointLight position={[0, -3, 0]} intensity={0.3} color="#a855f7" />
      {PROJECTS.map((project, i) => (
        <ProjectCard
          key={project.name}
          name={project.name}
          url={project.url}
          image={project.image}
          index={i}
          total={PROJECTS.length}
        />
      ))}
    </>
  );
}

export function Portfolio() {
  const t = useTranslations("portfolio");

  return (
    <section id="portfolio" className="py-32 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-display text-4xl md:text-5xl font-bold glow-text mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="hidden md:block h-[500px] md:h-[600px] cursor-none">
          <Canvas camera={{ position: [0, 1.5, 6], fov: 50 }}>
            <Suspense fallback={null}>
              <Scene />
            </Suspense>
          </Canvas>
        </div>

        {/* Mobile fallback */}
        <div className="md:hidden mt-8 flex flex-col gap-4">
          {PROJECTS.map((project, i) => (
            <motion.a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-border rounded-lg p-4 bg-white/[0.02] font-mono text-sm text-cyber-cyan cursor-none"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {project.name}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
