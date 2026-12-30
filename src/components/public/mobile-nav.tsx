"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Home, Info, Pill, Phone, MoreHorizontal,
  FileBadge, UserRound, X,
} from "lucide-react";
import { Link } from "@/i18n/navigation";

const PRIMARY = [
  { href: "/", key: "home", icon: Home },
  { href: "/licence", key: "licence", icon: FileBadge },
  { href: "/pharmacist", key: "pharmacist", icon: UserRound },
  { href: "/medicines", key: "medicines", icon: Pill },
  
] as const;

const MORE = [
  { href: "/about", key: "about", icon: Info },
  { href: "/contact", key: "contact", icon: Phone },
  { href: "/privacy", key: "privacy", icon: Info },
] as const;

export function MobileNav() {
  const t = useTranslations("common");
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/") return pathname === "/en" || pathname === "/hi" || pathname === "/";
    const cleanPath = pathname.replace(/^\/(en|hi)(?=\/|$)/, "") || "/";
    return cleanPath.startsWith(href);
  }

  return (
    <>
      {/* iPhone-style floating bottom nav */}
      <nav
  className="fixed bottom-4 left-4 right-4 z-40 md:hidden
             rounded-[28px] border border-white/10
             shadow-[0_8px_32px_rgba(2,50,52,0.35)]"
  style={{ background: "linear-gradient(135deg, #023234 0%, #0D2B23 100%)" }}
>
        <div className="grid grid-cols-5 h-[64px] px-2">
          {PRIMARY.map(({ href, key, icon: Icon }) => {
            const active = isActive(href);
            return (
              <Link
                key={key}
                href={href}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors ${
                  active ? "text-lime-300" : "text-white/60"
                }`}
              >
                <Icon size={20} />
                <span className="text-[10px] font-medium truncate max-w-[56px]">
                  {t(key)}
                </span>
              </Link>
            );
          })}
          <button
            onClick={() => setMoreOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5 text-white/60"
          >
            <MoreHorizontal size={20} />
            <span className="text-[10px] font-medium">{t("more")}</span>
          </button>
        </div>
      </nav>

      {/* More sheet */}
      {moreOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMoreOpen(false)}
          />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-4 pb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-text-primary">
                {t("more")}
              </h3>
              <button
                onClick={() => setMoreOpen(false)}
                className="p-1.5 rounded-lg hover:bg-surface-muted"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-1">
              {MORE.map(({ href, key, icon: Icon }) => (
                <Link
                  key={key}
                  href={href}
                  onClick={() => setMoreOpen(false)}
                  className={`flex items-center gap-3 h-14 px-4 rounded-xl text-[15px] font-medium ${
                    isActive(href)
                      ? "bg-lime-100 text-green-900"
                      : "text-text-primary hover:bg-surface-muted"
                  }`}
                >
                  <Icon size={20} />
                  <span>{t(key)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}