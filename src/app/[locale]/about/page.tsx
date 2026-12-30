import { getTranslations, getLocale } from "next-intl/server";
import { getPublishedPharmacy } from "@/lib/public-data";
import { AboutSection } from "@/components/public/about-section";


export default async function AboutPage() {
  const t = await getTranslations("about");
  const tCommon = await getTranslations("common");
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
    <>
      <AboutSection />

     
    </>
  );
}