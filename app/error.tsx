// app/error.tsx
// -------------
// Root error boundary, for crashes outside app/[locale]/ (e.g. /admin).
// Props from Next.js: error (with .digest for server errors) and reset
// (re-renders the crashed segment without a full reload).

"use client";

import { useEffect, useSyncExternalStore } from "react";

// The browser language does not change during the page's life.
const subscribeNoop = () => () => {};

function getPreferredLocale(): "fr" | "en" | "es" {
  if (typeof window === "undefined") return "en";
  const lang = navigator.language?.toLowerCase() ?? "";
  if (lang.startsWith("fr")) return "fr";
  if (lang.startsWith("es")) return "es";
  return "en";
}

const content = {
  fr: {
    code: "500",
    title: "Une erreur est survenue",
    description: "Quelque chose s'est mal passé côté application.",
    hint: "Vous pouvez réessayer, ou revenir à l'accueil si le problème persiste.",
    retry: "Réessayer",
    home: "Retour à l'accueil",
    href: "/fr",
    altHref: "/en",
    altLabel: "EN",
  },
  en: {
    code: "500",
    title: "Something went wrong",
    description: "An unexpected error occurred in the application.",
    hint: "You can try again, or go back to the home page if the issue persists.",
    retry: "Try again",
    home: "Back to home",
    href: "/en",
    altHref: "/fr",
    altLabel: "FR",
  },
  es: {
    code: "500",
    title: "Se ha producido un error",
    description: "Algo ha fallado en la aplicación.",
    hint: "Puedes volver a intentarlo o volver a la página de inicio si el problema persiste.",
    retry: "Reintentar",
    home: "Volver al inicio",
    href: "/es",
    altHref: "/en",
    altLabel: "EN",
  },
} as const;

// ── Icon: lightning bolt (server error) ────────────────────────────────────
function Icon500() {
  return (
    <svg
      aria-hidden="true"
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      className="mx-auto text-danger-500/50 dark:text-danger-400/40"
    >
      {/* Outer circle */}
      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2" />
      {/* Bolt */}
      <path
        d="M27 10 L18 26 H24 L21 38 L32 22 H26 L27 10Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.15"
      />
    </svg>
  );
}

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // Browser language read after hydration; "en" on the server and during
  // hydration.
  const locale = useSyncExternalStore(subscribeNoop, getPreferredLocale, () => "en" as const);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error("[GlobalError]", error);
    }
  }, [error]);

  const c = content[locale];

  return (
    <div className="min-h-screen grid place-items-center px-6 bg-white dark:bg-[#070B1A] text-slate-900 dark:text-white">
      <div className="w-full max-w-md text-center animate-[fadeIn_0.4s_ease_forwards]">

        <Icon500 />

        <p className="mt-4 text-8xl font-black text-danger-500/25 dark:text-danger-400/20 select-none leading-none">
          {c.code}
        </p>

        <h1 className="mt-4 text-2xl font-semibold">{c.title}</h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-white/60">{c.description}</p>
        <p className="mt-2 text-sm text-slate-400 dark:text-white/40">{c.hint}</p>

        {/* Digest: development only */}
        {error.digest && process.env.NODE_ENV !== "production" && (
          <p className="mt-4 font-mono text-xs text-slate-300 dark:text-white/20">
            digest: {error.digest}
          </p>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-salesforce-500 px-6 py-2.5 text-sm font-medium text-black hover:opacity-90 transition-opacity"
          >
            {c.retry}
          </button>
          <a
            href={c.href}
            className="rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-6 py-2.5 text-sm hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            {c.home}
          </a>
          <a
            href={c.altHref}
            className="rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-6 py-2.5 text-sm hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            {c.altLabel}
          </a>
        </div>

      </div>
    </div>
  );
}
