"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  FileCode2,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  ArrowLeft,
  Sliders,
  ExternalLink,
  Share2,
} from "lucide-react";
import { generateSlug, SlugifyOptions, DEFAULT_SLUGIFY_OPTIONS } from "@/lib/slugify";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

const SAMPLE_PRESETS = [
  "10 Mind-Blowing Next.js 16 Tips & Tricks (2026 Edition!)",
  "How to Deploy on Vercel's Free Tier: The Complete Guide",
  "Café & Résumé: Best Études in Zürich!",
  "feature/auth-login-v2-oauth_google",
];

const SEPARATORS = [
  { label: "Hyphen (-)", value: "-" },
  { label: "Underscore (_)", value: "_" },
  { label: "Period (.)", value: "." },
  { label: "Slash (/)", value: "/" },
  { label: "None ()", value: "" },
];

export function SlugifyTool() {
  const [inputText, setInputText] = useState(SAMPLE_PRESETS[0]);
  const [options, setOptions] = useState<SlugifyOptions>(DEFAULT_SLUGIFY_OPTIONS);
  const [copied, setCopied] = useState(false);
  const [, startTransition] = useTransition();

  const slug = generateSlug(inputText, options);

  const handleCopy = async () => {
    if (!slug) return;
    try {
      await navigator.clipboard.writeText(slug);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const resetDefaults = () => {
    startTransition(() => {
      setOptions(DEFAULT_SLUGIFY_OPTIONS);
      setInputText(SAMPLE_PRESETS[0]);
    });
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#090d0b] text-zinc-900 dark:text-zinc-100 transition-colors">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 dark:border-zinc-800/80 bg-white/80 dark:bg-zinc-950/70 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50 bg-zinc-100 dark:bg-zinc-900/60 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to home</span>
            </Link>

            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-zinc-400">
              <span>/</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                <FileCode2 className="w-3.5 h-3.5" />
                Slugify URL Generator
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={resetDefaults}
              className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
        {/* Module Title Banner */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 mb-3">
            <Sparkles className="w-3 h-3" />
            <span>Standalone Tool Module</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
            Slugify URL Generator
          </h1>
          <p className="mt-2 text-sm sm:text-base text-zinc-500 dark:text-zinc-400 max-w-2xl">
            Clean, convert, and normalize raw strings into human-readable, SEO-optimized, and URL-safe slugs in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Input and Live Output */}
          <div className="lg:col-span-7 space-y-6">
            {/* Input Box */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Input String
                </label>
                <span className="text-xs font-mono text-zinc-400">
                  {inputText.length} chars
                </span>
              </div>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={4}
                placeholder="Type or paste any text to slugify..."
                className="w-full p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20 font-sans transition"
              />

              {/* Sample Presets */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-zinc-400 mr-1">Presets:</span>
                {SAMPLE_PRESETS.map((preset, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setInputText(preset)}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60 text-zinc-600 dark:text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 hover:border-emerald-500/30 transition truncate max-w-[200px]"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Slug Result Box */}
            <div className="rounded-2xl border-2 border-emerald-500/30 dark:border-emerald-500/40 bg-white dark:bg-zinc-900/80 p-5 shadow-[0_0_30px_rgba(16,185,129,0.1)] relative">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <label className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Generated Slug
                  </label>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
                  <span>{slug.length} chars</span>
                  <span>{slug ? slug.split(options.separator || " ").filter(Boolean).length : 0} parts</span>
                </div>
              </div>

              {/* Display Result Field */}
              <div className="relative flex items-center">
                <input
                  type="text"
                  readOnly
                  value={slug}
                  placeholder="Slug output will appear here..."
                  className="w-full p-4 pr-28 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-emerald-500/30 font-mono text-sm sm:text-base text-emerald-600 dark:text-emerald-400 font-semibold focus:outline-none select-all"
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`absolute right-2 px-3.5 py-2 rounded-lg font-semibold text-xs transition-all flex items-center gap-1.5 shadow-sm cursor-pointer ${copied
                      ? "bg-emerald-600 text-white"
                      : "bg-emerald-500 hover:bg-emerald-400 text-black shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                    }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* URL Preview */}
              <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
                <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
                  Preview in URL Context:
                </span>
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-100/80 dark:bg-zinc-950/80 p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 truncate">
                  <span className="text-zinc-400">https://partnr.app/blog/</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    {slug || "your-slug-here"}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Customization Options */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 shadow-sm space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <Sliders className="w-4 h-4 text-emerald-500" />
                <h2 className="text-sm font-bold tracking-wide uppercase text-zinc-700 dark:text-zinc-300">
                  Formatting Options
                </h2>
              </div>

              {/* Delimiter */}
              <div>
                <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 block mb-2">
                  Separator Character
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {SEPARATORS.map((sep) => (
                    <button
                      key={sep.label}
                      type="button"
                      onClick={() => setOptions({ ...options, separator: sep.value })}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border text-center transition-all ${options.separator === sep.value
                          ? "bg-emerald-500/20 border-emerald-400 text-emerald-500 dark:text-emerald-300 font-semibold shadow-[0_0_8px_rgba(16,185,129,0.2)]"
                          : "bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700"
                        }`}
                    >
                      {sep.value === "" ? "None" : sep.value}
                    </button>
                  ))}
                </div>
              </div>

              {/* Casing */}
              <div>
                <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 block mb-2">
                  Casing Style
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["lower", "upper", "preserve"] as const).map((casingMode) => (
                    <button
                      key={casingMode}
                      type="button"
                      onClick={() => setOptions({ ...options, casing: casingMode })}
                      className={`capitalize px-2.5 py-1.5 rounded-lg text-xs font-medium border text-center transition-all ${options.casing === casingMode
                          ? "bg-emerald-500/20 border-emerald-400 text-emerald-500 dark:text-emerald-300 font-semibold shadow-[0_0_8px_rgba(16,185,129,0.2)]"
                          : "bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700"
                        }`}
                    >
                      {casingMode === "lower" ? "lowercase" : casingMode === "upper" ? "UPPERCASE" : "Preserve"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-2.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <label className="flex items-center justify-between p-2 rounded-xl bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 cursor-pointer">
                  <div>
                    <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block">
                      Remove Accents & Diacritics
                    </span>
                    <span className="text-[10px] text-zinc-400">e.g. café → cafe</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={options.stripAccents}
                    onChange={(e) => setOptions({ ...options, stripAccents: e.target.checked })}
                    className="w-4 h-4 rounded accent-emerald-500"
                  />
                </label>

                <label className="flex items-center justify-between p-2 rounded-xl bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 cursor-pointer">
                  <div>
                    <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block">
                      Strip Special Characters
                    </span>
                    <span className="text-[10px] text-zinc-400">Keep alphanumeric & separator only</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={options.stripSpecialChars}
                    onChange={(e) => setOptions({ ...options, stripSpecialChars: e.target.checked })}
                    className="w-4 h-4 rounded accent-emerald-500"
                  />
                </label>

                <label className="flex items-center justify-between p-2 rounded-xl bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 cursor-pointer">
                  <div>
                    <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 block">
                      Trim Separators
                    </span>
                    <span className="text-[10px] text-zinc-400">Removes leading & trailing separators</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={options.trimSeparators}
                    onChange={(e) => setOptions({ ...options, trimSeparators: e.target.checked })}
                    className="w-4 h-4 rounded accent-emerald-500"
                  />
                </label>
              </div>

              {/* Max Length */}
              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center justify-between text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  <span>Max Length Limit</span>
                  <span className="font-mono text-emerald-500 font-bold">
                    {options.maxLength === 0 ? "Unlimited" : `${options.maxLength} chars`}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="200"
                  step="10"
                  value={options.maxLength}
                  onChange={(e) => setOptions({ ...options, maxLength: Number(e.target.value) })}
                  className="w-full accent-emerald-500"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
