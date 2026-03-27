"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { CONTACT } from "@/lib/constants";

const CONTACT_ENTRIES = [
  { key: "whatsapp", value: CONTACT.whatsapp.replace("https://wa.me/", "+"), href: CONTACT.whatsapp, label: "WhatsApp" },
  { key: "email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, label: "Email" },
  { key: "github", value: "mfpablo", href: CONTACT.github, label: "GitHub" },
];

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="py-16 sm:py-32 px-4 sm:px-6 md:px-16 lg:px-24">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold text-[#00ff41] gt-glitch-text mb-8 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>

        <motion.div
          className="font-mono text-sm sm:text-base"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="text-[#00ff41]/50 mb-4">$ cat contact.json</div>

          <div className="text-[#00ff41]">
            <div className="text-[#00ff41]/60">{"{"}</div>

            {CONTACT_ENTRIES.map((entry, i) => (
              <div key={entry.key} className="pl-4 sm:pl-8 py-1">
                <span className="text-[#ff00ff]">&quot;{entry.key}&quot;</span>
                <span className="text-[#00ff41]/40">: </span>
                <a
                  href={entry.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00ff41] hover:text-white hover:drop-shadow-[0_0_8px_rgba(0,255,65,0.8)] transition-all cursor-none"
                >
                  &quot;{entry.value}&quot;
                </a>
                {i < CONTACT_ENTRIES.length - 1 && <span className="text-[#00ff41]/40">,</span>}
              </div>
            ))}

            <div className="text-[#00ff41]/60">{"}"}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
