"use client";

import dynamic from "next/dynamic";
import "@/app/retro-citypop.css";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Services } from "./services";
import { TechStack } from "./tech-stack";
import { Portfolio } from "./portfolio";
import { Contact } from "./contact";
import { ScrollCar } from "./scroll-car";

const KatakanaParticles = dynamic(() => import("./katakana-particles").then((m) => m.KatakanaParticles), { ssr: false });
const CustomCursor = dynamic(() => import("./custom-cursor").then((m) => m.CustomCursor), { ssr: false });

export function RetroCitypopPage() {
  return (
    <div
      className="min-h-screen relative"
      style={{
        background: "linear-gradient(180deg, #4A2080 0%, #8B3A8F 25%, #C45C7C 50%, #D4836B 75%, #8B3A3A 100%)",
        color: "#FFF0F5",
      }}
    >
      <CustomCursor />
      <KatakanaParticles />
      <Navbar />

      {/* Road — fixed at bottom, terracotta like the reference image */}
      <div className="fixed bottom-0 left-0 right-0 z-20 pointer-events-none">
        {/* Sidewalk/curb edge — lighter strip */}
        <div className="h-[4px]" style={{ backgroundColor: "#9B5A4A" }} />
        {/* Road surface — warm terracotta matching the reference */}
        <div
          className="h-[82px] relative"
          style={{
            background: "linear-gradient(180deg, #8B4A3A 0%, #7A3F32 50%, #6B352A 100%)",
          }}
        >
          {/* Center dashed line */}
          <div
            className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[2px]"
            style={{
              backgroundImage: "repeating-linear-gradient(90deg, rgba(212,160,58,0.5) 0px, rgba(212,160,58,0.5) 20px, transparent 20px, transparent 40px)",
              animation: "rc-road-dash 1.5s linear infinite",
            }}
          />
        </div>
      </div>

      <ScrollCar />

      <main className="relative z-[1] pb-[100px]">
        <Hero />
        <Services />
        <TechStack />
        <Portfolio />
        <Contact />
      </main>
    </div>
  );
}
