"use client";

import { useEffect, useState } from "react";
import { formatTime } from "@/lib/open-status";

type Hours = {
  weekday: number;
  is_closed: boolean;
  open: string | null;
  close: string | null;
  closes_next_day: boolean;
};

const DAY_LABELS = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
];

export function HoursList({
  hours,
  locale,
  variant = "dark",
}: {
  hours: Hours[];
  locale: "en" | "hi";
  variant?: "dark" | "light";
}) {
  const [todayWeekday, setTodayWeekday] = useState<number | null>(null);

  useEffect(() => {
    // IST today
    const now = new Date();
    const istOffset = 5.5 * 60 * 60 * 1000;
    const istDate = new Date(now.getTime() + istOffset + now.getTimezoneOffset() * 60 * 1000);
    setTodayWeekday(istDate.getDay());
  }, []);

  return (
    <div className="space-y-0">
      {DAY_LABELS.map((day, idx) => {
        const h = hours.find((x) => x.weekday === idx);
        const isToday = todayWeekday === idx;

        const isDark = variant === "dark";

        return (
          <div
            key={day}
            className={`flex items-center justify-between py-3 border-b last:border-b-0 ${
              isDark ? "border-white/10" : "border-border"
            }`}
            style={
              isDark
                ? {
                    color: isToday ? "#D9F175" : "rgba(255,255,255,0.85)",
                    fontWeight: isToday ? 700 : 400,
                    fontSize: "14px",
                  }
                : undefined
            }
          >
            <span className={!isDark && isToday ? "font-bold text-green-700" : ""}>
              {day}
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className={
                  !isDark
                    ? isToday
                      ? "font-bold text-green-700"
                      : "text-text-primary"
                    : ""
                }
              >
                {h && !h.is_closed && h.open && h.close
                  ? `${formatTime(h.open, locale)} – ${formatTime(h.close, locale)}`
                  : "Closed"}
              </span>
              {isToday && (
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    isDark
                      ? "bg-lime-300/20 text-lime-300"
                      : "bg-lime-300/40 text-green-900"
                  }`}
                >
                  Today
                </span>
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}