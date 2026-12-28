"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./language-switcher";

type Props = {
  storeName?: string;
  phone?: string | null;
};

export function Header({ storeName = "Pharmacy", phone }: Props) {
  const t = useTranslations("common");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = [
    { href: "/", label: t("home") },
    { href: "/about", label: t("about") },
    { href: "/licence", label: t("licence") },
    { href: "/pharmacist", label: t("pharmacist") },
    { href: "/medicines", label: t("medicines") },
    { href: "/contact", label: t("contact") },
  ];

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <>
      <header
        className="sticky top-0 z-40 w-full"
        style={{ background: "var(--color-deep)" }}
      >
        <div className="w-full px-[6%] h-14 md:h-[72px] flex items-center justify-between gap-4 text-white">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div
              className="w-8 h-8 rounded-[9px] flex items-center justify-center font-bold text-[20px]"
              style={{ background: "var(--color-lime)", color: "var(--color-dark)" }}
            >
              +
            </div>
            <span className="text-[15px] md:text-[16px] font-semibold truncate max-w-[200px]">
              {storeName}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((n) => {
              const active = isActive(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`px-4 py-2 rounded-lg text-[14px] font-medium transition-colors ${
                    active
                      ? "bg-lime-300 text-green-900"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
            <div className="ml-2">
              <LanguageSwitcher variant="public" />
            </div>
          </nav>

          {/* Mobile: only language switcher — no hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher variant="public" />
          </div>
        </div>
      </header>

      {/* Mobile menu sheet — sirf tab jab menuOpen ho (currently unused, but kept for future) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMenuOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-[280px] bg-white shadow-xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="font-semibold text-text-primary">{t("appName")}</span>
              <button onClick={() => setMenuOpen(false)} className="p-2">
                <X size={20} />
              </button>
            </div>
            <nav className="flex-1 overflow-auto p-2">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 h-12 leading-[48px] text-[15px] text-text-primary hover:bg-surface-muted rounded-md"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}