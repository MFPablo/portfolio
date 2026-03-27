"use client";

import dynamic from "next/dynamic";

export const Particles = dynamic(
  () => import("@/components/particles").then((m) => m.Particles),
  { ssr: false }
);

export const CustomCursor = dynamic(
  () => import("@/components/custom-cursor").then((m) => m.CustomCursor),
  { ssr: false }
);
