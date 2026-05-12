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
    <section
      id="hero"
      className="bg-white text-black min-h-screen flex items-center overflow-hidden pt-16"
    >
      <div className="w-full px-4 sm:px-6 md:px-16 lg:px-24 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="border-l-8 border-black pl-4 sm:pl-6">
            <h1
              className="text-[18vw] sm:text-[14vw] md:text-[9vw] lg:text-[7.5vw] leading-[0.82] uppercase tracking-tight"
              style={{ fontFamily: "var(--font-anton), sans-serif" }}
            >
              {t("name").split(" ").map((word, i) => (
                <span key={i} className="block">
                  {word}
                </span>
              ))}
            </h1>
            <p className="font-mono text-xs sm:text-sm mt-4 uppercase tracking-wider text-black/70">
              {roles.join(" / ")}
            </p>
          </div>

          <div className="relative h-[280px] sm:h-[360px] md:h-[420px] lg:h-[480px] border-4 border-black bg-black overflow-hidden">
            <div
              aria-hidden
              className="absolute top-0 left-0 right-0 h-7 border-b-4 border-black bg-white flex items-center px-3 font-mono text-[10px] uppercase tracking-widest z-10"
            >
              <span className="flex gap-1.5">
                <span className="w-3 h-3 border-2 border-black bg-white" />
                <span className="w-3 h-3 border-2 border-black bg-white" />
                <span className="w-3 h-3 border-2 border-black bg-white" />
              </span>
              <span className="ml-3 text-black/80">/dev/term</span>
            </div>
            <div className="absolute inset-0 pt-7">
              <Terminal3D
                hideFrame
                colors={{
                  primary: "#ffffff",
                  accent: "#ff0000",
                  screenColor: "#000000",
                  screenEmissive: "#000000",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
