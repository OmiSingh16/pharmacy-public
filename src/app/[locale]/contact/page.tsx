import { getTranslations, getLocale } from "next-intl/server";
import { Phone, MapPin, Mail, Clock, Navigation } from "lucide-react";
import { getPublishedPharmacy } from "@/lib/public-data";
import { HoursList } from "@/components/public/hours-list";

export default async function ContactPage() {
  const t = await getTranslations("contact");
  const tCommon = await getTranslations("common");
  const locale = await getLocale();
  const pharmacy = await getPublishedPharmacy();

  if (!pharmacy) return null;

  return (
    <div className="w-full px-[6%] py-12 md:py-20">
      {/* Header */}
      <div className="mb-10 max-w-[640px]">
        <div className="inline-block px-3 py-1 rounded-full bg-green-800/10 text-green-800 text-[11px] font-bold uppercase tracking-[0.12em] mb-4">
          {t("eyebrow")}
        </div>
        <h1 className="text-[36px] md:text-[56px] font-bold text-text-primary tracking-tight leading-[1.1] mb-4">
          {t("title")}
        </h1>
        <p className="text-[15px] text-text-secondary leading-relaxed">
          {t("subtitleLong")}
        </p>
      </div>

      {/* Dark glass section */}
      <div
        className="rounded-3xl p-6 md:p-10 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #09271d 0%, #104431 100%)",
          color: "#fff",
        }}
      >
        {/* Decorative glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 75% 25%, rgba(15,138,95,0.25), transparent 45%), radial-gradient(ellipse at 20% 85%, rgba(217,241,117,0.08), transparent 45%)",
          }}
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Store info */}
          <div
            className="rounded-2xl p-6 md:p-7 backdrop-blur-md"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <h3 className="text-[20px] font-bold text-white mb-6">
              {t("storeInfo")}
            </h3>

            {pharmacy.address_en && (
              <div className="flex gap-4 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(217,241,117,0.13)", color: "#D9F175" }}
                >
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/50 mb-1.5">
                    {t("address")}
                  </div>
                  <div className="text-[14px] font-semibold text-white leading-relaxed">
                    {pharmacy.address_en}
                  </div>
                </div>
              </div>
            )}

            {pharmacy.phone && (
              <div className="flex gap-4 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(217,241,117,0.13)", color: "#D9F175" }}
                >
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/50 mb-1.5">
                    {t("phone")}
                  </div>
                  <a
                    href={`tel:${pharmacy.phone}`}
                    className="text-[14px] font-semibold text-white hover:text-lime-300 transition-colors"
                  >
                    {pharmacy.phone}
                  </a>
                </div>
              </div>
            )}

            {pharmacy.email && (
              <div className="flex gap-4 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(217,241,117,0.13)", color: "#D9F175" }}
                >
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/50 mb-1.5">
                    {t("email")}
                  </div>
                  <a
                    href={`mailto:${pharmacy.email}`}
                    className="text-[14px] font-semibold text-white hover:text-lime-300 transition-colors break-all"
                  >
                    {pharmacy.email}
                  </a>
                </div>
              </div>
            )}

            <div className="flex gap-4 mb-7">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(217,241,117,0.13)", color: "#D9F175" }}
              >
                <Clock size={18} />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/50 mb-1.5">
                  {tCommon("hours")}
                </div>
                <div className="text-[14px] font-semibold text-white">
                  {t("seeToday")}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {pharmacy.phone && (
                <a
                  href={`tel:${pharmacy.phone}`}
                  className="inline-flex items-center gap-2 h-12 px-5 rounded-xl bg-lime-300 text-green-900 font-bold text-[14px] shadow-[0_6px_0_#A8D91E] hover:-translate-y-0.5 hover:shadow-[0_8px_0_#A8D91E] active:translate-y-1 active:shadow-[0_2px_0_#A8D91E] transition-all"
                >
                  <Phone size={16} />
                  {t("callStore")}
                </a>
              )}
              {pharmacy.map_link && (
                <a
                  href={pharmacy.map_link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 h-12 px-5 rounded-xl bg-white/5 text-white border border-white/25 font-semibold text-[14px] hover:bg-white/10 transition-colors"
                >
                  <Navigation size={16} />
                  {t("getDirections")}
                </a>
              )}
            </div>
          </div>

          {/* Right: Opening hours */}
          {pharmacy.hours && pharmacy.hours.length > 0 && (
            <div
              className="rounded-2xl p-6 md:p-7 backdrop-blur-md"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <h3 className="text-[20px] font-bold text-white mb-6">
                {t("hours")}
              </h3>
              <HoursList hours={pharmacy.hours} locale={locale as "en" | "hi"} variant="dark" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}