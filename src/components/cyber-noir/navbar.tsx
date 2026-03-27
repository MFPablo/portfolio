"use client";

import { useTranslations } from "next-intl";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";

const sections = ["home", "services", "techStack", "portfolio", "contact"] as const;
const sectionIds = ["hero", "services", "tech-stack", "portfolio", "contact"] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const scrollDirection = useScrollDirection();
  const pathname = usePathname();
  const router = useRouter();

  const currentLocale = pathname.startsWith("/en") ? "en" : "es";
  const otherLocale = currentLocale === "es" ? "en" : "es";

  const handleLanguageToggle = () => {
    router.push(`/${otherLocale}`);
  };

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
          className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 backdrop-blur-md"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--theme-bg) 60%, transparent)',
            borderBottom: '1px solid color-mix(in srgb, var(--theme-text) 8%, transparent)',
          }}
        >
          <div className="flex gap-3 sm:gap-6 overflow-x-auto scrollbar-hide">
            {sections.map((section, i) => (
              <button
                key={section}
                onClick={() => scrollTo(sectionIds[i])}
                className="font-mono text-xs sm:text-sm transition-colors cursor-none whitespace-nowrap hover:opacity-100"
                style={{ color: 'var(--theme-text-muted)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--theme-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--theme-text-muted)'}
              >
                {t(section)}
              </button>
            ))}
          </div>

          <button
            onClick={handleLanguageToggle}
            className="font-mono text-xs sm:text-sm px-2 sm:px-3 py-1 glow-border rounded cursor-none ml-2 shrink-0"
            style={{ color: 'var(--theme-primary)' }}
          >
            {otherLocale.toUpperCase()}
          </button>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
