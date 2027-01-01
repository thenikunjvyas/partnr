"use client";

import { useCurrentTime } from "@/hooks/useCurrentTime";
import { useUserSettings } from "@/hooks/useUserSettings";

export function DateTimeDisplay() {
  const { settings } = useUserSettings();
  const { timeStr, ampm, dateStr, dayStr, mounted } = useCurrentTime(
    settings.timeFormat24h,
    settings.showSeconds
  );

  return (
    <div className="flex flex-col select-none group">
      {/* Date and Day */}
      <div className="flex items-center gap-2 text-xs md:text-sm font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
        <span className="uppercase text-emerald-600 dark:text-emerald-400 font-semibold tracking-wider">
          {dayStr}
        </span>
        <span className="text-zinc-400 dark:text-zinc-600">•</span>
        <span>{dateStr}</span>
      </div>

      {/* Big Clean Digital Time */}
      <div className="flex items-baseline gap-1.5 mt-0.5">
        <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight font-mono text-zinc-900 dark:text-zinc-50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          {timeStr}
        </span>
        {ampm && (
          <span className="text-xs sm:text-sm font-bold font-mono uppercase text-emerald-600 dark:text-emerald-400">
            {ampm}
          </span>
        )}
      </div>
    </div>
  );
}
