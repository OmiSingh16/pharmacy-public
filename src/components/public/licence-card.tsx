import { useTranslations } from "next-intl";
import { Plus, ShieldCheck } from "lucide-react";

type Licence = {
  licence_type: string;
  licence_number: string;
  holder_name: string | null;
  issuing_authority: string | null;
  valid_until: string | null;
  date_kind: string | null;
};

export function LicenceCard({ licence }: { licence: Licence }) {
  const t = useTranslations("licence");

  return (
    <div className="relative w-full rounded-2xl overflow-hidden">
      {/* Shimmer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.8) 49%, transparent 58%)",
          animation: "shine 5s linear infinite",
        }}
        aria-hidden="true"
      />

      {/* Card */}
      <div
        className="relative rounded-2xl p-6 md:p-10 text-center"
        style={{
          background: "radial-gradient(circle at 50% 50%, #F7FDF0, #E8F0DC)",
          border: "1px solid #d8dfcb",
          outline: "5px solid #f4f6ec",
          boxShadow: "0 18px 50px rgba(2,50,52,0.09)",
        }}
      >
        <div className="w-14 h-14 rounded-full bg-green-950 text-lime-300 flex items-center justify-center mx-auto mb-4">
          <ShieldCheck size={26} />
        </div>

        <h3 className="text-[22px] md:text-[32px] font-bold text-text-primary tracking-tight">
          {licence.licence_type}
        </h3>
        <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-green-700 mt-2.5 mb-7">
          {t("subtitle")}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left p-5 md:p-6 rounded-xl bg-white/70 border border-[#dce7ce]">
          <div>
            <div className="text-[11px] text-text-muted mb-1.5">{t("number")}</div>
            <div className="text-[13px] font-semibold text-text-primary font-mono break-all">
              {licence.licence_number}
            </div>
          </div>
          {licence.valid_until && (
            <div>
              <div className="text-[11px] text-text-muted mb-1.5">
                {licence.date_kind === "renewal_due" ? t("renewalDue") : t("validUntil")}
              </div>
              <div className="text-[13px] font-semibold text-text-primary">
                {licence.valid_until}
              </div>
            </div>
          )}
          {licence.issuing_authority && (
            <div>
              <div className="text-[11px] text-text-muted mb-1.5">{t("authority")}</div>
              <div className="text-[13px] font-semibold text-text-primary">
                {licence.issuing_authority}
              </div>
            </div>
          )}
          {licence.holder_name && (
            <div>
              <div className="text-[11px] text-text-muted mb-1.5">{t("holder")}</div>
              <div className="text-[13px] font-semibold text-text-primary">
                {licence.holder_name}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}