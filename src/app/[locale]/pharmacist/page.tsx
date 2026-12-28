import { getTranslations } from "next-intl/server";
import { UserRound, Award, Clock } from "lucide-react";
import { getPublishedPharmacists } from "@/lib/public-data";
import { CardTilt } from "@/components/public/card-tilt";

export default async function PharmacistPage() {
  const t = await getTranslations("pharmacist");
  const tCommon = await getTranslations("common");
  const pharmacists = await getPublishedPharmacists();

  return (
    <div className="w-full px-[6%] py-12 md:py-20">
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pharmacists.map((p: any) => (
            <CardTilt key={p.id} className="card !p-7">
              <div className="flex gap-5 items-start">
                {p.photo_path ? (
                  <img
                    src={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/branding/${p.photo_path}`}
                    alt={p.full_name}
                    className="w-20 h-20 rounded-2xl object-cover shrink-0 ring-4 ring-lime-300/30"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-950 to-deep text-lime-300 flex items-center justify-center font-bold text-[24px] shrink-0 shadow-lg">
                    {p.full_name.split(" ").map((s: string) => s[0]).slice(0, 2).join("")}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="text-[20px] font-bold text-text-primary">{p.full_name}</h3>
                  {p.qualification && (
                    <div className="inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-1 rounded-full bg-lime-300/30 text-green-800 text-[12px] font-semibold">
                      <Award size={12} />
                      {p.qualification}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-border space-y-2 text-[13px]">
                <div className="flex gap-2">
                  <span className="text-text-muted w-32 shrink-0">Registration</span>
                  <span className="text-text-primary font-mono font-medium">{p.registration_number}</span>
                </div>
                {p.registering_council && (
                  <div className="flex gap-2">
                    <span className="text-text-muted w-32 shrink-0">Council</span>
                    <span className="text-text-primary">{p.registering_council}</span>
                  </div>
                )}
                {p.duty_hours && (
                  <div className="flex gap-2">
                    <span className="text-text-muted w-32 shrink-0 flex items-center gap-1">
                      <Clock size={12} /> Duty hours
                    </span>
                    <span className="text-text-primary font-medium">{p.duty_hours}</span>
                  </div>
                )}
              </div>
            </CardTilt>
          ))}
        </div>
      )}
    </div>
  );
}