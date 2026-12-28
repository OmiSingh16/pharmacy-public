"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { getOpenStatus, formatTime } from "@/lib/open-status";

export function OpenStatusChip({
  hours,
  locale,
}: {
  hours: any[];
  locale: string;
}) {
  const t = useTranslations("home");
  const [status, setStatus] = useState<{
    isOpen: boolean;
    closesAt?: string;
    opensAt?: string;
  } | null>(null);

  useEffect(() => {
    setStatus(getOpenStatus(hours));
  }, [hours]);

  if (!status) return <span className="h-8 inline-block" />;

  if (status.isOpen) {
    return (
      <span className="inline-flex items-center gap-1.5 h-8 px-3 rounded-pill bg-success-bg text-success text-[13px] font-medium">
        <span className="w-2 h-2 rounded-full bg-success" />
        {t("openNow")}
        {status.closesAt &&
          ` · ${t("closesAt", {
            time: formatTime(status.closesAt, locale as "en" | "hi"),
          })}`}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 h-8 px-3 rounded-pill bg-neutral-bg text-neutral text-[13px] font-medium">
      <span className="w-2 h-2 rounded-full bg-neutral" />
      {t("closed")}
      {status.opensAt &&
        ` · ${t("opensAt", {
          time: formatTime(status.opensAt, locale as "en" | "hi"),
        })}`}
    </span>
  );
}