"use client";

import dynamic from "next/dynamic";

const Terminal3D = dynamic(
  () => import("@/components/shared/terminal-3d").then((m) => m.Terminal3D),
  { ssr: false }
);

export function GlitchTerminalPage() {
  return (
    <div className="min-h-screen bg-black text-[#00ff41] font-mono flex flex-col items-center justify-center gap-8 px-4">
      <h1 className="text-2xl">root@pablo:~$ echo &quot;coming soon&quot;</h1>
      <div className="w-full max-w-3xl h-[400px]">
        <Terminal3D colors={{
          primary: "#00ff41",
          accent: "#ff00ff",
          screenColor: "#0a0a0a",
          screenEmissive: "#001a00",
        }} />
      </div>
    </div>
  );
}
