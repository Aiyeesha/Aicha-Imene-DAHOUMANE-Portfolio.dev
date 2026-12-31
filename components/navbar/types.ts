import type { NavId } from "@/lib/navigation";

/** What the desktop nav and the mobile drawer both need, computed by Navbar. */
export type NavViewProps = {
  /** Entries in display order (lib/navigation.ts), with translated labels. */
  sections: { id: NavId; label: string }[];
  /** Current page or visible home section; "" when no entry matches. */
  activeId: string;
  isHome: boolean;
  locale: "en" | "fr" | "es";
  track: "salesforce" | "itops";
};
