import { getTranslations, getLocale } from "next-intl/server";
import { getPublishedPharmacy } from "@/lib/public-data";
import { formatTime } from "@/lib/open-status";
import { CardTilt } from "@/components/public/card-tilt";
import { Clock, MapPin, Phone } from "lucide-react";

export default async function AboutPage() {
  const t = await getTranslations("about");
  const tCommon = await getTranslations("common");
  const tHome = await getTranslations("home");
  const locale = await getLocale();
  const pharmacy = await getPublishedPharmacy();

  if (!pharmacy) {
    return (
      <div className="w-full px-[6%] py-20 text-center">
        <p className="text-text-muted">{t("empty")}</p>
      </div>
    );
  }

  return (
    <div className="w-full px-[6%] py-12 md:py-20">
      {/* Header */}
      <div className="mb-12">
        <div className="inline-block px-3 py-1 rounded-full bg-green-800/10 text-green-800 text-[12px] font-semibold uppercase tracking-wider mb-4">
          {tCommon("about")}
        </div>
        <h1 className="text-[36px] md:text-[56px] font-bold text-text-primary tracking-tight leading-tight">
          {t("title")}
        </h1>
      </div>

      {/* About content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div>
          {pharmacy.about_en ? (
            <p className="text-[18px] text-text-secondary leading-relaxed whitespace-pre-line">
              {pharmacy.about_en}
            </p>
          ) : (
            <p className="text-text-muted">{t("empty")}</p>
          )}
        </div>
        <div className="relative">
          <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-green-800 to-deep overflow-hidden relative">
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-white/90 text-center">
                <div
                  className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center font-bold text-[40px] mb-4"
                  style={{ background: "var(--color-lime)", color: "var(--color-dark)" }}
                >
                  +
                </div>
                <div className="text-[20px] font-bold">{pharmacy.name_en}</div>
                {pharmacy.locality && (
                  <div className="text-[14px] text-white/70 mt-1">
                    {pharmacy.locality}, {pharmacy.district}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pharmacy.address_en && (
          <CardTilt className="card">
            <div className="w-12 h-12 rounded-xl bg-lime-300/30 flex items-center justify-center mb-4">
              <MapPin size={22} className="text-green-700" />
            </div>
            <h3 className="text-[15px] font-bold text-text-primary mb-2">
              {tCommon("contact")}
            </h3>
            <p className="text-[14px] text-text-secondary leading-relaxed">
              {pharmacy.address_en}
            </p>
          </CardTilt>
        )}
        {pharmacy.phone && (
          <CardTilt className="card">
            <div className="w-12 h-12 rounded-xl bg-lime-300/30 flex items-center justify-center mb-4">
              <Phone size={22} className="text-green-700" />
            </div>
            <h3 className="text-[15px] font-bold text-text-primary mb-2">
              {tCommon("call")}
            </h3>
            <a href={`tel:${pharmacy.phone}`} className="text-[15px] font-semibold text-green-700 hover:underline">
              {pharmacy.phone}
            </a>
          </CardTilt>
        )}
        {pharmacy.hours && pharmacy.hours.length > 0 && (
          <CardTilt className="card">
            <div className="w-12 h-12 rounded-xl bg-lime-300/30 flex items-center justify-center mb-4">
              <Clock size={22} className="text-green-700" />
            </div>
            <h3 className="text-[15px] font-bold text-text-primary mb-3">
              {tCommon("hours")}
            </h3>
            <div className="space-y-1.5 text-[13px]">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => {
                const weekday = idx === 6 ? 0 : idx + 1;
                const h = pharmacy.hours?.find((x: any) => x.weekday === weekday);
                return (
                  <div key={day} className="flex justify-between">
                    <span className="text-text-secondary">{day}</span>
                    <span className="text-text-primary font-medium">
                      {h && !h.is_closed && h.open && h.close ? (
                        `${formatTime(h.open, locale as "en" | "hi")} – ${formatTime(h.close, locale as "en" | "hi")}`
                      ) : (
                        "—"
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardTilt>
        )}
      </div>
    </div>
  );
}