"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Plus, RotateCw } from "lucide-react";

type Props = {
  name: string;
  qualification: string;
  registrationNo: string;
  photoUrl?: string | null;
};

export function PharmacistFlipCard({ name, qualification, registrationNo, photoUrl }: Props) {
  const t = useTranslations("pharmacist");
  const [flipped, setFlipped] = useState(false);

  const initials = name
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="w-full">
      <div
        className="relative w-full h-[340px] cursor-pointer"
        style={{ perspective: "1000px" }}
        onClick={() => setFlipped((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((v) => !v);
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={t("flipLabel")}
      >
        <div
          className="relative w-full h-full transition-transform duration-[800ms]"
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
            transitionTimingFunction: "cubic-bezier(0.2, 0.7, 0.2, 1)",
          }}
        >
          {/* FRONT */}
          <div
            className="absolute inset-0 rounded-3xl p-7 overflow-hidden shadow-[0_25px_60px_rgba(2,50,52,0.3)]"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              background: "linear-gradient(135deg, #023234, #1B5A4C)",
              color: "#fff",
            }}
          >
            {/* Decorative ring */}
            <div
              className="absolute w-[280px] h-[280px] rounded-full border border-white/10 -right-16 -bottom-24"
              aria-hidden="true"
            />
            <div
              className="absolute w-[200px] h-[200px] rounded-full border border-white/10 -right-8 -bottom-16"
              aria-hidden="true"
            />

            <div className="relative flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.08em] text-lime-300">
              <span>{t("idCard")}</span>
              <Plus size={16} />
            </div>

            {photoUrl ? (
              <img
                src={photoUrl}
                alt={name}
                className="relative w-[75px] h-[75px] rounded-2xl object-cover mt-8 mb-4"
              />
            ) : (
              <div className="relative w-[75px] h-[75px] rounded-2xl bg-lime-300 text-green-900 flex items-center justify-center text-[26px] font-bold mt-8 mb-4 shadow-lg">
                {initials}
              </div>
            )}

            <h3 className="relative text-[24px] font-bold text-white">{name}</h3>
            <p className="relative text-[12px] text-white/70 mt-1.5">{qualification}</p>

            <div className="relative mt-5 text-[11px] leading-loose text-white/70">
              <div>
                {t("regNo")}: <span className="font-mono text-white/90">{registrationNo}</span>
              </div>
              <div>{t("professionalId")}</div>
            </div>
          </div>

          {/* BACK */}
          <div
            className="absolute inset-0 rounded-3xl p-7 bg-[#F5F0E6] shadow-[0_25px_60px_rgba(2,50,52,0.2)] flex flex-col justify-center"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <h3 className="text-[20px] font-bold text-text-primary mb-5">
              {t("infoTitle")}
            </h3>
            <p className="text-[13px] text-text-secondary leading-loose">
              {t("infoQualification")}:{" "}
              <span className="font-semibold text-text-primary">{qualification}</span>
            </p>
            <p className="text-[13px] text-text-secondary leading-loose">
              {t("infoRegistration")}:{" "}
              <span className="font-semibold text-text-primary font-mono">{registrationNo}</span>
            </p>
            <p className="mt-6 text-[12px] text-warning leading-relaxed">
              {t("infoNote")}
            </p>
          </div>
        </div>
      </div>

      <p className="mt-3 text-[12px] text-text-muted text-center inline-flex items-center gap-1.5 w-full justify-center">
        <RotateCw size={12} />
        {t("flipHint")}
      </p>
    </div>
  );
}