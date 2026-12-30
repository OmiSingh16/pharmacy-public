"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import {
  Search, Pill, Bandage, Apple, ShieldPlus, Syringe, HeartPulse,
  Flower2, Wind, Package, Eye, Bone, Brain, Zap, Dna, Baby,
  Droplet, Sparkles, Activity, Utensils, Smile, Plus,
  Phone, ArrowRight, Info,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@/i18n/navigation";

type Category = {
  id: string;
  name_en: string;
  name_hi: string | null;
  icon: string;
  count: number;
};

const CATEGORY_ICON: Record<string, LucideIcon> = {
  Antibiotics: Pill,
  "Pain relief": Bandage,
  Vitamins: Apple,
  Antiviral: ShieldPlus,
  Diabetes: Syringe,
  Cardiac: HeartPulse,
  Allergy: Flower2,
  Respiratory: Wind,
  Other: Package,
  Skin: Sparkles,
  Eye: Eye,
  Bone: Bone,
  Neuro: Brain,
  Thyroid: Zap,
  Hormone: Dna,
  Paediatric: Baby,
  Drops: Droplet,
  Digestive: Utensils,
  Dental: Smile,
  "First aid": Plus,
};

function getIcon(nameEn: string): LucideIcon {
  if (CATEGORY_ICON[nameEn]) return CATEGORY_ICON[nameEn];
  const key = Object.keys(CATEGORY_ICON).find((k) =>
    nameEn.toLowerCase().includes(k.toLowerCase())
  );
  return key ? CATEGORY_ICON[key] : Pill;
}

export function MedicineSearchSection({
  categories,
  phone,
  locale,
}: {
  categories: Category[];
  phone: string | null;
  locale: "en" | "hi";
}) {
  const t = useTranslations("medicines");
  const tHome = useTranslations("home");
  const router = useRouter();
  const currentLocale = useLocale();
  const [query, setQuery] = useState("");

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (q) {
      router.push(`/${currentLocale}/medicines?q=${encodeURIComponent(q)}`);
    } else {
      router.push(`/${currentLocale}/medicines`);
    }
  }

  return (
    <section className="w-full px-[6%] py-16 md:py-24" id="medicines">
      <div className="max-w-[1280px] mx-auto">
        {/* 1. Search */}
        <div className="max-w-[820px] mx-auto text-center mb-14">
          <div className="inline-block px-3 py-1 rounded-full bg-green-800/10 text-green-800 text-[11px] font-bold uppercase tracking-[0.12em] mb-4">
            {t("catalogueSearch")}
          </div>
          <h2 className="text-[32px] md:text-[48px] font-bold text-text-primary tracking-tight leading-[1.1] mb-4">
            {t("findMedicine")}
          </h2>
          <p className="text-[15px] text-text-secondary mb-8">
            {t("findSubtitle")}
          </p>

          <form onSubmit={onSearch} className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[260px]">
              <Search
                size={20}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("searchPlaceholderShort")}
                className="w-full h-14 pl-14 pr-4 rounded-xl border-1.5 border-border-input text-[15px] bg-white focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 h-12 md:h-14 px-5 md:px-7 rounded-xl font-bold text-[14px] md:text-[15px] shrink-0 transition-all"
              style={{
                background: "#FF6B4A",
                color: "#fff",
                boxShadow: "0 6px 0 #E8553A, 0 12px 32px rgba(255,107,74,0.35)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 0 #E8553A, 0 16px 40px rgba(255,107,74,0.45)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 6px 0 #E8553A, 0 12px 32px rgba(255,107,74,0.35)";
              }}
            >
              {t("searchButton")}
              <ArrowRight size={16} className="md:w-[18px] md:h-[18px]" />
            </button>
          </form>
        </div>

        {/* 2. Categories */}
        <div className="mb-16">
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-green-800/10 text-green-800 text-[11px] font-bold uppercase tracking-[0.12em] mb-3">
                {t("exploreCategories")}
              </div>
              <h3 className="text-[24px] md:text-[32px] font-bold text-text-primary tracking-tight">
                {t("shopByCategory")}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => {
              const Icon = getIcon(cat.name_en);
              return (
                <Link
                  key={cat.id}
                  href={`/medicines?category=${cat.id}`}
                  className="card !p-6 hover:-translate-y-1 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-lime-300/30 flex items-center justify-center mb-4 group-hover:bg-lime-300 transition-colors">
                    <Icon size={22} className="text-green-800" />
                  </div>
                  <div className="text-[15px] font-bold text-text-primary mb-1">
                    {locale === "hi" && cat.name_hi ? cat.name_hi : cat.name_en}
                  </div>
                  <div className="text-[12px] text-text-muted">
                    {cat.count} {cat.count === 1 ? tHome("medicine") : tHome("medicines")}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* 3. Need something specific — Pharmacist contact (cream + coral) */}
        <div
          className="rounded-3xl p-8 md:p-12 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #FAF7F0 0%, #F3EEE2 100%)",
            border: "1px solid #D4DDD0",
          }}
        >
          {/* Decorative glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 80% 20%, rgba(255,107,74,0.10), transparent 45%), radial-gradient(ellipse at 15% 85%, rgba(212,221,208,0.5), transparent 50%)",
            }}
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.12em] mb-4"
                style={{
                  background: "rgba(255,107,74,0.12)",
                  border: "1px solid rgba(255,107,74,0.3)",
                  color: "#E8553A",
                }}
              >
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#FF6B4A" }} />
                {t("needSpecific")}
              </div>
              <h3
                className="text-[24px] md:text-[32px] font-bold mb-3 leading-tight"
                style={{ color: "#1A2E22" }}
              >
                {t("cantFind")}
              </h3>

            </div>
            {phone && (
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 h-14 px-7 rounded-xl font-bold text-[15px] shrink-0 transition-all"
                style={{
                  background: "#FF6B4A",
                  color: "#fff",
                  boxShadow: "0 6px 0 #E8553A, 0 12px 32px rgba(255,107,74,0.35)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 0 #E8553A, 0 16px 40px rgba(255,107,74,0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 0 #E8553A, 0 12px 32px rgba(255,107,74,0.35)";
                }}
              >
                <Phone size={18} />
                {t("contactPharmacy")}
              </a>
            )}
          </div>
        </div>


      </div>
    </section>
  );
}