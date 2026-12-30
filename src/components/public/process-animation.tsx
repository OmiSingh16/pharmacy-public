"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Package, ShieldCheck, Store } from "lucide-react";

const STEPS = [
  
  { key: "check", icon: ShieldCheck },
  { key: "source", icon: Package },
  { key: "ready", icon: Store },
] as const;

export function ProcessAnimation({
  logoUrl,
  storeName,
  videoSrc = "/process.mp4",
}: {
  logoUrl?: string | null;
  storeName?: string;
  videoSrc?: string;
}) {
  const t = useTranslations("about.process");
  const [active, setActive] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Step cycling
  useEffect(() => {
    const id = setInterval(() => {
      setActive((v) => (v + 1) % STEPS.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  // Video: play + keep playing (retry on pause/visibility)
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const tryPlay = () => {
      if (v.paused) {
        v.play().catch(() => {});
      }
    };

    // Initial play
    tryPlay();

    // Listen — agar video pause ho jaye to wapas play
    const onPause = () => {
      // sirf tab jab user ne manually pause na kiya ho
      setTimeout(tryPlay, 50);
    };
    const onEnded = () => {
      v.currentTime = 0;
      tryPlay();
    };
    const onVis = () => {
      if (document.visibilityState === "visible") tryPlay();
    };

    v.addEventListener("pause", onPause);
    v.addEventListener("ended", onEnded);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      v.removeEventListener("pause", onPause);
      v.removeEventListener("ended", onEnded);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [videoSrc]);

  return (
    <div
      className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden"
      style={{ background: "linear-gradient(135deg, #023234 0%, #0D2B23 100%)" }}
    >
      {/* Video — always visible, no opacity toggle */}
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        style={{ pointerEvents: "none" }}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.4) 100%)",
        }}
      />

      {/* Grid */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      {/* Logo */}
      {logoUrl && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-lime-300/30 flex items-center justify-center p-2 shadow-lg">
            <img
              src={logoUrl}
              alt={storeName ?? "Store logo"}
              className="w-full h-full object-contain rounded-xl"
            />
          </div>
          {storeName && (
            <div className="mt-2 text-[12px] font-semibold text-white/80 tracking-wide">
              {storeName}
            </div>
          )}
        </div>
      )}

      {/* Steps */}
      <div className="relative h-full flex flex-col items-center justify-center px-6 pt-24 z-10">
        <div
          className="absolute left-1/2 -translate-x-1/2 flex gap-2"
          style={{ top: logoUrl ? "auto" : 24, bottom: logoUrl ? 24 : "auto" }}
        >
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === active ? "w-8 bg-lime-300" : "w-1.5 bg-white/30"
              }`}
            />
          ))}
        </div>

        {STEPS.map((step, i) => {
          const Icon = step.icon;
          const isActive = i === active;
          return (
            <div
              key={step.key}
              className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-all duration-700 ${
                isActive
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-90 pointer-events-none"
              }`}
              style={{ paddingTop: logoUrl ? "140px" : "0" }}
            >
              <div className="w-20 h-20 rounded-2xl bg-lime-300 flex items-center justify-center mb-5 shadow-[0_8px_32px_rgba(217,241,117,0.4)]">
                <Icon size={36} className="text-green-900" />
              </div>
              <div className="text-[22px] md:text-[24px] font-bold text-white mb-2">
                {t(`${step.key}.title`)}
              </div>
              <div className="text-[14px] text-white/80 max-w-[280px]">
                {t(`${step.key}.desc`)}
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-4 right-4 text-[11px] font-bold text-white/40 z-10">
        {String(active + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
      </div>
    </div>
  );
}