"use client";

import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { motion, AnimatePresence } from "framer-motion";

const sections = [
  { id: "hero", key: "home" },
  { id: "services", key: "services" },
  { id: "tech-stack", key: "techStack" },
  { id: "portfolio", key: "portfolio" },
  { id: "contact", key: "contact" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const scrollDirection = useScrollDirection();
  const pathname = usePathname();
  const router = useRouter();

  const currentLocale = pathname.startsWith("/en") ? "en" : "es";
  const otherLocale = currentLocale === "es" ? "en" : "es";

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {scrollDirection === "up" && (
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          exit={{ y: -100 }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 sm:px-6 py-3 backdrop-blur-md"
          style={{
            backgroundColor: "rgba(26, 16, 40, 0.85)",
            borderBottom: "1px solid rgba(255, 107, 157, 0.2)",
          }}
        >
          {/* Script signature */}
          <span
            className="text-lg sm:text-xl text-[#FF6B9D] shrink-0 cursor-none rc-neon-pink"
            style={{ fontFamily: "var(--font-righteous), sans-serif" }}
            onClick={() => scrollTo("hero")}
          >
            Pablo
          </span>

          <div className="flex items-center gap-3 sm:gap-5 overflow-x-auto scrollbar-hide ml-4">
            {sections.map(({ id, key }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="font-mono text-xs sm:text-sm cursor-none whitespace-nowrap transition-colors"
                style={{ color: "rgba(255, 240, 245, 0.5)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#FF6B9D";
                  e.currentTarget.style.textShadow = "0 0 8px rgba(255, 107, 157, 0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "rgba(255, 240, 245, 0.5)";
                  e.currentTarget.style.textShadow = "none";
                }}
              >
                {t(key)}
              </button>
            ))}
          </div>

          <button
            onClick={() => router.push(`/${otherLocale}`)}
            className="font-mono text-xs sm:text-sm text-[#7DF9FF] cursor-none ml-2 shrink-0"
            style={{ textShadow: "0 0 8px rgba(125, 249, 255, 0.4)" }}
          >
            {otherLocale.toUpperCase()}
          </button>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
