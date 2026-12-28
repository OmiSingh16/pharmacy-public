import { getTranslations } from "next-intl/server";
import { Shield } from "lucide-react";

export default async function PrivacyPage() {
  const t = await getTranslations("privacy");
  const tCommon = await getTranslations("common");

  return (
    <div className="w-full px-[6%] py-12 md:py-20 max-w-4xl">
      <div className="mb-10">
        <div className="inline-block px-3 py-1 rounded-full bg-green-800/10 text-green-800 text-[12px] font-semibold uppercase tracking-wider mb-4">
          {tCommon("privacy")}
        </div>
        <h1 className="text-[36px] md:text-[56px] font-bold text-text-primary tracking-tight leading-tight">
          {t("title")}
        </h1>
      </div>

      <div className="card !p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-lime-300/30 flex items-center justify-center">
            <Shield size={22} className="text-green-700" />
          </div>
          <h2 className="text-[20px] font-bold text-text-primary">
            {t("title")}
          </h2>
        </div>
        <p className="text-[15px] text-text-secondary leading-relaxed">
          Privacy policy content will be added by the pharmacy owner.
        </p>
      </div>
    </div>
  );
}