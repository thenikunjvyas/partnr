"use client";

import { useEffect, useState } from "react";

export interface FormattedTime {
  timeStr: string;
  ampm: string;
  dateStr: string;
  dayStr: string;
  mounted: boolean;
}

export function useCurrentTime(is24Hour: boolean = false, showSeconds: boolean = true): FormattedTime {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    // Initial mount timestamp
    setNow(new Date());

    const intervalId = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  if (!now) {
    return {
      timeStr: "--:--",
      ampm: "",
      dateStr: "Loading...",
      dayStr: "...",
      mounted: false,
    };
  }

  // Format Day of week e.g. "Tuesday"
  const dayStr = new Intl.DateTimeFormat(undefined, { weekday: "long" }).format(now);

  // Format Date e.g. "October 13, 2026"
  const dateStr = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(now);

  // Format Time
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  let ampm = "";

  if (!is24Hour) {
    ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
  }

  const hourStr = String(hours).padStart(is24Hour ? 2 : 1, "0");
  const timeStr = showSeconds
    ? `${hourStr}:${minutes}:${seconds}`
    : `${hourStr}:${minutes}`;

  return {
    timeStr,
    ampm,
    dateStr,
    dayStr,
    mounted: true,
  };
}
