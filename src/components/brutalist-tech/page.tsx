"use client";

import dynamic from "next/dynamic";
import "@/app/brutalist-tech.css";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Services } from "./services";
import { TechStack } from "./tech-stack";
import { Portfolio } from "./portfolio";
import { Contact } from "./contact";

const CustomCursor = dynamic(() => import("./custom-cursor").then((m) => m.CustomCursor), { ssr: false });

export function BrutalistTechPage() {
  return (
    <div className="min-h-screen bt-no-radius bt-instant">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <TechStack />
        <Portfolio />
        <Contact />
      </main>
    </div>
  );
}
