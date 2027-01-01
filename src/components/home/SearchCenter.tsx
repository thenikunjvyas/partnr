"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { Search, X, Sparkles, Command, ArrowUpRight } from "lucide-react";
import { MODULE_REGISTRY, ModuleItem } from "@/config/modules";
import { SearchResultsDropdown } from "./SearchResultsDropdown";
import { useUserSettings } from "@/hooks/useUserSettings";
import { SEARCH_ENGINES } from "@/config/settings";

export function SearchCenter() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { settings } = useUserSettings();

  // Filter modules based on query
  const matchedModules = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return [];

    return MODULE_REGISTRY.filter((mod) => {
      const matchName = mod.name.toLowerCase().includes(clean);
      const matchDesc = mod.description.toLowerCase().includes(clean);
      const matchKeywords = mod.keywords.some((kw) => kw.toLowerCase().includes(clean));
      const matchRoute = mod.route.toLowerCase().includes(clean);
      return matchName || matchDesc || matchKeywords || matchRoute;
    });
  }, [query]);

  // Total selectable items = matched modules + 1 web fallback item
  const totalItems = matchedModules.length + 1;

  // Keyboard shortcut listener: "/" or "Ctrl+K" or "Cmd+K" to focus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in another input
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        if (e.key === "Escape") {
          inputRef.current?.blur();
          setIsFocused(false);
        }
        return;
      }

      if (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Click outside listener to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset selected index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const executeWebSearch = (searchQuery: string) => {
    const engineConfig = SEARCH_ENGINES[settings.searchEngine] || SEARCH_ENGINES.google;
    const url = engineConfig.url(searchQuery);
    if (settings.openInNewTab) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = url;
    }
  };

  const handleSelectModule = (mod: ModuleItem) => {
    if (settings.openInNewTab) {
      window.open(mod.route, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = mod.route;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % totalItems);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + totalItems) % totalItems);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (!query.trim()) return;

      if (selectedIndex < matchedModules.length) {
        // Selected an internal module
        handleSelectModule(matchedModules[selectedIndex]);
      } else {
        // Selected the web fallback
        executeWebSearch(query.trim());
      }
    } else if (e.key === "Escape") {
      setIsFocused(false);
      inputRef.current?.blur();
    }
  };

  const hasQuery = query.trim().length > 0;
  const showDropdown = isFocused && hasQuery;

  return (
    <div ref={containerRef} className="w-full max-w-2xl px-4 mx-auto flex flex-col items-center">
      {/* Brand Label / Subtle Header above search */}
      <div className="flex items-center gap-2 mb-6 select-none group cursor-default">
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#00ff7f] animate-pulse" />
        <h1 className="text-xl sm:text-2xl font-black tracking-widest uppercase bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]">
          partnr
        </h1>
        <span className="text-[8px] font-mono font-medium px-2 py-0.5 rounded-full border border-emerald-500/30 text-emerald-400 bg-emerald-500/10">
          v1.0
        </span>
      </div>

      {/* Main Search Input Container */}
      <div className="relative w-full">
        <div
          className={`relative flex items-center w-full rounded-2xl transition-all duration-300 backdrop-blur-xl ${isFocused
            ? "bg-white/95 dark:bg-zinc-950/90 border-2 border-emerald-400 shadow-[0_0_35px_rgba(16,185,129,0.35),0_0_70px_rgba(16,185,129,0.15)] ring-4 ring-emerald-500/10"
            : "bg-white/80 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/10 hover:border-emerald-500/40 hover:shadow-[0_0_25px_rgba(16,185,129,0.15)] shadow-lg"
            }`}
        >
          {/* Search Icon */}
          <div className="pl-4 sm:pl-5 pr-3 text-zinc-400 dark:text-zinc-500 flex items-center justify-center">
            <Search
              className={`w-5 h-5 transition-colors duration-300 ${isFocused ? "text-emerald-500 dark:text-emerald-400" : ""
                }`}
            />
          </div>

          {/* Actual Input */}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search modules or ask the web..."
            autoComplete="off"
            spellCheck="false"
            className="w-full py-4 sm:py-4.5 bg-transparent text-sm sm:text-base text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
          />

          {/* Right Action Icons */}
          <div className="pr-3 sm:pr-4 flex items-center gap-1.5 shrink-0">
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                className="p-1 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4 pointer-events-none" />
              </button>
            )}

            {/* Keyboard shortcut hint */}
            {!isFocused && (
              <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/60 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                <Command className="w-3 h-3 pointer-events-none" />
                <span>K</span>
              </div>
            )}

            {/* Enter trigger button */}
            {hasQuery && (
              <button
                type="button"
                onClick={() => {
                  if (matchedModules.length > 0) {
                    handleSelectModule(matchedModules[0]);
                  } else {
                    executeWebSearch(query);
                  }
                }}
                className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-xs transition shadow-[0_0_10px_rgba(16,185,129,0.4)] flex items-center gap-1 cursor-pointer"
              >
                <span>Go</span>
                <ArrowUpRight className="w-3.5 h-3.5 pointer-events-none" />
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Dropdown for matches & fallback */}
        {showDropdown && (
          <SearchResultsDropdown
            query={query}
            matchedModules={matchedModules}
            selectedIndex={selectedIndex}
            openInNewTab={settings.openInNewTab}
            searchEngine={settings.searchEngine}
            onSelectModule={handleSelectModule}
            onSelectSearchFallback={() => executeWebSearch(query)}
          />
        )}
      </div>

      {/* Quick Launch Chips below search (when idle) */}
      {!hasQuery && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 max-w-lg select-none animate-in fade-in duration-300">
          <span className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 flex items-center gap-1 mr-1">
            <Sparkles className="w-3 h-3 text-emerald-400 pointer-events-none" />
            Quick Modules:
          </span>
          {MODULE_REGISTRY.slice(0, 3).map((item) => (
            <a
              key={item.id}
              href={item.route}
              target={settings.openInNewTab ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-emerald-500/20 text-zinc-700 dark:text-zinc-300 hover:text-emerald-500 dark:hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-500/5 dark:hover:bg-emerald-500/10 hover:shadow-[0_0_12px_rgba(16,185,129,0.25)] transition-all duration-200 backdrop-blur-md cursor-pointer"
            >
              <span>{item.name.split(" ")[0]}</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-400 group-hover:text-emerald-400 transition-transform group-hover:translate-x-0.5 pointer-events-none" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
