"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md" />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className="group relative flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 dark:border-emerald-500/20 bg-white/10 dark:bg-black/40 backdrop-blur-md text-zinc-700 dark:text-zinc-300 hover:text-emerald-500 dark:hover:text-emerald-400 hover:border-emerald-500/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.35)] transition-all duration-300 active:scale-95 cursor-pointer select-none"
    >
      {isDark ? (
        <Sun className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45 text-emerald-400 pointer-events-none" />
      ) : (
        <Moon className="w-5 h-5 transition-transform duration-300 group-hover:-rotate-12 text-zinc-800 pointer-events-none" />
      )}
      <span className="sr-only">Toggle Dark/Light Mode</span>
    </button>
  );
}
