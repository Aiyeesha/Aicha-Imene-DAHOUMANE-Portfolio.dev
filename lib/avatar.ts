// lib/avatar.ts
// Display copy of the portrait. public/avatar.webp is the 1024×1024 source
// (kept for future crops: lib/og/avatarData.ts was cut from it), but the site
// never shows it wider than 240 CSS px (hero on desktop), so pages load
// public/avatar-480.webp: enough for 2× screens, 15 KB instead of 35 KB.
// The hero preloads it, so the smaller file also leaves more bandwidth to the
// CSS on slow mobile connections.
// NEXT_PUBLIC_AVATAR_URL still overrides it.

export const AVATAR_URL = process.env.NEXT_PUBLIC_AVATAR_URL || "/avatar-480.webp";
