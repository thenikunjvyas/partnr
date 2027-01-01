import { DateTimeDisplay } from "@/components/home/DateTimeDisplay";
import { HeaderControls } from "@/components/home/HeaderControls";
import { SearchCenter } from "@/components/home/SearchCenter";
import { BackgroundGlow } from "@/components/shared/BackgroundGlow";

export default function HomePage() {
  return (
    <main className="relative h-screen h-[100dvh] w-screen overflow-hidden flex flex-col justify-between p-4 sm:p-6 md:p-8 select-none">
      {/* Dynamic Shining Green Ambient Glow */}
      <BackgroundGlow />

      {/* Top Header Row with priority z-index */}
      <header className="relative w-full flex items-start justify-between z-30">
        {/* Top-Left: Date and Live Digital Time */}
        <DateTimeDisplay />

        {/* Top-Right: Theme Toggle and Settings Modal */}
        <HeaderControls />
      </header>

      {/* Centerpiece: Centered Vertically & Horizontally Search Bar */}
      <section className="relative flex-1 flex flex-col items-center justify-center z-10 my-auto">
        <SearchCenter />
      </section>

      {/* Zero Scroll Minimal Footer */}
      <footer className="relative w-full flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-500 z-20 pt-2 border-t border-zinc-200/40 dark:border-zinc-800/40">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
          <span className="font-medium tracking-wide">System Online</span>
          <span className="hidden sm:inline text-zinc-400 dark:text-zinc-600">•</span>
          <span className="hidden sm:inline">100% Client-Side Instant Tools</span>
        </div>

        <div className="flex items-center gap-3 font-mono">
          <span className="hidden md:inline text-zinc-400 dark:text-zinc-600">
            Press <kbd className="px-1 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-[10px] text-zinc-700 dark:text-zinc-300">/</kbd> to search
          </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold tracking-wider uppercase">
            partnr
          </span>
        </div>
      </footer>
    </main>
  );
}
