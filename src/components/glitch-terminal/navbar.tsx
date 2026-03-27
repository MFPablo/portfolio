"use client";

import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

const NAV_COMMANDS = [
  { section: "hero", command: "cd ~" },
  { section: "services", command: "cd /services" },
  { section: "tech-stack", command: "cd /stack" },
  { section: "portfolio", command: "cd /portfolio" },
  { section: "contact", command: "cd /contact" },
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
    <nav className="fixed top-0 left-0 right-0 z-40 flex items-center gap-2 px-4 sm:px-6 py-2 font-mono text-xs sm:text-sm border-b border-[#00ff41] gt-border-flicker overflow-x-auto scrollbar-hide">
      <span className="text-[#00ff41] shrink-0 hidden sm:inline">root@pablo:~$</span>
      <span className="text-[#00ff41] shrink-0 sm:hidden">$</span>

      {NAV_COMMANDS.map(({ section, command }) => (
        <button
          key={section}
          onClick={() => scrollTo(section)}
          className="text-[#00ff41] hover:text-[#ff00ff] transition-colors cursor-none whitespace-nowrap opacity-70 hover:opacity-100"
        >
          {command}
        </button>
      ))}

      <button
        onClick={() => router.push(`/${otherLocale}`)}
        className="ml-auto text-[#ff00ff] cursor-none shrink-0 hover:text-[#00ff41]"
      >
        [{otherLocale.toUpperCase()}]
      </button>
    </nav>
  );
}
