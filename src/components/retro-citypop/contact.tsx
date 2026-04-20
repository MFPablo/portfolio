"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { CONTACT } from "@/lib/constants";

const LINKS = [
  { label: "WhatsApp", href: CONTACT.whatsapp, neonClass: "rc-neon-pink", color: "#FF6B9D" },
  { label: "Email", href: `mailto:${CONTACT.email}`, neonClass: "rc-neon-cyan", color: "#7DF9FF" },
  { label: "GitHub", href: CONTACT.github, neonClass: "rc-neon-violet", color: "#C77DFF" },
];

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-3xl mx-auto text-center">
        {/* Destination sign frame */}
        <motion.div
          className="inline-block px-8 py-4 mb-10 rounded-sm"
          style={{
            backgroundColor: "rgba(26, 16, 40, 0.7)",
            border: "2px solid #FF6B9D",
            boxShadow: "0 0 20px rgba(255, 107, 157, 0.3), 0 0 40px rgba(255, 107, 157, 0.15), inset 0 0 20px rgba(0, 0, 0, 0.3)",
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl rc-neon-pink text-[#FF6B9D]"
            style={{ fontFamily: "var(--font-righteous), sans-serif" }}
          >
            {t("title")}
          </h2>
        </motion.div>

        <motion.p
          className="font-mono text-sm sm:text-base mb-10 sm:mb-16"
          style={{ color: "rgba(255, 240, 245, 0.5)" }}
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
              style={{
                fontFamily: "var(--font-righteous), sans-serif",
                color: link.color,
              }}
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
