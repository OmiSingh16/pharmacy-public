"use client";

import { useLocale, useTranslations } from "next-intl";

export function LanguageSwitcher({ variant = "public" }: { variant?: "public" }) {
  const locale = useLocale();
  const t = useTranslations("common");

  function switchTo(next: "en" | "hi") {
    if (next === locale) return;
    const currentPath = window.location.pathname;
    const pathWithoutLocale = currentPath.replace(/^\/(en|hi)(?=\/|$)/, "") || "/";
    const newPath = `/${next}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`;
    window.location.href = newPath + window.location.search;
  }

  return (
    <div
      role="group"
      aria-label={`${t("language")} / भाषा`}
      className="inline-flex items-center rounded-lg border border-white/30 p-[2px] h-9"
    >
      {(["en", "hi"] as const).map((code) => {
        const selected = locale === code;
        return (
          <button
            key={code}
            onClick={() => switchTo(code)}
            aria-pressed={selected}
            lang={code === "hi" ? "hi-IN" : "en-IN"}
            className={`px-3 h-[32px] rounded-md text-[13px] font-medium transition-colors ${
              selected
                ? "bg-lime-300 text-green-900"
                : "text-white hover:bg-white/10"
            }`}
          >
            {code === "en" ? "English" : "हिंदी"}
          </button>
        );
      })}
    </div>
  );
}