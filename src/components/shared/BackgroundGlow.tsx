"use client";

import { useUserSettings } from "@/hooks/useUserSettings";

export function BackgroundGlow() {
  const { settings } = useUserSettings();

  const opacityMap = {
    subtle: "opacity-20",
    vibrant: "opacity-45",
    max: "opacity-75",
  };

  const currentOpacity = opacityMap[settings.glowIntensity] || "opacity-45";

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Top center ambient glow */}
      <div
        className={`absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-emerald-500/25 blur-[120px] dark:bg-emerald-400/20 transition-opacity duration-700 ${currentOpacity}`}
      />
      {/* Center core pulse behind search */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[280px] rounded-full bg-emerald-500/15 blur-[140px] dark:bg-emerald-400/15 transition-opacity duration-700 ${currentOpacity}`}
      />
      {/* Bottom ambient accent */}
      <div
        className={`absolute -bottom-20 right-1/4 w-[450px] h-[220px] rounded-full bg-emerald-600/15 blur-[130px] dark:bg-emerald-500/10 transition-opacity duration-700 ${currentOpacity}`}
      />
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
    </div>
  );
}
