"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { CONTACT } from "@/lib/constants";

const LINKS = [
  { label: "WHATSAPP", href: CONTACT.whatsapp },
  { label: "EMAIL", href: `mailto:${CONTACT.email}` },
  { label: "GITHUB", href: CONTACT.github },
];

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="bg-white text-black py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-4xl sm:text-5xl md:text-7xl uppercase tracking-[0.15em] mb-8 sm:mb-16 overflow-hidden"
          style={{ fontFamily: "var(--font-anton), sans-serif" }}
        >
          {t("title")}
        </h2>

        <div>
          {LINKS.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 sm:py-6 border-b-[3px] border-black cursor-none hover:bg-[#ff0000] hover:text-white hover:border-[#ff0000]"
              style={{
                fontFamily: "var(--font-anton), sans-serif",
                transition: "none",
              }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="text-3xl sm:text-5xl md:text-6xl uppercase tracking-[0.15em]">
                {link.label}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
