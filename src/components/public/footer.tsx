import { getPublishedPharmacy } from "@/lib/public-data";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Year } from "./year";
import { Phone, Mail, MapPin } from "lucide-react";

export async function Footer() {
  const t = await getTranslations("common");
  const tFooter = await getTranslations("footer");
  const pharmacy = await getPublishedPharmacy();

  return (
    <footer
      className="w-full mt-10 md:mt-20 text-white relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #023234 0%, #0D2B23 100%)" }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      
      <div className="relative w-full px-[6%] py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-[22px]"
              style={{ background: "var(--color-lime)", color: "var(--color-dark)" }}
            >
              +
            </div>
            <span className="text-[18px] font-bold text-white">
              {pharmacy?.name_en ?? t("appName")}
            </span>
          </div>
          {pharmacy?.address_en && (
            <p className="text-[14px] leading-relaxed text-white/70 max-w-md">
              {pharmacy.address_en}
            </p>
          )}
          <div className="flex flex-col gap-2 mt-4 text-[14px] text-white/70">
            {pharmacy?.phone && (
              <a href={`tel:${pharmacy.phone}`} className="inline-flex items-center gap-2 hover:text-lime-300 transition-colors w-fit">
                <Phone size={14} />
                {pharmacy.phone}
              </a>
            )}
            {pharmacy?.email && (
              <a href={`mailto:${pharmacy.email}`} className="inline-flex items-center gap-2 hover:text-lime-300 transition-colors w-fit">
                <Mail size={14} />
                {pharmacy.email}
              </a>
            )}
          </div>
        </div>

        <div>
          <div className="text-[13px] font-bold text-lime-300 mb-4 uppercase tracking-wider">
            {t("home")}
          </div>
          <ul className="space-y-2.5 text-[14px] text-white/70">
            <li><Link href="/about" className="hover:text-lime-300 transition-colors">{t("about")}</Link></li>
            <li><Link href="/licence" className="hover:text-lime-300 transition-colors">{t("licence")}</Link></li>
            <li><Link href="/pharmacist" className="hover:text-lime-300 transition-colors">{t("pharmacist")}</Link></li>
            <li><Link href="/medicines" className="hover:text-lime-300 transition-colors">{t("medicines")}</Link></li>
            <li><Link href="/contact" className="hover:text-lime-300 transition-colors">{t("contact")}</Link></li>
            <li><Link href="/privacy" className="hover:text-lime-300 transition-colors">{t("privacy")}</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-[13px] font-bold text-lime-300 mb-4 uppercase tracking-wider">
            {t("contact")}
          </div>
          <div className="text-[14px] text-white/70 space-y-2.5">
            {pharmacy?.locality && (
              <p className="inline-flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>{pharmacy.locality}, {pharmacy.district}</span>
              </p>
            )}
            {pharmacy?.phone && (
              <p>
                {t("call")}:{" "}
                <a href={`tel:${pharmacy.phone}`} className="hover:text-lime-300 transition-colors">
                  {pharmacy.phone}
                </a>
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 py-5 text-center text-[13px] text-white/50">
        © <Year /> {pharmacy?.name_en ?? t("appName")}. {tFooter("rights")}.
      </div>
    </footer>
  );
}