"use client";

import { useTranslations } from "next-intl";
import { openCommandPalette } from "@/lib/commandPaletteEvents";
import usePlatformShortcut from "@/lib/usePlatformShortcut";

/** Small ⌘K / Ctrl K button that opens the command palette. */
export default function CommandPaletteTrigger() {
  // Translated label; the shortcut shown matches the platform (⌘K on Apple,
  // Ctrl K elsewhere — see lib/usePlatformShortcut.ts).
  const t = useTranslations("commandPalette");
  const shortcut = usePlatformShortcut();
  return (
    <button
      type="button"
      aria-label={t("open", { shortcut })}
      onClick={openCommandPalette}
      // Always shown. From xl to 1850px the desktop nav leaves little width:
      // only the magnifier is kept, the shortcut text is hidden.
      className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-3 py-2 xl:max-[1850px]:px-2 text-xs text-muted-2 hover:bg-black/10 dark:hover:bg-white/10 soft-ring transition-colors"
    >
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <span aria-hidden="true" className="xl:max-[1850px]:hidden">{shortcut}</span>
    </button>
  );
}
