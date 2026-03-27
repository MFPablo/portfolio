"use client";

import dynamic from "next/dynamic";

const Terminal3D = dynamic(
  () => import("@/components/shared/terminal-3d").then((m) => m.Terminal3D),
  { ssr: false }
);

export function BrutalistTechPage() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center gap-8 px-4"
      style={{ fontFamily: "var(--font-anton), sans-serif" }}
    >
      <h1 className="text-6xl uppercase tracking-[0.2em]">COMING SOON</h1>
      <div className="w-full max-w-3xl h-[400px] border-4 border-black">
        <Terminal3D colors={{
          primary: "#ff0000",
          accent: "#0000ff",
          screenColor: "#1a1a1a",
          screenEmissive: "#1a0000",
        }} />
      </div>
    </div>
  );
}
