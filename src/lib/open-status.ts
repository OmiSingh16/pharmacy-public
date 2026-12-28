export type Hours = {
  weekday: number;
  is_closed: boolean;
  open: string | null;
  close: string | null;
  closes_next_day: boolean;
};

export type OpenStatus = {
  isOpen: boolean;
  closesAt?: string;
  opensAt?: string;
};

export function getOpenStatus(hours: Hours[]): OpenStatus {
  if (!hours || hours.length === 0) return { isOpen: false };

  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000;
  const istDate = new Date(now.getTime() + istOffset + now.getTimezoneOffset() * 60 * 1000);
  const weekday = istDate.getDay();
  const currentMinutes = istDate.getHours() * 60 + istDate.getMinutes();

  const today = hours.find((h) => h.weekday === weekday);
  if (!today || today.is_closed || !today.open || !today.close) {
    const yesterday = hours.find((h) => h.weekday === (weekday + 6) % 7);
    if (yesterday && !yesterday.is_closed && yesterday.closes_next_day && yesterday.close) {
      const [h, m] = yesterday.close.split(":").map(Number);
      if (currentMinutes < h * 60 + m) {
        return { isOpen: true, closesAt: yesterday.close };
      }
    }
    for (let i = 1; i <= 7; i++) {
      const next = hours.find((h) => h.weekday === (weekday + i) % 7);
      if (next && !next.is_closed && next.open) {
        return { isOpen: false, opensAt: next.open };
      }
    }
    return { isOpen: false };
  }

  const [oh, om] = today.open.split(":").map(Number);
  const [ch, cm] = today.close.split(":").map(Number);
  const openMinutes = oh * 60 + om;
  const closeMinutes = ch * 60 + cm;

  if (today.closes_next_day) {
    if (currentMinutes >= openMinutes) {
      return { isOpen: true, closesAt: today.close };
    }
    return { isOpen: false, opensAt: today.open };
  }

  if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
    return { isOpen: true, closesAt: today.close };
  }
  if (currentMinutes < openMinutes) {
    return { isOpen: false, opensAt: today.open };
  }
  for (let i = 1; i <= 7; i++) {
    const next = hours.find((h) => h.weekday === (weekday + i) % 7);
    if (next && !next.is_closed && next.open) {
      return { isOpen: false, opensAt: next.open };
    }
  }
  return { isOpen: false };
}

export function formatTime(time: string, locale: "en" | "hi"): string {
  const [h, m] = time.split(":").map(Number);
  const isPM = h >= 12;
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  const minutes = m.toString().padStart(2, "0");
  if (locale === "hi") {
    const period = isPM ? "शाम" : "सुबह";
    return `${period} ${hour12}:${minutes}`;
  }
  return `${hour12}:${minutes} ${isPM ? "PM" : "AM"}`;
}