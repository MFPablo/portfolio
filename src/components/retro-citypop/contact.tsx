"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { CONTACT } from "@/lib/constants";

const LINKS = [
  { label: "WhatsApp", href: CONTACT.whatsapp, neonClass: "rc-neon-pink" },
  { label: "Email", href: `mailto:${CONTACT.email}`, neonClass: "rc-neon-cyan" },
  { label: "GitHub", href: CONTACT.github, neonClass: "rc-neon-violet" },
];

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl mb-4 rc-neon-pink text-[#E8788A]"
          style={{ fontFamily: "var(--font-righteous), sans-serif" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <motion.p
          className="font-mono text-sm sm:text-base text-[#2D2B55]/50 mb-10 sm:mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {t("subtitle")}
        </motion.p>

        <div className="flex flex-col items-center gap-8 sm:gap-12">
          {LINKS.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-2xl sm:text-4xl md:text-5xl cursor-none rc-neon-flicker ${link.neonClass}`}
              style={{ fontFamily: "var(--font-righteous), sans-serif" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              {link.label}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
