"use client";

import dynamic from "next/dynamic";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Services } from "./services";
import { TechStack } from "./tech-stack";
import { Portfolio } from "./portfolio";
import { Contact } from "./contact";

const Particles = dynamic(() => import("./particles").then((m) => m.Particles), { ssr: false });
const CustomCursor = dynamic(() => import("./custom-cursor").then((m) => m.CustomCursor), { ssr: false });

export function CyberNoirPage() {
  return (
    <>
      <CustomCursor />
      <Particles count={25} />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <TechStack />
        <Portfolio />
        <Contact />
      </main>
    </>
  );
}
