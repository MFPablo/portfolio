import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("hero");

  return (
    <main className="min-h-screen flex items-center justify-center">
      <h1 className="font-display text-6xl font-bold shimmer-text">
        {t("name")}
      </h1>
    </main>
  );
}
