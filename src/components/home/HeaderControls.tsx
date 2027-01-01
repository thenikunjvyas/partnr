"use client";

import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { SettingsModal } from "@/components/shared/SettingsModal";

export function HeaderControls() {
  return (
    <div className="flex items-center gap-2.5">
      <ThemeToggle />
      <SettingsModal />
    </div>
  );
}
