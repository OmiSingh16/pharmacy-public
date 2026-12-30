"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { CardTilt } from "./card-tilt";
import { Plus, Heart, Users } from "lucide-react";

const FEATURES = [
  { key: "essentials", icon: Plus },
  { key: "guidance", icon: Heart },
  { key: "community", icon: Users },
] as const;

export function AboutSection() {
  const t = useTranslations("about");

  return (
    <section className="w-full px-[6%] py-16 md:py-24 bg-public-band" id="about">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="mb-12 max-w-[640px]">
          <div className="inline-block px-3 py-1 rounded-full bg-green-800/10 text-green-800 text-[11px] font-bold uppercase tracking-[0.12em] mb-4">
            {t("eyebrow")}
          </div>
          <h2 className="text-[32px] md:text-[48px] font-bold text-text-primary tracking-tight leading-[1.1] mb-4">
            {t("title1")}
            <br />
            {t("title2")}
          </h2>
          <p className="text-[15px] text-text-secondary leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FEATURES.map(({ key, icon: Icon }) => (
            <CardTilt key={key} className="card !p-8 min-h-[240px]">
              <div className="w-14 h-14 rounded-2xl bg-lime-300/30 flex items-center justify-center mb-6">
                <Icon size={26} className="text-green-800" />
              </div>
              <h3 className="text-[20px] font-bold text-text-primary mb-3">
                {t(`features.${key}.title`)}
              </h3>
              <p className="text-[14px] text-text-secondary leading-relaxed">
                {t(`features.${key}.desc`)}
              </p>
            </CardTilt>
          ))}
        </div>
      </div>
    </section>
  );
}