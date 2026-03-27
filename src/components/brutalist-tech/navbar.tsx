"use client";

import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

const sections = [
  { id: "hero", key: "home" },
  { id: "services", key: "services" },
  { id: "tech-stack", key: "techStack" },
  { id: "portfolio", key: "portfolio" },
  { id: "contact", key: "contact" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();

  const currentLocale = pathname.startsWith("/en") ? "en" : "es";
  const otherLocale = currentLocale === "es" ? "en" : "es";

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 sm:px-6 py-3 bg-white border-b-[3px] border-black"
      style={{ fontFamily: "var(--font-anton), sans-serif" }}
    >
      <div className="flex items-center gap-0 overflow-x-auto scrollbar-hide">
        {sections.map(({ id, key }, i) => (
          <span key={id} className="flex items-center">
            {i > 0 && <span className="text-black/30 mx-1 sm:mx-2 text-sm">|</span>}
            <button
              onClick={() => scrollTo(id)}
              className="uppercase text-xs sm:text-sm tracking-[0.15em] text-black cursor-none whitespace-nowrap px-1 sm:px-2 py-1 hover:bg-[#ff0000] hover:text-white"
              style={{ transition: "none" }}
            >
              {t(key)}
            </button>
          </span>
        ))}
      </div>

      <button
        onClick={() => router.push(`/${otherLocale}`)}
        className="w-8 h-8 bg-[#ff0000] text-white flex items-center justify-center cursor-none uppercase text-xs font-mono shrink-0 hover:bg-black"
        style={{ transition: "none" }}
      >
        {otherLocale.toUpperCase()}
      </button>
    </nav>
  );
}
