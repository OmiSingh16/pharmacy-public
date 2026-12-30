import { getTranslations } from "next-intl/server";
import { getPublishedPharmacists } from "@/lib/public-data";
import { PharmacistFlipCard } from "@/components/public/pharmacist-flip-card";
import { UserRound } from "lucide-react";

export default async function PharmacistPage() {
  const t = await getTranslations("pharmacist");
  const tCommon = await getTranslations("common");
  const pharmacists = await getPublishedPharmacists();

  const photoUrl = (p: any) =>
    p.photo_path
      ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/branding/${p.photo_path}`
      : null;

  return (
    <div className="w-full px-[6%] py-12 md:py-20">
      {/* Header */}
      <div className="mb-12">
        <div className="inline-block px-3 py-1 rounded-full bg-green-800/10 text-green-800 text-[12px] font-semibold uppercase tracking-wider mb-4">
          {tCommon("pharmacist")}
        </div>
        <h1 className="text-[36px] md:text-[56px] font-bold text-text-primary tracking-tight leading-tight">
          {t("title")}
        </h1>
      </div>

      {pharmacists.length === 0 ? (
        <div className="card text-center py-16">
          <UserRound size={40} className="mx-auto text-text-muted mb-4" />
          <p className="text-text-muted">{t("empty")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1100px]">
          {pharmacists.map((p: any) => (
            <PharmacistFlipCard
              key={p.id}
              name={p.full_name}
              qualification={p.qualification ?? "B.Pharm"}
              registrationNo={p.registration_number}
              photoUrl={photoUrl(p)}
            />
          ))}
        </div>
      )}
    </div>
  );
}