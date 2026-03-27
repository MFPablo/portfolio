"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";

const PIDS = ["001", "002", "003", "004"];

export function Services() {
  const t = useTranslations("services");

  return (
    <section id="services" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold text-[#00ff41] gt-glitch-text mb-8 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <div className="space-y-0">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.key}
              className="py-6 border-b border-[#00ff41]/10 last:border-b-0"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="font-mono text-sm sm:text-base mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-[#ff00ff] gt-glitch-text">[PID {PIDS[i]}]</span>
                <span className="text-[#00ff41] gt-glitch-text">{service.key}</span>
                <span className="text-[#00ff41]/50">—</span>
                <span className="text-[#00ff41]">RUNNING</span>

                <motion.span
                  className="inline-block font-mono text-[#00ff41]"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <span className="text-[#00ff41]/30">{"[          ]"}</span>
                  <motion.span
                    className="absolute font-mono text-[#00ff41]"
                    style={{ marginLeft: "-11ch" }}
                    variants={{
                      hidden: { width: "0ch" },
                      visible: { width: "10ch" },
                    }}
                    transition={{ duration: 1.5, delay: i * 0.2, ease: "easeOut" }}
                  >
                    {"[██████████"}
                  </motion.span>
                </motion.span>
                <span className="text-[#00ff41]">100%</span>
              </div>

              <div className="font-mono text-sm pl-2 border-l border-[#00ff41]/20 ml-1">
                <div className="text-white mb-1">{t(`${service.key}.title`)}</div>
                <div className="text-[#00ff41]/60">
                  <span className="text-[#00ff41]/40">&gt;</span> {t(`${service.key}.description`)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
