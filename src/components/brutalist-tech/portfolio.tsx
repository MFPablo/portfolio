"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { PROJECTS } from "@/lib/constants";

export function Portfolio() {
  const t = useTranslations("portfolio");

  return (
    <section id="portfolio" className="bg-black text-white py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-4xl sm:text-5xl md:text-7xl uppercase tracking-[0.15em] mb-8 sm:mb-16 overflow-hidden"
          style={{ fontFamily: "var(--font-anton), sans-serif" }}
        >
          {t("title")}
        </h2>

        <div className="space-y-6 sm:space-y-8">
          {PROJECTS.map((project, i) => (
            <motion.a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative cursor-none border-4 border-transparent hover:border-[#ff0000]"
              style={{ transition: "none" }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="relative aspect-video w-full">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 90vw"
                />
              </div>
              <div
                className="absolute inset-0 flex items-end p-4 sm:p-8"
                style={{ mixBlendMode: "difference" }}
              >
                <h3
                  className="text-4xl sm:text-6xl md:text-8xl uppercase tracking-[0.1em] text-white leading-none"
                  style={{ fontFamily: "var(--font-anton), sans-serif" }}
                >
                  {project.name}
                </h3>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
