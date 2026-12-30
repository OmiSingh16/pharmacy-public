"use client";

import { useState, useMemo, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import {
  Search, Pill, Bandage, Apple, ShieldPlus, Syringe, HeartPulse,
  Flower2, Wind, Package, Eye, Bone, Brain, Zap, Dna, Baby,
  Droplet, Sparkles, Activity, Utensils, Smile, Plus,
  ChevronLeft, ChevronRight,
  type LucideIcon,
} from "lucide-react";

type Medicine = {
  id: string;
  brand_name: string;
  generic_name: string | null;
  strength: string | null;
  form: string;
  manufacturer: string | null;
  category_id: string | null;
  category_name_en: string | null;
  category_name_hi: string | null;
  status: "available" | "limited" | "not_available";
  mrp: number | null;
  show_mrp: boolean;
};

const STATUS_TAG: Record<string, string> = {
  available: "in",
  limited: "low",
  not_available: "out",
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

function getCategoryIcon(categoryName: string | null): LucideIcon {
  if (!categoryName) return Pill;
  if (CATEGORY_ICON[categoryName]) return CATEGORY_ICON[categoryName];
  const key = Object.keys(CATEGORY_ICON).find((k) =>
    categoryName.toLowerCase().includes(k.toLowerCase())
  );
  return key ? CATEGORY_ICON[key] : Pill;
}

const PAGE_SIZE = 20;

export function MedicinesClient({ medicines }: { medicines: Medicine[] }) {
  const t = useTranslations("medicines");
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category") ?? "all";
  const initialPage = parseInt(searchParams.get("page") ?? "1", 10) || 1;

  const [search, setSearch] = useState(initialQuery);
  const [filter, setFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [page, setPage] = useState(initialPage);

  useEffect(() => {
    setSearch(initialQuery);
    setCategoryFilter(initialCategory);
    setPage(initialPage);
  }, [initialQuery, initialCategory, initialPage]);

  // Unique categories from medicines
  const categories = useMemo(() => {
    const map = new Map<string, { id: string; name_en: string; count: number }>();
    for (const m of medicines) {
      if (!m.category_id || !m.category_name_en) continue;
      if (!map.has(m.category_id)) {
        map.set(m.category_id, {
          id: m.category_id,
          name_en: m.category_name_en,
          count: 0,
        });
      }
      map.get(m.category_id)!.count++;
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [medicines]);

  function updateUrl(next: { q?: string; page?: number; category?: string }) {
    const params = new URLSearchParams(searchParams.toString());
    if (next.q !== undefined) {
      if (next.q) params.set("q", next.q);
      else params.delete("q");
    }
    if (next.page !== undefined) {
      if (next.page > 1) params.set("page", String(next.page));
      else params.delete("page");
    }
    if (next.category !== undefined) {
      if (next.category && next.category !== "all") params.set("category", next.category);
      else params.delete("category");
    }
    const qs = params.toString();
    router.replace(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return medicines.filter((m) => {
      const statusMatch =
        filter === "all" ||
        (filter === "available" && m.status === "available") ||
        (filter === "limited" && m.status === "limited") ||
        (filter === "not_available" && m.status === "not_available");
      const categoryMatch =
        categoryFilter === "all" || m.category_id === categoryFilter;
      const searchMatch =
        !q ||
        [m.brand_name, m.generic_name, m.manufacturer, m.category_name_en]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(q);
      return statusMatch && categoryMatch && searchMatch;
    });
  }, [medicines, search, filter, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function goToPage(n: number) {
    if (n < 1 || n > totalPages) return;
    setPage(n);
    updateUrl({ page: n });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function onSearchChange(value: string) {
    setSearch(value);
    setPage(1);
    updateUrl({ q: value, page: 1 });
  }

  function onCategoryChange(value: string) {
    setCategoryFilter(value);
    setPage(1);
    updateUrl({ category: value, page: 1 });
  }

  return (
    <>
      {/* Notice + Search — desktop: one row (notice left, search right); mobile: stacked */}
<div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-6 mb-6">
  {/* Notice */}
  <div className="flex-1 min-w-0">
    <p className="notice !mb-0">{t("notice")}</p>
  </div>

  {/* Search — desktop: right end, fixed width; mobile: full width */}
  <div className="relative w-full lg:w-[380px] lg:shrink-0">
    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
    <input
      type="search"
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
      placeholder={t("searchPlaceholder")}
      className="w-full h-14 pl-12 pr-4 rounded-xl border border-border-input text-[15px] bg-white focus:outline-none focus:border-green-700 focus:border-2 transition-colors"
    />
  </div>
</div>

      {/* Category filter chips */}
      {categories.length > 0 && (
        <div className="mb-4">
          <div className="text-[12px] font-bold uppercase tracking-[0.1em] text-text-muted mb-2">
            {t("filterByCategory")}
          </div>
          <div className="chips">
            <button
              onClick={() => onCategoryChange("all")}
              className={`chip ${categoryFilter === "all" ? "active" : ""}`}
            >
              {t("chips.all")}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className={`chip ${categoryFilter === cat.id ? "active" : ""}`}
              >
                {cat.name_en} ({cat.count})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Status chips */}
      <div className="chips">
        {[
          { key: "all", label: t("chips.all") },
          { key: "available", label: t("chips.available") },
          { key: "limited", label: t("chips.limited") },
          { key: "not_available", label: t("chips.notAvailable") },
        ].map((c) => (
          <button
            key={c.key}
            onClick={() => {
              setFilter(c.key);
              setPage(1);
              updateUrl({ page: 1 });
            }}
            className={`chip ${filter === c.key ? "active" : ""}`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card text-center py-16">
          <Pill size={40} className="mx-auto text-text-muted mb-4" />
          <p className="text-text-secondary">
            {t("noResult", { query: search || "…" })}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {paged.map((m) => {
              const Icon = getCategoryIcon(m.category_name_en);
              return (
                <article key={m.id} className="card !p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-lime-300/30 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-green-700" />
                    </div>
                    <span className={`tag ${STATUS_TAG[m.status]} !mt-0`}>
                      {t(`status.${m.status}`)}
                    </span>
                  </div>
                  <h3 className="text-[16px] font-bold text-text-primary leading-snug">
                    {m.brand_name}
                    {m.strength ? ` ${m.strength}` : ""}
                  </h3>
                  {m.generic_name && (
                    <p className="text-[13px] text-text-secondary mt-1">{m.generic_name}</p>
                  )}
                  {m.manufacturer && (
                    <p className="text-[13px] text-text-muted mt-2">{m.manufacturer}</p>
                  )}
                  {m.category_name_en && (
                    <p className="text-[12px] text-green-700 font-medium mt-2">
                      {m.category_name_en}
                    </p>
                  )}
                  {m.show_mrp && m.mrp != null && (
                    <p className="text-[14px] font-bold text-green-700 mt-3">
                      MRP: ₹{Number(m.mrp).toFixed(2)}
                    </p>
                  )}
                </article>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-10">
              <button
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage === 1}
                className="inline-flex items-center gap-1 h-10 px-3 rounded-lg border border-border-input bg-white text-[13px] font-medium text-text-primary hover:bg-surface-muted disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={16} />
                Prev
              </button>

              {getPageNumbers(safePage, totalPages).map((p, i) =>
                p === "..." ? (
                  <span key={`ellipsis-${i}`} className="px-2 text-text-muted">
                    …
                  </span>
                ) : (
                  <button
                    key={p}
                    onClick={() => goToPage(p)}
                    className={`h-10 min-w-[40px] px-3 rounded-lg text-[13px] font-medium border transition-colors ${
                      p === safePage
                        ? "bg-green-800 text-white border-green-800"
                        : "bg-white text-text-primary border-border-input hover:bg-surface-muted"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}

              <button
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage === totalPages}
                className="inline-flex items-center gap-1 h-10 px-3 rounded-lg border border-border-input bg-white text-[13px] font-medium text-text-primary hover:bg-surface-muted disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}

function getPageNumbers(current: number, total: number): (number | "...")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | "...")[] = [];
  pages.push(1);
  if (current > 3) pages.push("...");
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
    pages.push(i);
  }
  if (current < total - 2) pages.push("...");
  pages.push(total);
  return pages;
}