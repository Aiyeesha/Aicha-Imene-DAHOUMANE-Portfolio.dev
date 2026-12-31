"use client";

// CommandPalette.tsx
// ------------------
// ⌘K / Ctrl+K command palette, available on every page: jump to a section,
// open a page, switch track, theme or language, download the CV, open
// LinkedIn. Typing also searches projects, blog posts and certifications
// (index fetched from /api/palette-index/<locale> on first open).

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import * as RadixDialog from "@radix-ui/react-dialog";
import { useRouter, usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useLocale, useTranslations } from "next-intl";
import { useTrack } from "@/app/[locale]/providers";
import { LINKEDIN_URL } from "@/lib/social";
import usePlatformShortcut from "@/lib/usePlatformShortcut";
import { OPEN_COMMAND_PALETTE_EVENT } from "@/lib/commandPaletteEvents";
import { scrollToSection } from "@/lib/anchorScroll";
import { showTestimonials } from "@/content/testimonials";
import type { PaletteEntry, PaletteIndex } from "@/lib/search/paletteIndex";
import { paletteFilter, VALUE_SEPARATOR, WHOLE_WORD_SCORE } from "@/lib/search/paletteFilter";

// ── Styles injected once via <style> ─────────────────────────────────────────
// cmdk only accepts class names, so the overlay and panel are styled here.
const PALETTE_STYLES = `
  @keyframes cmdk-overlay-in {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes cmdk-panel-in {
    from { opacity: 0; transform: translateX(-50%) scale(0.96) translateY(-8px); }
    to   { opacity: 1; transform: translateX(-50%) scale(1)    translateY(0);    }
  }
  [cmdk-overlay] {
    position: fixed;
    inset: 0;
    z-index: 40;
    background: rgba(0, 0, 0, 0.45);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    animation: cmdk-overlay-in 150ms ease;
  }
  [cmdk-dialog] {
    position: fixed;
    left: 50%;
    top: 20vh;
    z-index: 50;
    transform: translateX(-50%);
    width: min(90vw, 560px);
    border-radius: 1rem;
    overflow: hidden;
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.35);
    animation: cmdk-panel-in 180ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  [cmdk-input] {
    width: 100%;
    border: none;
    background: transparent;
    padding: 1rem 1.25rem;
    font-size: 0.9375rem;
    outline: none;
    border-bottom: 1px solid rgba(0,0,0,0.08);
  }
  [cmdk-list] {
    max-height: 340px;
    overflow-y: auto;
    padding: 0.5rem;
  }
  [cmdk-group-heading] {
    padding: 0.25rem 0.75rem;
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    /* Keeps 4.5:1 contrast */
    opacity: 0.75;
    margin-top: 0.25rem;
  }
  [cmdk-item] {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    padding: 0.625rem 0.75rem;
    font-size: 0.875rem;
    border-radius: 0.5rem;
    cursor: pointer;
    user-select: none;
    outline: none;
  }
  [cmdk-item][aria-selected="true"],
  [cmdk-item]:hover {
    background: rgba(34, 211, 238, 0.08);
  }
  [cmdk-item] .cmdk-hint {
    margin-left: auto;
    padding-left: 0.75rem;
    font-size: 0.75rem;
    opacity: 0.6;
    white-space: nowrap;
  }
  [cmdk-empty] {
    padding: 2rem;
    text-align: center;
    font-size: 0.875rem;
    /* 0.7 keeps at least 4.5:1 in both themes (0.45 did not) */
    opacity: 0.7;
  }
  /* Groups are separated by a border instead of <Command.Separator />,
     whose role="separator" is not allowed inside a listbox (axe:
     aria-required-children). */
  [cmdk-group] + [cmdk-group] {
    margin-top: 0.35rem;
    padding-top: 0.35rem;
    border-top: 1px solid rgba(127, 127, 127, 0.15);
  }
`;

// ── Lightweight inline icons ──────────────────────────────────────────────────
const Icon = ({ d }: { d: string }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
    className="opacity-50 shrink-0">
    <path d={d} />
  </svg>
);

// ── Languages offered in the palette (native names) ─────────────────────────
const LANGUAGES = [
  { code: "fr", label: "Version française" },
  { code: "en", label: "English version" },
  { code: "es", label: "Versión en español" },
] as const;

