import { getTranslations, getLocale } from "next-intl/server";

import {
  getPublishedPharmacy,
  getPublishedLicences,
  getPublishedPharmacists,
  getPublishedMedicines,
} from "@/lib/public-data";
import { formatTime } from "@/lib/open-status";
import { Link } from "@/i18n/navigation";
import { Hero3D } from "@/components/public/hero-3d";
import { CardTilt } from "@/components/public/card-tilt";
import { OpenStatusChip } from "@/components/public/OpenStatusChip";
import { Phone, MapPin, Clock, FileBadge, UserRound, Search, ArrowRight, Navigation } from "lucide-react";

export default async function HomePage() {
  const t = await getTranslations("home");
  const tCommon = await getTranslations("common");
  const locale = await getLocale();

  const [pharmacy, licences, pharmacists, medicines] = await Promise.all([
    getPublishedPharmacy(),
    getPublishedLicences(),
    getPublishedPharmacists(),
    getPublishedMedicines(),
  ]);

  if (!pharmacy) {
    return (
      <div className="px-[6%] py-20 text-center">
        <h1 className="text-[28px] font-semibold mb-2">{tCommon("appName")}</h1>
        <p>{t("lastUpdated", { date: "—" })}</p>
      </div>
    );
  }

  const lastUpdated = pharmacy.published_at
    ? new Date(pharmacy.published_at).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

  const availableCount = medicines.filter(
    (m: any) => m.status !== "not_available"
  ).length;

  return (
    <>
      {/* Hero — modern */}
      <section className="w-full min-h-[640px] flex items-center bg-radial-hero relative overflow-hidden">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
        
        <div className="relative w-full px-[6%] py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-white">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-lime-300/10 border border-lime-300/30 text-lime-300 text-[12px] font-semibold uppercase tracking-wider mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-300 animate-pulse" />
              Pharmacy · {pharmacy.locality ?? "India"}
            </div>

            <h1 className="text-[40px] md:text-[64px] font-bold leading-[1.05] tracking-tight">
              {pharmacy.name_en}
            </h1>

            {pharmacy.tagline_en && (
              <p className="text-[18px] md:text-[20px] text-white/70 mt-5 leading-relaxed max-w-xl">
                {pharmacy.tagline_en}
              </p>
            )}

            <div className="mt-6">
              <OpenStatusChip hours={pharmacy.hours || []} locale={locale} />
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              {pharmacy.phone && (
                <a href={`tel:${pharmacy.phone}`} className="btn-primary">
                  <Phone size={18} />
                  {t("callNow")}
                </a>
              )}
              {pharmacy.map_link && (
                <a
                  href={pharmacy.map_link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  <MapPin size={18} />
                  {t("getDirections")}
                </a>
              )}
            </div>

            <p className="text-[13px] text-white/50 mt-6 flex items-center gap-2">
              <Clock size={14} />
              {t("lastUpdated", { date: lastUpdated })}
            </p>
          </div>

          <div className="hidden lg:block">
            <Hero3D />
          </div>
        </div>
      </section>

{/* Quick stats bar */}
<section className="w-full px-[6%] -mt-10 relative z-10">
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
    <CardTilt className="card !p-4 md:!p-5">
      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3">
        <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-lime-300/20 flex items-center justify-center shrink-0">
          <FileBadge size={18} className="text-green-700" />
        </div>
        <div className="min-w-0">
          <div className="text-[11px] md:text-[12px] text-text-muted font-medium uppercase tracking-wide truncate">
            {tCommon("licence")}
          </div>
          <div className="text-[18px] md:text-[20px] font-bold text-text-primary">
            {licences.length}
          </div>
        </div>
      </div>
    </CardTilt>

    <CardTilt className="card !p-4 md:!p-5">
      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3">
        <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-lime-300/20 flex items-center justify-center shrink-0">
          <UserRound size={18} className="text-green-700" />
        </div>
        <div className="min-w-0">
          <div className="text-[11px] md:text-[12px] text-text-muted font-medium uppercase tracking-wide truncate">
            {tCommon("pharmacist")}
          </div>
          <div className="text-[18px] md:text-[20px] font-bold text-text-primary">
            {pharmacists.length}
          </div>
        </div>
      </div>
    </CardTilt>

    <CardTilt className="card !p-4 md:!p-5">
      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3">
        <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-lime-300/20 flex items-center justify-center shrink-0">
          <Clock size={18} className="text-green-700" />
        </div>
        <div className="min-w-0">
          <div className="text-[11px] md:text-[12px] text-text-muted font-medium uppercase tracking-wide truncate">
            {tCommon("hours")}
          </div>
          <div className="text-[12px] md:text-[14px] font-bold text-text-primary leading-tight">
            {pharmacy.hours?.find((h: any) => !h.is_closed)?.open && (
              <>
                {formatTime(pharmacy.hours.find((h: any) => !h.is_closed).open, locale as "en" | "hi")}
                <br />
                {formatTime(pharmacy.hours.find((h: any) => !h.is_closed).close, locale as "en" | "hi")}
              </>
            )}
          </div>
        </div>
      </div>
    </CardTilt>

    <CardTilt className="card !p-4 md:!p-5">
      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3">
        <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-lime-300/20 flex items-center justify-center shrink-0">
          <Search size={18} className="text-green-700" />
        </div>
        <div className="min-w-0">
          <div className="text-[11px] md:text-[12px] text-text-muted font-medium uppercase tracking-wide truncate">
            {tCommon("medicines")}
          </div>
          <div className="text-[18px] md:text-[20px] font-bold text-text-primary">
            {availableCount}
          </div>
        </div>
      </div>
    </CardTilt>
  </div>
</section>

{/* Check availability — modern search */}
<section className="w-full px-[6%] py-16">
  <div className="max-w-3xl">
    <h2 className="text-[28px] md:text-[36px] font-bold text-text-primary mb-3 tracking-tight">
      {t("checkAvailability")}
    </h2>
    <p className="text-[15px] text-text-secondary mb-6">
      {t("lastUpdated", { date: lastUpdated })} · {availableCount} {tCommon("medicines")}
    </p>
    <form
      action={`/${locale}/medicines`}
      method="GET"
      className="flex flex-wrap items-center gap-3"
    >
      <div className="relative flex-1 min-w-[260px]">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          type="search"
          name="q"
          placeholder={t("searchMedicines")}
          className="w-full h-14 pl-12 pr-4 rounded-xl border border-border-input text-[15px] bg-white focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2"
        />
      </div>
      <button type="submit" className="btn-primary !h-14">
        {t("checkAvailability")}
        <ArrowRight size={18} />
      </button>
    </form>
  </div>
</section>

      {/* About — modern */}
      {pharmacy.about_en && (
        <section className="w-full px-[6%] pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-green-800/10 text-green-800 text-[12px] font-semibold uppercase tracking-wider mb-4">
                {tCommon("about")}
              </div>
              <h2 className="text-[28px] md:text-[36px] font-bold text-text-primary mb-4 tracking-tight">
                {tCommon("about")}
              </h2>
              <p className="text-[16px] text-text-secondary leading-relaxed">
                {pharmacy.about_en}
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-6 text-[15px] text-green-700 font-semibold hover:gap-3 transition-all"
              >
                {t("readMore")}
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-green-800 to-deep overflow-hidden relative">
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white/90 text-center">
                    <div
                      className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center font-bold text-[32px] mb-4"
                      style={{ background: "var(--color-lime)", color: "var(--color-dark)" }}
                    >
                      +
                    </div>
                    <div className="text-[18px] font-bold">{pharmacy.name_en}</div>
                    {pharmacy.locality && (
                      <div className="text-[13px] text-white/70 mt-1">
                        {pharmacy.locality}, {pharmacy.district}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Visit us — modern with map */}
<section className="w-full px-[6%] pb-10 md:pb-20">
  <div className="mb-8">
    <div className="inline-block px-3 py-1 rounded-full bg-green-800/10 text-green-800 text-[12px] font-semibold uppercase tracking-wider mb-4">
      {t("visitUs")}
    </div>
    <h2 className="text-[28px] md:text-[36px] font-bold text-text-primary tracking-tight">
      {t("visitUs")}
    </h2>
  </div>

  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    {/* Left: contact + hours */}
    <div className="space-y-4">
      <CardTilt className="card">
        <div className="w-12 h-12 rounded-xl bg-lime-300/30 flex items-center justify-center mb-4">
          <MapPin size={22} className="text-green-700" />
        </div>
        <h3 className="text-[16px] font-bold text-text-primary mb-2">
          {tCommon("contact")}
        </h3>
        {pharmacy.address_en && (
          <p className="text-[14px] text-text-secondary leading-relaxed mb-2">
            {pharmacy.address_en}
          </p>
        )}
        {pharmacy.locality && (
          <p className="text-[13px] text-text-muted mb-3">
            {pharmacy.locality}, {pharmacy.district}, {pharmacy.state} — {pharmacy.pincode}
          </p>
        )}
        {pharmacy.phone && (
          <a
            href={`tel:${pharmacy.phone}`}
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-green-700 hover:underline"
          >
            <Phone size={14} />
            {pharmacy.phone}
          </a>
        )}
      </CardTilt>

      <CardTilt className="card">
        <div className="w-12 h-12 rounded-xl bg-lime-300/30 flex items-center justify-center mb-4">
          <Clock size={22} className="text-green-700" />
        </div>
        <h3 className="text-[16px] font-bold text-text-primary mb-3">
          {tCommon("hours")}
        </h3>
        <div className="space-y-1.5">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => {
            const weekday = idx === 6 ? 0 : idx + 1;
            const h = pharmacy.hours?.find((x: any) => x.weekday === weekday);
            return (
              <div key={day} className="flex items-center justify-between text-[13px]">
                <span className="font-medium text-text-primary">{day}</span>
                <span className="text-text-muted">
                  {h && !h.is_closed && h.open && h.close ? (
                    <>
                      {formatTime(h.open, locale as "en" | "hi")} – {formatTime(h.close, locale as "en" | "hi")}
                    </>
                  ) : (
                    "—"
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </CardTilt>
    </div>

    {/* Right: map + directions button */}
<div className="flex flex-col gap-4">
  <div className="flex-1 min-h-[320px] rounded-2xl overflow-hidden border border-border bg-surface-muted relative">
    {pharmacy.map_lat && pharmacy.map_lng ? (
      <iframe
        src={`https://www.google.com/maps?q=${pharmacy.map_lat},${pharmacy.map_lng}&z=15&output=embed`}
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: 320 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Pharmacy location"
        className="absolute inset-0 w-full h-full"
      />
    ) : pharmacy.map_link ? (
      <iframe
        src={(() => {
          try {
            const url = new URL(pharmacy.map_link);
            const q = url.searchParams.get("q") || `${pharmacy.address_en}, ${pharmacy.locality}, ${pharmacy.district}`;
            return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
          } catch {
            return `https://maps.google.com/maps?q=${encodeURIComponent(pharmacy.address_en ?? "")}&output=embed`;
          }
        })()}
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: 320 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Pharmacy location"
        className="absolute inset-0 w-full h-full"
      />
    ) : (
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
        <div className="w-14 h-14 rounded-2xl bg-lime-300/30 flex items-center justify-center mb-3">
          <MapPin size={24} className="text-green-700" />
        </div>
        <p className="text-[14px] text-text-muted">
          {pharmacy.address_en ?? "Location"}
        </p>
      </div>
    )}
  </div>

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
</section>
    </>
  );
}