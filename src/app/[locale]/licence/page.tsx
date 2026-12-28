import { getTranslations } from "next-intl/server";
import { FileBadge, ExternalLink, Shield } from "lucide-react";
import { getPublishedLicences } from "@/lib/public-data";
import { CardTilt } from "@/components/public/card-tilt";

export default async function LicencePage() {
  const t = await getTranslations("licence");
  const tCommon = await getTranslations("common");
  const licences = await getPublishedLicences();

  return (
    <div className="w-full px-[6%] py-12 md:py-20">
      <div className="mb-12">
        <div className="inline-block px-3 py-1 rounded-full bg-green-800/10 text-green-800 text-[12px] font-semibold uppercase tracking-wider mb-4">
          {tCommon("licence")}
        </div>
        <h1 className="text-[36px] md:text-[56px] font-bold text-text-primary tracking-tight leading-tight">
          {t("title")}
        </h1>
      </div>

      {licences.length === 0 ? (
        <div className="card text-center py-16">
          <Shield size={40} className="mx-auto text-text-muted mb-4" />
          <p className="text-text-muted">{t("empty")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {licences.map((l: any) => (
            <CardTilt key={l.id} className="card !p-7">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-lime-300 to-emerald flex items-center justify-center shrink-0 shadow-lg">
                  <FileBadge size={26} className="text-green-900" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[18px] font-bold text-text-primary">
                    {l.licence_type}
                  </h3>
                  <p className="text-[13px] text-text-secondary mt-1 font-mono">
                    {l.licence_number}
                  </p>
                </div>
              </div>

              <dl className="space-y-2.5 text-[14px]">
                {l.holder_name && (
                  <div className="flex gap-3">
                    <dt className="text-text-muted w-28 shrink-0">Holder</dt>
                    <dd className="text-text-primary font-medium">{l.holder_name}</dd>
                  </div>
                )}
                {l.issuing_authority && (
                  <div className="flex gap-3">
                    <dt className="text-text-muted w-28 shrink-0">Authority</dt>
                    <dd className="text-text-primary">{l.issuing_authority}</dd>
                  </div>
                )}
                {l.valid_until && (
                  <div className="flex gap-3">
                    <dt className="text-text-muted w-28 shrink-0">
                      {l.date_kind === "renewal_due" ? "Renewal due" : "Valid until"}
                    </dt>
                    <dd className="text-text-primary font-semibold">{l.valid_until}</dd>
                  </div>
                )}
              </dl>

              {l.document_public_path && (
                <a
                  href={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/branding/${l.document_public_path}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 mt-5 text-[14px] font-semibold text-green-700 hover:gap-3 transition-all"
                >
                  View document
                  <ExternalLink size={14} />
                </a>
              )}
            </CardTilt>
          ))}
        </div>
      )}
    </div>
  );
}