export default function CommandPalette({ defaultOpen = false }: { defaultOpen?: boolean }) {
  // defaultOpen: the palette is loaded on demand (CommandPaletteLoader) on the
  // first ⌘K / Ctrl K or button click, so it mounts already open.
  const [open, setOpen] = useState(defaultOpen);
  const { track, setTrack } = useTrack();
  const { setTheme, resolvedTheme } = useTheme();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [search, setSearch] = useState("");
  // Index kept with its locale: after a language switch it no longer matches
  // and is fetched again, so results stay in the page's language.
  const [loaded, setLoaded] = useState<{ locale: string; data: PaletteIndex } | null>(null);
  const index = loaded?.locale === locale ? loaded.data : null;

  // ── ⌘K / Ctrl+K shortcut ──────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        setSearch("");
      }
    };
    // Nav button and mobile menu entry (no keyboard needed).
    const onOpenRequest = () => setOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpenRequest);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpenRequest);
    };
  }, []);

  // ── Content index (projects, posts, certifications) ─────────────────────────
  // Fetched once per locale, on first open: the pages' HTML stays unchanged.
  // On failure the palette keeps working with its static commands only.
  useEffect(() => {
    if (!open || index) return;
    const ctrl = new AbortController();
    fetch(`/api/palette-index/${locale}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: PaletteIndex | null) => { if (data) setLoaded({ locale, data }); })
      .catch(() => { /* aborted or offline: static commands only */ });
    return () => ctrl.abort();
  }, [open, index, locale]);

  // ── Helpers ─────────────────────────────────────────────────────────────────
  // Every close also clears the query, so the palette reopens on the full list.
  const changeOpen = (next: boolean) => {
    setOpen(next);
    if (!next) setSearch("");
  };

  const run = (fn: () => void) => {
    changeOpen(false);
    // Short delay so the palette visibly closes before the action
    setTimeout(fn, 60);
  };

  const onHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  const scrollTo = (id: string) => {
    if (onHome) {
      run(() => scrollToSection(id));
    } else {
      run(() => router.push(`/${locale}#${id}`));
    }
  };

  const navigate = (href: string) => run(() => router.push(href));

  const cvUrl = (
    process.env.NEXT_PUBLIC_CV_PDF_URL ||
    process.env.NEXT_PUBLIC_CV_URL ||
    `/cv/Aicha-Imene-DAHOUMANE-CV-{locale}-{track}.pdf`
  ).replace("{locale}", locale).replace("{track}", track);

  const linkedInUrl = LINKEDIN_URL || "https://www.linkedin.com";

  // ── i18n labels ──────────────────────────────────────────────────────────────
  // `commandPalette` for palette-specific labels, `nav` for sections and pages,
  // so each entry has the same name everywhere.
  const t = useTranslations("commandPalette");
  const tNav = useTranslations("nav");
  const shortcut = usePlatformShortcut();
  const L = {
    title:       t("title"),
    placeholder: t("placeholder"),
    sections:    t("sections"),
    pages:       t("pages"),
    actions:     t("actions"),
    links:       t("links"),
    skills:      tNav("skills"),
    experience:  tNav("experience"),
    testimonials: tNav("testimonials"),
    projects:    tNav("projects"),
    blog:        tNav("blog"),
    contact:     tNav("contact"),
    about:       tNav("about"),
    certifications: tNav("certifications"),
    allProjects: t("allProjects"),
    workWithMe:  t("workWithMe"),
    hybrid:      tNav("hybrid"),
    sfSecurity:  t("sfSecurity"),
    blogAll:     t("blogAll"),
    uses:        t("uses"),
    colophon:    t("colophon"),
    legal:       t("legal"),
    privacy:     t("privacy"),
    accessibility: t("accessibility"),
    status:      t("status"),
    info:        t("info"),
    switchToSf:  t("switchToSf"),
    switchToOps: t("switchToOps"),
    lightMode:   t("lightMode"),
    darkMode:    t("darkMode"),
    downloadCv:  t("downloadCv"),
    linkedin:    t("linkedin"),
    noResults:   t("noResults"),
    shortcut:    t("close"),
    navigate:    t("navigate"),
    select:      t("select"),
    alsoShortcut: t("alsoShortcut", { shortcut }),
    groupProjects: t("groupProjects"),
    groupPosts:    t("groupPosts"),
    groupCerts:    t("groupCerts"),
  };

  // Content results are listed only once the visitor types, so the default
  // list stays short; cmdk then filters them on title and keywords.
  const searching = search.trim().length > 0;
  const contentGroups: { heading: string; entries: PaletteEntry[]; icon: string }[] = index
    ? [
        { heading: L.groupProjects, entries: index.projects, icon: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" },
        { heading: L.groupPosts, entries: index.posts, icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8" },
        { heading: L.groupCerts, entries: index.certifications, icon: "M12 15l8-8-3-3-5 5-2-2-3 3z M20 7l-8 8-4-4" },
      ]
    : [];

  // ── Shared item class ────────────────────────────────────────────────────────
  const itemCls = "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm cursor-pointer outline-hidden";

  // cmdk sorts items inside a group but keeps the groups in render order: a
  // search for the CV ("cv", "download") would list the CVE projects first.
  // The links group, which holds the CV, then moves to the top. Its items need
  // an explicit value: cmdk reads the others from their rendered text, which
  // an item mounted during a search does not have yet.
  const cvFirst = searching && paletteFilter(L.downloadCv, search) >= WHOLE_WORD_SCORE;

  // ── External links ──────────────────────────────────────────────────────────
  const linksGroup = (
    <Command.Group heading={L.links}>
      <Command.Item
        value={L.downloadCv}
        onSelect={() => run(() => {
          const a = document.createElement("a");
          a.href = cvUrl;
          a.download = `Aicha-Imene-DAHOUMANE-CV-${locale}-${track}.pdf`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        })}
        className={itemCls}
      >
        <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3" />
        {L.downloadCv}
      </Command.Item>
      <Command.Item
        value={L.linkedin}
        onSelect={() => run(() => window.open(linkedInUrl, "_blank", "noreferrer"))}
        className={itemCls}
      >
        <Icon d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
        {L.linkedin}
      </Command.Item>
    </Command.Group>
  );

  return (
    <>
      {/* cmdk styles, injected once */}
      <style>{PALETTE_STYLES}</style>

      <Command.Dialog
        open={open}
        onOpenChange={changeOpen}
        label={L.title}
        // Word-based matching instead of cmdk's fuzzy one (lib/search/paletteFilter.ts)
        filter={paletteFilter}
      >
        {/* Main panel */}
        <div className="bg-white dark:bg-[#0f1929] text-slate-900 dark:text-white">

          {/* Radix requires a DialogTitle for accessibility (visually hidden) */}
          <RadixDialog.Title className="sr-only">
            {L.title}
          </RadixDialog.Title>

          {/* Search input */}
          <Command.Input
            value={search}
            onValueChange={setSearch}
            placeholder={L.placeholder}
            className="dark:placeholder:text-white/40 placeholder:text-slate-400 dark:text-white text-slate-900 border-b border-black/10 dark:border-white/10"
          />

          {/* Command list */}
          <Command.List>
            <Command.Empty>{L.noResults}</Command.Empty>

            {cvFirst && linksGroup}

            {/* ── Content search (only while typing) ──────────────────── */}
            {searching && contentGroups.map(({ heading, entries, icon }) => (
              <Command.Group key={heading} heading={heading}>
                {entries.map((entry) => (
                  <Command.Item
                    key={entry.id}
                    // Unique value (two entries may share a title); the
                    // keywords let "apex" or "pfsense" find the entry.
                    value={`${entry.title}${VALUE_SEPARATOR}${entry.id}`}
                    keywords={entry.keywords}
                    onSelect={() => navigate(entry.href)}
                    className={itemCls}
                  >
                    <Icon d={icon} />
                    <span className="truncate">{entry.title}</span>
                    {entry.hint && <span className="cmdk-hint">{entry.hint}</span>}
                  </Command.Item>
                ))}
              </Command.Group>
            ))}

            {/* ── Sections (scroll to anchor) ─────────────────────────── */}
            <Command.Group heading={L.sections}>
              {[
                { id: "skills",      label: L.skills,      icon: "M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" },
                { id: "experience",  label: L.experience,  icon: "M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" },
                ...(showTestimonials
                  ? [{ id: "testimonials", label: L.testimonials, icon: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" }]
                  : []),
                { id: "projects",    label: L.projects,    icon: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" },
                { id: "blog",        label: L.blog,        icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8" },
                { id: "contact",     label: L.contact,     icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6" },
              ].map(({ id, label, icon }) => (
                <Command.Item
                  key={id}
                  onSelect={() => scrollTo(id)}
                  className={itemCls}
                >
                  <Icon d={icon} />
                  {label}
                </Command.Item>
              ))}
            </Command.Group>

            {/* ── Pages ──────────────────────────────────────────────── */}
            <Command.Group heading={L.pages}>
              {[
                // Main pages first, in the order and with the labels of the
                // site menu (lib/navigation.ts); then secondary pages.
                { href: `/${locale}/about`,           label: L.about,           icon: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" },
                { href: `/${locale}/hybride`,         label: L.hybrid,           icon: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" },
                { href: `/${locale}/certifications`,  label: L.certifications,  icon: "M12 15l8-8-3-3-5 5-2-2-3 3z M20 7l-8 8-4-4" },
                { href: `/${locale}/projects`,        label: L.allProjects,     icon: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" },
                { href: `/${locale}/blog`,            label: L.blogAll,          icon: "M4 6h16M4 12h8m-8 6h16" },
                { href: `/${locale}/work-with-me`,   label: L.workWithMe,       icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
                { href: `/${locale}/salesforce-security`,         label: L.sfSecurity,          icon: "M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" },
                { href: `/${locale}/uses`,            label: L.uses, icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" },
                { href: `/${locale}/colophon`,        label: L.colophon,         icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" },
              ].map(({ href, label, icon }) => (
                <Command.Item
                  key={href}
                  onSelect={() => navigate(href)}
                  className={itemCls}
                >
                  <Icon d={icon} />
                  {label}
                </Command.Item>
              ))}
            </Command.Group>

            {/* ── Legal & info pages ──────────────────────────────────── */}
            <Command.Group heading={L.info}>
              {[
                { href: `/${locale}/status`,        label: L.status,        icon: "M22 12h-4l-3 9L9 3l-3 9H2" },
                { href: `/${locale}/legal`,         label: L.legal,         icon: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8" },
                { href: `/${locale}/privacy`,       label: L.privacy,       icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
                { href: `/${locale}/accessibility`, label: L.accessibility, icon: "M12 22a10 10 0 100-20 10 10 0 000 20z M12 8v4 M12 16h.01" },
              ].map(({ href, label, icon }) => (
                <Command.Item
                  key={href}
                  onSelect={() => navigate(href)}
                  className={itemCls}
                >
                  <Icon d={icon} />
                  {label}
                </Command.Item>
              ))}
            </Command.Group>

            {/* ── Actions ────────────────────────────────────────────── */}
            <Command.Group heading={L.actions}>
              {/* Track switch: only the other track is offered */}
              {track !== "salesforce" && (
                <Command.Item onSelect={() => run(() => setTrack("salesforce"))} className={itemCls}>
                  <Icon d="M13 10V3L4 14h7v7l9-11h-7z" />
                  {L.switchToSf}
                </Command.Item>
              )}
              {track !== "itops" && (
                <Command.Item onSelect={() => run(() => setTrack("itops"))} className={itemCls}>
                  <Icon d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                  {L.switchToOps}
                </Command.Item>
              )}

              {/* Theme */}
              <Command.Item
                onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}
                className={itemCls}
              >
                <Icon d={resolvedTheme === "dark"
                  ? "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"
                  : "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
                } />
                {resolvedTheme === "dark" ? L.lightMode : L.darkMode}
              </Command.Item>

              {/* Languages: one entry per other language (a rotating toggle
                  made ES unreachable in one step from FR). Each label is in
                  its own language, marked with lang for screen readers; the
                  visitor stays on the current page. */}
              {LANGUAGES.filter((l) => l.code !== locale).map((l) => (
                <Command.Item
                  key={l.code}
                  value={`lang-${l.code} ${l.label}`}
                  keywords={["language", "langue", "idioma", l.code]}
                  onSelect={() => navigate(`/${l.code}${pathname.replace(/^\/(en|fr|es)(?=\/|$)/, "")}`)}
                  className={itemCls}
                >
                  <Icon d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-2.29-2.333A17.9 17.9 0 0 1 8.027 13H4.062a8.008 8.008 0 0 0 5.648 6.667zM10.03 13c.151 2.439.848 4.73 1.97 6.752A15.905 15.905 0 0 0 13.97 13h-3.94zm9.908 0h-3.965a17.9 17.9 0 0 1-1.683 6.667A8.008 8.008 0 0 0 19.938 13z" />
                  <span lang={l.code}>{l.label}</span>
                </Command.Item>
              ))}
            </Command.Group>

            {!cvFirst && linksGroup}
          </Command.List>

          {/* Footer: keyboard legend, hidden on touch screens (no keyboard) */}
          {/* slate-600 / white-70: ≥ 4.5:1 on both panel backgrounds */}
          <div className="border-t border-black/10 dark:border-white/10 px-4 py-2 flex pointer-coarse:hidden items-center gap-4 text-xs text-slate-600 dark:text-white/70">
            <span><kbd className="font-mono">↑↓</kbd> {L.navigate}</span>
            <span><kbd className="font-mono">↵</kbd> {L.select}</span>
            <span><kbd className="font-mono">Esc</kbd> {L.shortcut}</span>
            <span className="ml-auto">{L.alsoShortcut}</span>
          </div>
        </div>
      </Command.Dialog>
    </>
  );
}
