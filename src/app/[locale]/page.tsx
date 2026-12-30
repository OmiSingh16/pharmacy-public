import { getTranslations, getLocale } from "next-intl/server";
import { Phone, MapPin, Clock, FileBadge, UserRound, ArrowRight, Pill,Package, ShieldCheck, Store } from "lucide-react";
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
import { MedicineSearchSection } from "@/components/public/medicine-search-section";
import { ProcessAnimation } from "@/components/public/process-animation";
import { HoursList } from "@/components/public/hours-list";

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

  // Category counts from medicines (published_medicines has category_name_en, category_id)
  const categoryMap = new Map<string, { id: string; name_en: string; name_hi: string | null; icon: string; count: number }>();
  for (const m of medicines) {
    if (!m.category_id || !m.category_name_en) continue;
    if (!categoryMap.has(m.category_id)) {
      categoryMap.set(m.category_id, {
        id: m.category_id,
        name_en: m.category_name_en,
        name_hi: m.category_name_hi ?? null,
        icon: "Pill",
        count: 0,
      });
    }
    categoryMap.get(m.category_id)!.count++;
  }
  const categories = Array.from(categoryMap.values()).sort((a, b) => b.count - a.count);

  return (
    <>
      {/* Hero — same as before */}
      <section
        className="w-full min-h-[640px] flex items-center bg-radial-hero relative overflow-hidden"
      >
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

      {/* Quick stats */}
      <section className="w-full px-[6%] -mt-10 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <CardTilt className="card !p-4 md:!p-5">
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-lime-300/20 flex items-center justify-center shrink-0">
                <FileBadge size={18} className="text-green-700" />
              </div>
              <div>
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
              <div>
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
              <div>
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
                <Pill size={18} className="text-green-700" />
              </div>
              <div>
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

      {/* Medicine search section — NEW */}
      <MedicineSearchSection
        categories={categories}
        phone={pharmacy.phone ?? null}
        locale={locale as "en" | "hi"}
      />

      {/* About — with animated process */}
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
        <p className="text-[16px] text-text-secondary leading-relaxed mb-6">
          {pharmacy.about_en}
        </p>

        {/* Quick list — 3 points */}
        <div className="space-y-3 mb-6">
          {[
            { icon: <Package/>, label: t("aboutPoints.source") },
            { icon: <ShieldCheck/>, label: t("aboutPoints.check") },
            { icon: <Store/>, label: t("aboutPoints.ready") },
          ].map((p, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-lime-300/30 flex items-center justify-center text-[14px]">
                {p.icon}
              </div>
              <span className="text-[14px] text-text-primary font-medium">{p.label}</span>
            </div>
          ))}
        </div>

        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-[15px] text-green-700 font-semibold hover:gap-3 transition-all"
        >
          {t("readMore")}
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Animated process */}
      <div>
        <ProcessAnimation
  logoUrl={
    pharmacy.logo_path
      ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/branding/${pharmacy.logo_path}`
      : null
  }
  storeName={pharmacy.name_en}
/>
      </div>
    </div>
  </section>
)}

      {/* Visit us — dark glass + hours with today highlight + clean map */}
<section className="w-full px-[6%] pb-20">
  <div className="mb-8">
    <div className="inline-block px-3 py-1 rounded-full bg-green-800/10 text-green-800 text-[12px] font-semibold uppercase tracking-wider mb-4">
      {t("visitUs")}
    </div>
    <h2 className="text-[28px] md:text-[36px] font-bold text-text-primary tracking-tight">
      {t("visitUs")}
    </h2>
  </div>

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
      {/* Left: Contact + Hours */}
      <div className="space-y-4">
        {/* Contact card */}
        <div
          className="rounded-2xl p-6 backdrop-blur-md"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "rgba(217,241,117,0.13)", color: "#D9F175" }}
            >
              <MapPin size={18} />
            </div>
            <h3 className="text-[18px] font-bold text-white">
              {tCommon("contact")}
            </h3>
          </div>

          {pharmacy.address_en && (
            <div className="mb-4">
              <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/50 mb-1.5">
                {t("address")}
              </div>
              <div className="text-[14px] font-semibold text-white leading-relaxed">
                {pharmacy.address_en}
              </div>
              {pharmacy.locality && (
                <div className="text-[12px] text-white/60 mt-1">
                  {pharmacy.locality}, {pharmacy.district}, {pharmacy.state} — {pharmacy.pincode}
                </div>
              )}
            </div>
          )}

          {pharmacy.phone && (
            <a
              href={`tel:${pharmacy.phone}`}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-lime-300 hover:text-lime-200 transition-colors"
            >
              <Phone size={14} />
              {pharmacy.phone}
            </a>
          )}
        </div>

        {/* Hours card — with today highlight */}
        {pharmacy.hours && pharmacy.hours.length > 0 && (
          <div
            className="rounded-2xl p-6 backdrop-blur-md"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(217,241,117,0.13)", color: "#D9F175" }}
              >
                <Clock size={18} />
              </div>
              <h3 className="text-[18px] font-bold text-white">
                {tCommon("hours")}
              </h3>
            </div>
            <HoursList
              hours={pharmacy.hours}
              locale={locale as "en" | "hi"}
              variant="dark"
            />
          </div>
        )}
      </div>

      {/* Right: Map + directions */}
      <div className="flex flex-col gap-4">
        <div className="relative flex-1 min-h-[400px] rounded-2xl overflow-hidden border border-white/15">
          {pharmacy.map_lat && pharmacy.map_lng ? (
            <iframe
              src={`https://www.google.com/maps?q=${pharmacy.map_lat},${pharmacy.map_lng}&z=15&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pharmacy location"
              className="absolute inset-0 w-full h-full pointer-events-none"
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
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pharmacy location"
              className="absolute inset-0 w-full h-full pointer-events-none"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
              <div className="w-14 h-14 rounded-2xl bg-lime-300/30 flex items-center justify-center mb-3">
                <MapPin size={24} className="text-green-700" />
              </div>
              <p className="text-[14px] text-white/60">
                {pharmacy.address_en ?? "Location"}
              </p>
            </div>
          )}

          {/* Invisible overlay — map clickable, Google UI hidden */}
          {pharmacy.map_link && (
            <a
              href={pharmacy.map_link}
              target="_blank"
              rel="noreferrer"
              className="absolute inset-0 z-10 cursor-pointer"
              aria-label="Open in Google Maps"
            />
          )}
        </div>

        {pharmacy.map_link && (
          <a
            href={pharmacy.map_link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-lime-300 text-green-900 font-bold text-[14px] shadow-[0_6px_0_#A8D91E] hover:-translate-y-0.5 hover:shadow-[0_8px_0_#A8D91E] active:translate-y-1 active:shadow-[0_2px_0_#A8D91E] transition-all"
          >
            <MapPin size={16} />
            {t("getDirections")}
          </a>
        )}
      </div>
    </div>
  </div>
</section>
    </>
  );
}