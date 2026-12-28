import { getTranslations } from "next-intl/server";
import { getPublishedMedicines, getPublishedPharmacy } from "@/lib/public-data";
import { MedicinesClient } from "@/components/public/medicines-client";
import { Suspense } from "react";

export default async function MedicinesPage() {
  const t = await getTranslations("medicines");
  const [medicines, pharmacy] = await Promise.all([
    getPublishedMedicines(),
    getPublishedPharmacy(),
  ]);

  const lastUpdated = pharmacy?.published_at
    ? new Date(pharmacy.published_at).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

  return (
    <div className="w-full px-[6%] py-10 md:py-16">
      <h1 className="text-[36px] md:text-[56px] font-bold text-text-primary tracking-tight leading-tight mb-4">
        {t("title")}
      </h1>

      <p className="notice">{t("notice")}</p>
      <p className="text-[13px] text-text-muted mb-6">
        {t("lastUpdated", { date: lastUpdated })}
      </p>

      <Suspense fallback={<div className="h-64" />}>
        <MedicinesClient medicines={medicines} />
      </Suspense>
    </div>
  );
}