"use client";

import { useEffect, useRef } from "react";
import { ModuleItem } from "@/config/modules";
import { ExternalLink, Search, FileCode2, Braces, Binary, Hash, Wand2, QrCode, Cpu, ArrowRight } from "lucide-react";
import { SEARCH_ENGINES } from "@/config/settings";

const ICON_MAP = {
  FileCode2,
  Braces,
  Binary,
  Hash,
  Wand2,
  QrCode,
  Cpu,
};

interface SearchResultsDropdownProps {
  query: string;
  matchedModules: ModuleItem[];
  selectedIndex: number;
  openInNewTab: boolean;
  searchEngine: keyof typeof SEARCH_ENGINES;
  onSelectModule: (module: ModuleItem) => void;
  onSelectSearchFallback: () => void;
}

export function SearchResultsDropdown({
  query,
  matchedModules,
  selectedIndex,
  openInNewTab,
  searchEngine,
  onSelectModule,
  onSelectSearchFallback,
}: SearchResultsDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const targetAttr = openInNewTab ? "_blank" : "_self";
  const engine = SEARCH_ENGINES[searchEngine] || SEARCH_ENGINES.google;

  // Auto-scroll selected item into view
  useEffect(() => {
    if (!dropdownRef.current) return;
    const selectedEl = dropdownRef.current.querySelector<HTMLElement>('[data-selected="true"]');
    if (selectedEl) {
      selectedEl.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex]);

  return (
    <div
      ref={dropdownRef}
      className="absolute top-full left-0 right-0 mt-3 rounded-2xl border border-zinc-200 dark:border-emerald-500/30 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-2xl shadow-[0_15px_40px_rgba(0,0,0,0.2),0_0_30px_rgba(16,185,129,0.15)] overflow-hidden z-40 animate-in fade-in slide-in-from-top-2 duration-150"
    >
      {/* Internal modules section */}
      {matchedModules.length > 0 && (
        <div className="p-2 border-b border-zinc-100 dark:border-zinc-800/80">
          <div className="px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-emerald-600 dark:text-emerald-400 flex items-center justify-between">
            <span>Internal Modules ({matchedModules.length})</span>
            <span className="text-[10px] text-zinc-400 font-normal">Opens in new tab</span>
          </div>

          <div className="space-y-1">
            {matchedModules.map((item, idx) => {
              const IconComp = ICON_MAP[item.iconName] || FileCode2;
              const isSelected = selectedIndex === idx;

              return (
                <a
                  key={item.id}
                  href={item.route}
                  target={targetAttr}
                  rel="noopener noreferrer"
                  data-selected={isSelected}
                  onClick={() => onSelectModule(item)}
                  className={`group flex items-center justify-between p-3 rounded-xl transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-400/40 text-emerald-950 dark:text-emerald-100"
                      : "hover:bg-zinc-100 dark:hover:bg-zinc-900/80 border border-transparent text-zinc-800 dark:text-zinc-200"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 pointer-events-none">
                    <div
                      className={`p-2.5 rounded-lg border transition-colors ${
                        isSelected
                          ? "bg-emerald-500/20 border-emerald-400 text-emerald-400"
                          : "bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 group-hover:text-emerald-400 group-hover:border-emerald-500/30"
                      }`}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm truncate">{item.name}</span>
                        {item.badge && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase ${
                              item.badge === "Core"
                                ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                                : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate max-w-md">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pl-3 shrink-0 pointer-events-none">
                    <span className="hidden sm:inline-block text-[11px] font-mono text-zinc-400 group-hover:text-emerald-400 transition-colors">
                      {item.route}
                    </span>
                    <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:text-emerald-400 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* Web search fallback section */}
      <div className="p-2 bg-zinc-50/50 dark:bg-zinc-900/40">
        <button
          type="button"
          onClick={onSelectSearchFallback}
          data-selected={selectedIndex === matchedModules.length}
          className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 text-left cursor-pointer ${
            selectedIndex === matchedModules.length
              ? "bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-400/40 text-emerald-950 dark:text-emerald-100"
              : "hover:bg-zinc-100 dark:hover:bg-zinc-800/60 border border-transparent text-zinc-700 dark:text-zinc-300"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0 pointer-events-none">
            <div className="p-2.5 rounded-lg bg-zinc-200/60 dark:bg-zinc-800/80 border border-zinc-300 dark:border-zinc-700 text-emerald-600 dark:text-emerald-400">
              <Search className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-500 dark:text-zinc-400">Search on {engine.name}:</span>
                <span className="font-semibold text-sm text-emerald-600 dark:text-emerald-400 truncate">
                  &ldquo;{query}&rdquo;
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 truncate">
                Press <kbd className="px-1 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 font-mono text-[10px]">Enter ↵</kbd> to search the web
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-zinc-400 shrink-0 pointer-events-none">
            <span className="hidden sm:inline">Web Search</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </button>
      </div>
    </div>
  );
}
