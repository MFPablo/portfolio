"use client";

import dynamic from "next/dynamic";
import "@/app/retro-citypop.css";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Services } from "./services";
import { TechStack } from "./tech-stack";
import { Portfolio } from "./portfolio";
import { Contact } from "./contact";
import { PerspectiveGrid } from "./perspective-grid";

const KatakanaParticles = dynamic(() => import("./katakana-particles").then((m) => m.KatakanaParticles), { ssr: false });
const CustomCursor = dynamic(() => import("./custom-cursor").then((m) => m.CustomCursor), { ssr: false });

export function RetroCitypopPage() {
  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(180deg, #0F1A2E 0%, #162035 100%)",
        color: "#F0E6D8",
      }}
    >
      <CustomCursor />
      <PerspectiveGrid />
      <KatakanaParticles />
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
