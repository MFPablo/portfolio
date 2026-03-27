"use client";

import { useTheme } from "@/context/theme-context";
import { CyberNoirPage } from "@/components/cyber-noir/page";
import { GlitchTerminalPage } from "@/components/glitch-terminal/page";
import { BrutalistTechPage } from "@/components/brutalist-tech/page";
import { RetroCitypopPage } from "@/components/retro-citypop/page";

export default function Home() {
  const { theme } = useTheme();

  switch (theme) {
    case "glitch-terminal":
      return <GlitchTerminalPage />;
    case "brutalist-tech":
      return <BrutalistTechPage />;
    case "retro-citypop":
      return <RetroCitypopPage />;
    case "cyber-noir":
    default:
      return <CyberNoirPage />;
  }
}
