"use client";

import { useTranslations } from "next-intl";
import { TECH_NODES } from "@/lib/constants";

const ROW_1 = TECH_NODES.filter((_, i) => i % 2 === 0);
const ROW_2 = TECH_NODES.filter((_, i) => i % 2 === 1);

function MarqueeRow({ techs, direction }: { techs: typeof TECH_NODES; direction: "left" | "right" }) {
  const animClass = direction === "left" ? "bt-marquee-left" : "bt-marquee-right";
  const items = [...techs, ...techs];

  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div className={`inline-flex ${animClass}`}>
        {items.map((node, i) => (
          <span
            key={`${node.name}-${i}`}
            className="inline-block px-4 sm:px-6 md:px-8 text-3xl sm:text-5xl md:text-7xl uppercase tracking-[0.1em]"
            style={{
              fontFamily: "var(--font-anton), sans-serif",
              color: i % 3 === 0 ? "#ff0000" : "#000000",
            }}
          >
            {node.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TechStack() {
  const t = useTranslations("techStack");

  return (
    <section id="tech-stack" className="bg-white text-black py-16 sm:py-24">
      <div className="mb-8 sm:mb-12 px-4 sm:px-6 md:px-16 lg:px-24">
        <h2
          className="text-4xl sm:text-5xl md:text-7xl uppercase tracking-[0.15em] overflow-hidden"
          style={{ fontFamily: "var(--font-anton), sans-serif" }}
        >
          {t("title")}
        </h2>
      </div>
      <div className="border-y-4 border-black py-6 sm:py-8 space-y-4 sm:space-y-6 overflow-hidden">
        <MarqueeRow techs={ROW_1} direction="left" />
        <MarqueeRow techs={ROW_2} direction="right" />
      </div>
    </section>
  );
}
