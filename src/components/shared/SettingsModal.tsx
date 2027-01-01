"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Settings, X, Globe, Clock, ExternalLink, Sparkles, Check } from "lucide-react";
import { useUserSettings } from "@/hooks/useUserSettings";
import { SEARCH_ENGINES } from "@/config/settings";

export function SettingsModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { settings, updateSettings } = useUserSettings();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const modalContent = isOpen && mounted && (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-emerald-500/40 bg-zinc-950 text-zinc-100 shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_35px_rgba(16,185,129,0.25)] p-6 z-[101]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Settings className="w-5 h-5 pointer-events-none" />
            </div>
            <div>
              <h3 className="text-lg font-semibold tracking-wide text-zinc-100">Preferences</h3>
              <p className="text-xs text-zinc-400">Configure your partnr experience</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close preferences"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition cursor-pointer"
          >
            <X className="w-5 h-5 pointer-events-none" />
          </button>
        </div>

        {/* Options List */}
        <div className="py-4 space-y-5 text-sm">
          {/* Search Engine */}
          <div>
            <label className="flex items-center gap-2 font-medium text-zinc-200 mb-2">
              <Globe className="w-4 h-4 text-emerald-400 pointer-events-none" />
              Default Web Search Engine
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(SEARCH_ENGINES) as Array<keyof typeof SEARCH_ENGINES>).map((key) => {
                const engine = SEARCH_ENGINES[key];
                const isSelected = settings.searchEngine === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => updateSettings({ searchEngine: key })}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                        : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                    }`}
                  >
                    <span>{engine.name}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400 pointer-events-none" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Format */}
          <div>
            <label className="flex items-center gap-2 font-medium text-zinc-200 mb-2">
              <Clock className="w-4 h-4 text-emerald-400 pointer-events-none" />
              Clock Configuration
            </label>
            <div className="space-y-2">
              <label className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800/90 cursor-pointer hover:border-zinc-700 transition">
                <span className="text-zinc-300">24-Hour Time Format</span>
                <input
                  type="checkbox"
                  checked={settings.timeFormat24h}
                  onChange={(e) => updateSettings({ timeFormat24h: e.target.checked })}
                  className="w-4 h-4 rounded accent-emerald-500 cursor-pointer"
                />
              </label>
              <label className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800/90 cursor-pointer hover:border-zinc-700 transition">
                <span className="text-zinc-300">Display Seconds</span>
                <input
                  type="checkbox"
                  checked={settings.showSeconds}
                  onChange={(e) => updateSettings({ showSeconds: e.target.checked })}
                  className="w-4 h-4 rounded accent-emerald-500 cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Navigation behavior */}
          <div>
            <label className="flex items-center gap-2 font-medium text-zinc-200 mb-2">
              <ExternalLink className="w-4 h-4 text-emerald-400 pointer-events-none" />
              Navigation Behavior
            </label>
            <label className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800/90 cursor-pointer hover:border-zinc-700 transition">
              <div>
                <span className="text-zinc-300 block">Open in New Tab</span>
                <span className="text-xs text-zinc-500">Modules and web searches open in new tabs</span>
              </div>
              <input
                type="checkbox"
                checked={settings.openInNewTab}
                onChange={(e) => updateSettings({ openInNewTab: e.target.checked })}
                className="w-4 h-4 rounded accent-emerald-500 cursor-pointer"
              />
            </label>
          </div>

          {/* Glow Intensity */}
          <div>
            <label className="flex items-center gap-2 font-medium text-zinc-200 mb-2">
              <Sparkles className="w-4 h-4 text-emerald-400 pointer-events-none" />
              Green Glow Aesthetic
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["subtle", "vibrant", "max"] as const).map((level) => {
                const isSelected = settings.glowIntensity === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => updateSettings({ glowIntensity: level })}
                    className={`capitalize px-3 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                        : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-zinc-800/80 flex justify-end">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-xs tracking-wider uppercase transition shadow-[0_0_15px_rgba(16,185,129,0.4)] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open settings"
        className="group relative flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 dark:border-emerald-500/20 bg-white/10 dark:bg-black/40 backdrop-blur-md text-zinc-700 dark:text-zinc-300 hover:text-emerald-500 dark:hover:text-emerald-400 hover:border-emerald-500/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.35)] transition-all duration-300 active:scale-95 cursor-pointer select-none"
      >
        <Settings className="w-5 h-5 transition-transform duration-500 group-hover:rotate-90 pointer-events-none" />
        <span className="sr-only">Settings</span>
      </button>

      {isOpen && mounted && createPortal(modalContent, document.body)}
    </>
  );
}
