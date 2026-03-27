"use client";

import dynamic from "next/dynamic";
import "@/app/glitch-terminal.css";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Services } from "./services";
import { TechStack } from "./tech-stack";
import { Portfolio } from "./portfolio";
import { Contact } from "./contact";

const MatrixRain = dynamic(() => import("./matrix-rain").then((m) => m.MatrixRain), { ssr: false });
const CustomCursor = dynamic(() => import("./custom-cursor").then((m) => m.CustomCursor), { ssr: false });

export function GlitchTerminalPage() {
  return (
    <div className="min-h-screen bg-black text-[#00ff41] font-mono">
      <CustomCursor />
      <MatrixRain />
      <div className="gt-scanlines" />
      <Navbar />
      <main className="relative z-[1]">
        <Hero />
        <Services />
        <TechStack />
        <Portfolio />
        <Contact />
      </main>
    </div>
  );
}
