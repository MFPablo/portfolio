"use client";

import { useTheme } from "@/context/theme-context";
import { CyberNoirPage } from "@/components/cyber-noir/page";
import { GlitchTerminalPage } from "@/components/glitch-terminal/page";
import { BrutalistTechPage } from "@/components/brutalist-tech/page";

export default function Home() {
  const { theme } = useTheme();

  switch (theme) {
    case "glitch-terminal":
      return <GlitchTerminalPage />;
    case "brutalist-tech":
      return <BrutalistTechPage />;
    case "cyber-noir":
    default:
      return <CyberNoirPage />;
  }
}
