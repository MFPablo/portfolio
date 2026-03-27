"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";

const OFFSETS = [0, 20, -10, 30];

export function Services() {
  const t = useTranslations("services");

  return (
    <section id="services" className="bg-black text-white py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-4xl sm:text-5xl md:text-7xl uppercase tracking-[0.15em] mb-8 sm:mb-16 overflow-hidden"
          style={{ fontFamily: "var(--font-anton), sans-serif" }}
        >
          {t("title")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.key}
              className="border-[3px] border-white p-5 sm:p-8 cursor-none overflow-hidden group hover:bg-[#ff0000] hover:border-[#ff0000]"
              style={{
                transition: "none",
                transform: `translateY(${OFFSETS[i]}px)`,
                minHeight: i === 0 ? "220px" : i === 3 ? "240px" : "200px",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h3
                className="text-2xl sm:text-3xl md:text-4xl uppercase tracking-[0.15em] mb-3 overflow-hidden whitespace-nowrap"
                style={{ fontFamily: "var(--font-anton), sans-serif" }}
              >
                {t(`${service.key}.title`)}
              </h3>
              <p className="font-mono text-xs sm:text-sm text-white/70 group-hover:text-white/90" style={{ transition: "none" }}>
                {t(`${service.key}.description`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
