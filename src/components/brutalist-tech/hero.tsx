"use client";

import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";

const Terminal3D = dynamic(
  () => import("@/components/shared/terminal-3d").then((m) => m.Terminal3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center font-mono text-black/30">
        Loading...
      </div>
    ),
  }
);

export function Hero() {
  const t = useTranslations("hero");
  const roles = t.raw("roles") as string[];

  return (
    <section id="hero" className="bg-white text-black min-h-screen flex flex-col justify-center overflow-hidden pt-16">
      <div className="px-4 sm:px-6 md:px-16 lg:px-24 py-12 sm:py-20">
        <h1
          className="text-[15vw] sm:text-[12vw] md:text-[10vw] leading-[0.85] uppercase tracking-[0.1em] whitespace-nowrap"
          style={{ fontFamily: "var(--font-anton), sans-serif" }}
        >
          {t("name")}
        </h1>
        <p className="font-mono text-sm sm:text-base mt-4 text-black/60">
          {roles.join(" / ")}
        </p>
      </div>
      <div className="mx-4 sm:mx-6 md:mx-16 lg:mx-24 mb-8 border-4 border-black h-[300px] sm:h-[400px]">
        <Terminal3D
          colors={{
            primary: "#ff0000",
            accent: "#0000ff",
            screenColor: "#1a1a1a",
            screenEmissive: "#1a0000",
          }}
        />
      </div>
    </section>
  );
}
