import { getTranslations } from "next-intl/server";
import { getPublishedLicences } from "@/lib/public-data";
import { LicenceCard } from "@/components/public/licence-card";
import { Shield } from "lucide-react";

export default async function LicencePage() {
  const t = await getTranslations("licence");
  const tCommon = await getTranslations("common");
  const licences = await getPublishedLicences();

  return (
    <div className="w-full px-[6%] py-12 md:py-20">
      <div className="mb-2 text-center">
        <div className="inline-block px-3 py-1 rounded-full bg-green-800/10 text-green-800 text-[11px] font-bold uppercase tracking-[0.12em] mb-4">
          {t("eyebrow")}
        </div>
        <h1 className="text-[36px] md:text-[56px] font-bold text-text-primary tracking-tight leading-tight mb-3">
          {t("title")}
        </h1>
      
      </div>

      {licences.length === 0 ? (
        <div className="card text-center py-16 mt-10">
          <Shield size={40} className="mx-auto text-text-muted mb-4" />
          <p className="text-text-muted">{t("empty")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1100px] mx-auto">
          {licences.map((l: any) => (
            <LicenceCard key={l.id} licence={l} />
          ))}
        </div>
      )}
    </div>
  );
}