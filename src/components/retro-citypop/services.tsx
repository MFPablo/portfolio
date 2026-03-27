"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";

const ICONS: Record<string, React.ReactNode> = {
  code: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  test: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
    </svg>
  ),
  api: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
  infra: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="3" width="20" height="6" rx="1" />
      <rect x="2" y="15" width="20" height="6" rx="1" />
      <path d="M6 6h.01M6 18h.01" />
    </svg>
  ),
};

export function Services() {
  const t = useTranslations("services");

  return (
    <section id="services" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl rc-chrome-text mb-8 sm:mb-16"
          style={{ fontFamily: "var(--font-righteous), sans-serif" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.key}
              className="rc-glow-border rounded-lg p-5 sm:p-8 backdrop-blur-sm cursor-none"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.5)",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="mb-4 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(232, 184, 122, 0.15)", color: "#E8B87A", boxShadow: "0 0 15px rgba(232, 184, 122, 0.3)" }}>
                {ICONS[service.icon]}
              </div>
              <h3
                className="text-xl rc-chrome-text mb-3"
                style={{ fontFamily: "var(--font-righteous), sans-serif" }}
              >
                {t(`${service.key}.title`)}
              </h3>
              <p className="font-mono text-sm leading-relaxed text-[#3D2F2F]/50">
                {t(`${service.key}.description`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
