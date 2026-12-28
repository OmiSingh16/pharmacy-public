import { getTranslations, getLocale } from "next-intl/server";
import { Phone, MapPin, Mail, Clock, MessageCircle, Navigation } from "lucide-react";
import { getPublishedPharmacy } from "@/lib/public-data";
import { formatTime } from "@/lib/open-status";
import { CardTilt } from "@/components/public/card-tilt";

export default async function ContactPage() {
  const t = await getTranslations("contact");
  const tCommon = await getTranslations("common");
  const locale = await getLocale();
  const pharmacy = await getPublishedPharmacy();

  if (!pharmacy) return null;

  return (
    <div className="w-full px-[6%] py-12 md:py-20">
      <div className="mb-12">
        <div className="inline-block px-3 py-1 rounded-full bg-green-800/10 text-green-800 text-[12px] font-semibold uppercase tracking-wider mb-4">
          {tCommon("contact")}
        </div>
        <h1 className="text-[36px] md:text-[56px] font-bold text-text-primary tracking-tight leading-tight">
          {t("title")}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: contact cards */}
        <div className="space-y-4">
          {pharmacy.phone && (
            <a href={`tel:${pharmacy.phone}`} className="block group">
              <CardTilt className="card !p-6 flex gap-4 items-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-lime-300 to-emerald flex items-center justify-center shrink-0 shadow-lg">
                  <Phone size={24} className="text-green-900" />
                </div>
                <div>
                  <div className="text-[12px] text-text-muted uppercase tracking-wider font-semibold">
                    {t("phone")}
                  </div>
                  <div className="text-[18px] font-bold text-text-primary group-hover:text-green-700 transition-colors">
                    {pharmacy.phone}
                  </div>
                </div>
              </CardTilt>
            </a>
          )}

          {pharmacy.whatsapp && (
            <a href={`https://wa.me/91${pharmacy.whatsapp}`} target="_blank" rel="noreferrer" className="block group">
              <CardTilt className="card !p-6 flex gap-4 items-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald to-green-700 flex items-center justify-center shrink-0 shadow-lg">
                  <MessageCircle size={24} className="text-white" />
                </div>
                <div>
                  <div className="text-[12px] text-text-muted uppercase tracking-wider font-semibold">
                    {t("whatsapp")}
                  </div>
                  <div className="text-[18px] font-bold text-text-primary group-hover:text-green-700 transition-colors">
                    {pharmacy.whatsapp}
                  </div>
                </div>
              </CardTilt>
            </a>
          )}

          {pharmacy.email && (
            <a href={`mailto:${pharmacy.email}`} className="block group">
              <CardTilt className="card !p-6 flex gap-4 items-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shrink-0 shadow-lg">
                  <Mail size={24} className="text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12px] text-text-muted uppercase tracking-wider font-semibold">
                    {t("email")}
                  </div>
                  <div className="text-[16px] font-bold text-text-primary break-all group-hover:text-green-700 transition-colors">
                    {pharmacy.email}
                  </div>
                </div>
              </CardTilt>
            </a>
          )}

          {pharmacy.address_en && (
            <CardTilt className="card !p-6 flex gap-4 items-start">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 flex items-center justify-center shrink-0 shadow-lg">
                <MapPin size={24} className="text-white" />
              </div>
              <div>
                <div className="text-[12px] text-text-muted uppercase tracking-wider font-semibold mb-1">
                  {t("address")}
                </div>
                <div className="text-[15px] text-text-primary leading-relaxed">
                  {pharmacy.address_en}
                </div>
              </div>
            </CardTilt>
          )}
        </div>

        {/* Right: hours + map button */}
        <div className="space-y-4">
          {pharmacy.hours && pharmacy.hours.length > 0 && (
            <CardTilt className="card !p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-lime-300/30 flex items-center justify-center">
                  <Clock size={20} className="text-green-700" />
                </div>
                <h2 className="text-[18px] font-bold text-text-primary">{t("hours")}</h2>
              </div>
              <div className="space-y-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => {
                  const weekday = idx === 6 ? 0 : idx + 1;
                  const h = pharmacy.hours?.find((x: any) => x.weekday === weekday);
                  return (
                    <div key={day} className="flex items-center justify-between py-2 border-b border-border last:border-b-0 text-[14px]">
                      <span className="text-text-secondary font-medium">{day}</span>
                      <span className="text-text-primary font-semibold">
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

          {pharmacy.map_link && (
            <a
              href={pharmacy.map_link}
              target="_blank"
              rel="noreferrer"
              className="btn-primary w-full justify-center"
            >
              <Navigation size={18} />
              {t("getDirections")}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}