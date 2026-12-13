// Server component: accents use the `itops:` CSS variant (globals.css), which
// also follows a track switch, so no client JavaScript is needed.

import { getTranslations } from "next-intl/server";
import { pick } from "@/lib/i18n/pick";
import Link from "next/link";

const REPO_URL = "https://github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev";

type StackItem = { name: string; role: string; link?: string };
type StackSection = { title: string; items: StackItem[] };

export default async function ColophonContent({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "colophonPage" });

  // Salesforce by default, IT Ops through the `itops:` variant.
  const arrowClass  = "text-salesforce-500 dark:text-salesforce-400 itops:text-itops-500 itops:dark:text-itops-400";
  const ctaBtnClass = "bg-salesforce-500 text-black hover:opacity-90 itops:bg-itops-600 itops:text-white";

  const labels = {
    breadcrumbHome: t("breadcrumbHome"),
    backHome:       t("backHome"),
    title:          t("title"),
    subtitle: t("subtitle"),
    stackTitle:     t("stackTitle"),
    archTitle:      t("archTitle"),
    cacheTitle:     t("cacheTitle"),
    secTitle:       t("secTitle"),
    openSourceTitle:t("openSourceTitle"),
    sourceNote:     t("sourceNote"),
    learnMore:      t("learnMore"),
    viewLive:       t("viewLive"),
  };

  const stackSections: StackSection[] = [
    {
      title: "Frontend",
      items: [
        { name: "Next.js",      role: pick({ fr: "Framework React (App Router) — pages rendues côté serveur à chaque requête", es: "Framework de React (App Router) — páginas renderizadas en el servidor en cada petición", en: "React framework (App Router) — pages rendered on the server for every request" }, locale), link: "https://nextjs.org" },
        { name: "React",        role: pick({ fr: "Bibliothèque UI — Server & Client Components", es: "Biblioteca de UI — Server & Client Components", en: "UI library — Server & Client Components" }, locale), link: "https://react.dev" },
        { name: "TypeScript",   role: pick({ fr: "Typage statique de bout en bout", es: "Tipado estático de extremo a extremo", en: "End-to-end static typing" }, locale), link: "https://www.typescriptlang.org" },
        { name: "Tailwind CSS 4", role: pick({ fr: "CSS utility-first, configuration CSS-first (`@theme`) — mode sombre via class", es: "CSS utility-first, configuración CSS-first (`@theme`) — modo oscuro vía class", en: "Utility-first CSS, CSS-first configuration (`@theme`) — dark mode via class" }, locale), link: "https://tailwindcss.com" },
        { name: "next-themes",  role: pick({ fr: "Toggle dark/light avec persistance", es: "Selector claro/oscuro con persistencia", en: "Dark/light toggle with persistence" }, locale), link: "https://github.com/pacocoursey/next-themes" },
      ],
    },
    {
      title: "i18n",
      items: [{ name: "next-intl", role: pick({ fr: "Internationalisation EN/FR/ES (App Router, proxy.ts)", es: "Internacionalización EN/FR/ES (App Router, proxy.ts)", en: "EN/FR/ES internationalisation (App Router, proxy.ts)" }, locale), link: "https://next-intl.dev" }],
    },
    {
      title: "Blog",
      items: [
        { name: "@next/mdx",     role: pick({ fr: "Rendu MDX intégré Next.js", es: "Renderizado MDX integrado en Next.js", en: "Next.js MDX rendering" }, locale), link: "https://nextjs.org/docs/app/building-your-application/configuring/mdx" },
        { name: "gray-matter",   role: pick({ fr: "Parsing des frontmatter YAML", es: "Parsing de frontmatter YAML", en: "YAML frontmatter parsing" }, locale), link: "https://github.com/jonschlinkert/gray-matter" },
        { name: "rehype / remark", role: pick({ fr: "Transformation AST HTML + Markdown", es: "Transformación de AST HTML + Markdown", en: "HTML + Markdown AST transformation" }, locale) },
        { name: "shiki",         role: pick({ fr: "Coloration syntaxique côté serveur", es: "Resaltado de sintaxis en el servidor", en: "Server-side syntax highlighting" }, locale), link: "https://shiki.style" },
      ],
    },
    {
      title: "Backend",
      items: [
        { name: "Upstash Redis", role: pick({ fr: "Cache stale-while-revalidate + rate-limiting sur les endpoints d'écriture et sensibles (contact, témoignages, invalidation cache, admin, rapports CSP, health) + historique de disponibilité sur 30 jours", es: "Caché stale-while-revalidate + rate-limiting en los endpoints de escritura y sensibles (contacto, testimonios, invalidación de caché, admin, informes CSP, health) + historial de disponibilidad de 30 días", en: "Stale-while-revalidate cache + rate-limiting on write and sensitive endpoints (contact, testimonials, cache invalidation, admin, CSP reports, health) + 30-day uptime history" }, locale), link: "https://upstash.com" },
        { name: "Formhook",      role: pick({ fr: "Acheminement par email des messages du formulaire de contact — hébergé dans l'UE, aucune persistance côté serveur", es: "Entrega por email de los mensajes del formulario de contacto — alojado en la UE, sin persistencia en el servidor", en: "Email delivery for contact-form messages — EU-hosted, no server-side persistence" }, locale), link: "https://formhook.app" },
      ],
    },
    {
      title: pick({ fr: "Déploiement & Observabilité", es: "Despliegue y Observabilidad", en: "Deployment & Observability" }, locale),
      items: [
        { name: "Vercel",                role: pick({ fr: "Hébergement — CDN mondial, HTTPS automatique, preview deployments", es: "Alojamiento — CDN global, HTTPS automático, despliegues de preview", en: "Hosting — global CDN, automatic HTTPS, preview deployments" }, locale), link: "https://vercel.com" },
      ],
    },
    {
      title: pick({ fr: "CI/CD & Qualité", es: "CI/CD y Calidad", en: "CI/CD & Quality" }, locale),
      items: [
        { name: "GitHub Actions",    role: pick({ fr: "Pipeline CI : build, lint, typecheck, tests unitaires, audit sécurité npm, E2E Playwright, Lighthouse CI", es: "Pipeline de CI: build, lint, typecheck, pruebas unitarias, auditoría de seguridad npm, E2E Playwright, Lighthouse CI", en: "CI pipeline: build, lint, typecheck, unit tests, npm security audit, Playwright E2E, Lighthouse CI" }, locale) },
        { name: "Lighthouse CI",     role: pick({ fr: "Budgets performance & accessibilité sur chaque PR, bloquants en cas de régression", es: "Presupuestos de rendimiento y accesibilidad en cada PR, bloqueantes en caso de regresión", en: "Performance & accessibility budgets on every PR, blocking on regression" }, locale), link: "https://github.com/GoogleChrome/lighthouse-ci" },
        { name: "axe-core / Playwright", role: pick({ fr: "Audit WCAG 2.2 AA automatisé sur 9 routes — zéro tolérance pour les violations critiques", es: "Auditoría WCAG 2.2 AA automatizada en 9 rutas — tolerancia cero para violaciones críticas", en: "Automated WCAG 2.2 AA audit on 9 routes — zero tolerance for critical violations" }, locale), link: "https://github.com/dequelabs/axe-core" },
        { name: "Dependabot",        role: pick({ fr: "Mises à jour npm hebdomadaires (5 groupes), Actions mensuelles — majors next-intl/Tailwind CSS en revue manuelle", es: "Actualizaciones npm semanales (5 grupos), Actions mensuales — versiones mayores de next-intl/Tailwind CSS bajo revisión manual", en: "Weekly npm updates (5 groups), monthly Actions — next-intl/Tailwind CSS majors require manual review" }, locale) },
        { name: "OpenSSF Scorecard", role: pick({ fr: "Score supply chain sécurité hebdomadaire — branch protection, SAST, dependency pinning, signed commits", es: "Puntuación semanal de seguridad de la cadena de suministro — branch protection, SAST, dependency pinning, signed commits", en: "Weekly supply chain security scoring — branch protection, SAST, dependency pinning, signed commits" }, locale), link: "https://scorecard.dev" },
        { name: "Content Publish Safety", role: pick({ fr: "Contrôle quotidien du contenu des projets : aucun projet n'est publié sans ses trois langues", es: "Verificación diaria del contenido de los proyectos: ningún proyecto se publica sin sus tres idiomas", en: "Daily check of the project content: no project goes live without its three languages" }, locale) },
      ],
    },
  ];

  const archDecisions = pick({
    fr: [
        "**One-page landing** avec sections distinctes pour les compétences, l'expérience, les services, les projets et le contact — navigation par ancres.",
        "**Track toggle** côté client (cookie `track`) : un seul composant hero, compétences et services adaptés selon le profil Salesforce ou IT Ops.",
        "**Pages dédiées** pour About, Certifications et Blog — accessibles via la navbar, non dupliquées dans la landing.",
        "**Server Components par défaut** : la mise en page et les contenus sont rendus côté serveur ; les composants interactifs (une soixantaine : navigation, palette de commandes, bascule de profil, formulaires, animations…) sont marqués `use client`.",
        "**Aucune lecture de base de données côté client** : l'historique de disponibilité et le tableau des incidents sont lus dans Redis côté serveur. Les fiches projets sont versionnées dans `content/` et lues en mémoire, sans base de données.",
        "**Blog MDX** : articles écrits en `.mdx` dans `content/blog/posts/{locale}/` — compilés au build, la page étant rendue côté serveur à chaque requête (nonce CSP) ; pas de base de données.",
      ],
    es: [
        "**One-page landing** con secciones diferenciadas para habilidades, experiencia, servicios, proyectos y contacto — navegación por anclas.",
        "**Selector de track** en el cliente (cookie `track`): un único componente hero, con habilidades y servicios adaptados al perfil Salesforce o IT Ops.",
        "**Páginas dedicadas** para About, Certificaciones y Blog — accesibles desde la navbar, sin duplicarse en la landing.",
        "**Server Components por defecto**: el diseño y los contenidos se renderizan en el servidor; los componentes interactivos (unos sesenta: navegación, paleta de comandos, selector de perfil, formularios, animaciones…) están marcados como `use client`.",
        "**Ninguna lectura de base de datos desde el cliente**: el historial de disponibilidad y el panel de incidencias se leen en Redis desde el servidor. Las fichas de proyecto están versionadas en `content/` y se leen en memoria, sin base de datos.",
        "**Blog en MDX**: artículos escritos en `.mdx` dentro de `content/blog/posts/{locale}/` — compilados en el build, con la página renderizada en el servidor en cada petición (nonce CSP); sin base de datos.",
      ],
    en: [
        "**One-page landing** with distinct sections for skills, experience, services, projects, and contact — anchor-based navigation.",
        "**Client-side track toggle** (cookie `track`): a single hero component, skills and services adapt to Salesforce or IT Ops profile.",
        "**Dedicated pages** for About, Certifications, and Blog — accessible via the navbar, not duplicated in the landing.",
        "**Server Components by default**: layout and content are rendered on the server; interactive components (about sixty: navigation, command palette, profile toggle, forms, animations…) are marked `use client`.",
        "**No database reads from the client**: the uptime history and the incident dashboard are read from Redis on the server. Project entries are version-controlled in `content/` and read from memory, with no database.",
        "**MDX Blog**: articles written as `.mdx` files in `content/blog/posts/{locale}/` — compiled at build time, the page itself rendered on the server for every request (CSP nonce); no database.",
      ],
  }, locale);

  const cachePoints = pick({
    fr: [
        "**Upstash Redis** conserve l'historique de disponibilité (un relevé par jour, 30 jours) , le tableau des incidents de l'administration, et met en cache les vues de `/status` avec un TTL de 1 à 5 minutes.",
        "**stale-while-revalidate** : si la donnée est en cache, elle est retournée immédiatement pendant qu'une revalidation asynchrone se déclenche en arrière-plan.",
        "**Invalidation manuelle** : l'endpoint `POST /api/cache/invalidate` (protégé par secret) permet de purger le cache après une mise à jour des données.",
        "**RSS feed** : `Cache-Control: public, max-age=3600, stale-while-revalidate=86400` — 1h en cache CDN, revalidé toutes les 24h.",
        "**ISR (pages HTML)** : non activé sur Vercel CDN par choix de sécurité — le nonce CSP généré par requête (suppression de `'unsafe-inline'`) est incompatible avec un HTML mis en cache.",
      ],
    es: [
        "**Upstash Redis** guarda el historial de disponibilidad (un registro al día, 30 días) , el panel de incidencias de la administración, y almacena en caché las vistas de `/status` con un TTL de 1 a 5 minutos.",
        "**stale-while-revalidate**: si el dato está en caché, se devuelve de inmediato mientras se dispara una revalidación asíncrona en segundo plano.",
        "**Invalidación manual**: el endpoint `POST /api/cache/invalidate` (protegido por secreto) permite purgar la caché tras una actualización de datos.",
        "**RSS feed**: `Cache-Control: public, max-age=3600, stale-while-revalidate=86400` — 1h en caché CDN, revalidado cada 24h.",
        "**ISR (páginas HTML)**: no activado en el CDN de Vercel por decisión de seguridad — el nonce CSP generado por solicitud (eliminación de `'unsafe-inline'`) es incompatible con un HTML cacheado.",
      ],
    en: [
        "**Upstash Redis** keeps the uptime history (one check a day, 30 days) , the admin incident dashboard, and caches the `/status` views with a 1- to 5-minute TTL.",
        "**stale-while-revalidate**: if data is cached, it's returned immediately while an async revalidation runs in the background.",
        "**Manual invalidation**: the `POST /api/cache/invalidate` endpoint (protected by secret) allows purging cache after data updates.",
        "**RSS feed**: `Cache-Control: public, max-age=3600, stale-while-revalidate=86400` — 1h CDN cache, revalidated every 24h.",
        "**ISR (HTML pages)**: disabled on Vercel CDN by security design — the per-request CSP nonce (eliminating `'unsafe-inline'`) is incompatible with cached HTML.",
      ],
  }, locale);

  const secPoints = pick({
    fr: [
        "**CSP nonce-based** : `'unsafe-inline'` retiré de `script-src`. Un nonce cryptographique unique est généré par requête dans le proxy (`proxy.ts`) et appliqué aux scripts d'hydratation de Next.js ; les scripts qu'ils chargent héritent de la confiance via `'strict-dynamic'`. Tout script inline sans nonce est bloqué par le navigateur. Aucun script, style ni cadre tiers n'est autorisé : le site ne charge ni outil de mesure d'audience ni widget externe.",
        "**En-têtes HTTP** dans `next.config.mjs` : HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy étendu, Cross-Origin-Opener-Policy (`same-origin`), Cross-Origin-Resource-Policy (`same-origin`), Report-To, Reporting-Endpoints. Fingerprinting du framework désactivé (`poweredByHeader: false`).",
        "**Contenu des projets versionné** : les fiches projets et leurs visuels sont commités dans le dépôt (les images servies comme fichiers statiques) — aucune base de données n'est exposée pour cette partie.",
        "**Rate-limiting** via Upstash Redis (fenêtre glissante) sur les endpoints sensibles : contact (5 req/10 min), témoignages (3 req/24h), invalidation cache (10 req/min), health check (30 req/min), rapports CSP (20 req/min), panneau admin (5 req/15 min — protection anti brute-force). En production, si Redis **n'est pas configuré** ou **renvoie une erreur**, les routes d'écriture (contact, témoignages, invalidation, `/admin`) refusent la requête (*fail-closed*) ; la recherche, la santé du site et les rapports d'erreurs restent ouverts. Seul un Redis **lent** (plus de 500 ms) laisse passer la requête.",
        "**Honeypot** : champs cachés dans les formulaires de contact et de témoignages — les bots remplissant ces champs reçoivent un 200 silencieux.",
        "**Validation d'origine** : les requêtes API provenant d'origines inconnues sont rejetées en production.",
        "**CORS restreint** : `/api/health` scoped à l'origine du site uniquement — les outils de monitoring opèrent en serveur-à-serveur.",
        "**security.txt** disponible à `/.well-known/security.txt` (RFC 9116) — contact de divulgation responsable.",
        "**Aucun secret** dans les variables `NEXT_PUBLIC_*` — toutes les clés sensibles (token Redis, identifiants admin, secrets HMAC) restent strictement côté serveur.",
        "**Validation externe (tiers neutres)** : [securityheaders.com](https://securityheaders.com/?q=aicha-imene-dahoumane-portfolio.vercel.app&followRedirects=on) · [Mozilla Observatory](https://observatory.mozilla.org/analyze/aicha-imene-dahoumane-portfolio.vercel.app) — posture HTTP vérifiée indépendamment du site.",
      ],
    es: [
        "**CSP basada en nonce**: `'unsafe-inline'` eliminado de `script-src`. Se genera un nonce criptográfico único por solicitud en el proxy (`proxy.ts`) y se aplica a los scripts de hidratación de Next.js; los scripts que estos cargan heredan la confianza mediante `'strict-dynamic'`. Cualquier script inline sin nonce es bloqueado por el navegador. No se autoriza ningún script, estilo ni marco de terceros: el sitio no carga ninguna herramienta de medición de audiencia ni widget externo.",
        "**Cabeceras HTTP** en `next.config.mjs`: HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy extendida, Cross-Origin-Opener-Policy (`same-origin`), Cross-Origin-Resource-Policy (`same-origin`), Report-To, Reporting-Endpoints. Fingerprinting del framework desactivado (`poweredByHeader: false`).",
        "**Contenido de proyectos versionado**: las fichas de proyecto y sus recursos se versionan en el repositorio (las imágenes se sirven como archivos estáticos) — no se expone ninguna base de datos para esta parte.",
        "**Rate-limiting** vía Upstash Redis (ventana deslizante) en los endpoints sensibles: contacto (5 req/10 min), testimonios (3 req/24h), invalidación de caché (10 req/min), health check (30 req/min), informes CSP (20 req/min), panel admin (5 req/15 min — protección anti fuerza bruta). En producción, si Redis **no está configurado** o **devuelve un error**, las rutas de escritura (contacto, testimonios, invalidación, `/admin`) rechazan la solicitud (*fail-closed*); la búsqueda, el estado del sitio y los informes de errores siguen abiertos. Solo un Redis **lento** (más de 500 ms) deja pasar la solicitud.",
        "**Honeypot**: campos ocultos en los formularios de contacto y testimonios — los bots que rellenan estos campos reciben un 200 silencioso.",
        "**Validación de origen**: las solicitudes API procedentes de orígenes desconocidos se rechazan en producción.",
        "**CORS restringido**: `/api/health` limitado únicamente al origen del sitio — las herramientas de monitorización operan servidor a servidor.",
        "**security.txt** disponible en `/.well-known/security.txt` (RFC 9116) — contacto de divulgación responsable.",
        "**Ningún secreto** en las variables `NEXT_PUBLIC_*` — todas las claves sensibles (token de Redis, credenciales de admin, secretos HMAC) permanecen estrictamente en el servidor.",
        "**Validación externa (terceros neutrales)**: [securityheaders.com](https://securityheaders.com/?q=aicha-imene-dahoumane-portfolio.vercel.app&followRedirects=on) · [Mozilla Observatory](https://observatory.mozilla.org/analyze/aicha-imene-dahoumane-portfolio.vercel.app) — postura HTTP verificada de forma independiente al sitio.",
      ],
    en: [
        "**Nonce-based CSP**: `'unsafe-inline'` removed from `script-src`. A unique cryptographic nonce is generated per request in the proxy (`proxy.ts`) and applied to Next.js hydration scripts; scripts they load inherit trust through `'strict-dynamic'`. Any inline script without a nonce is blocked by the browser. No third-party script, style or frame is allowed: the site loads no audience-measurement tool and no external widget.",
        "**HTTP headers** in `next.config.mjs`: HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, extended Permissions-Policy, Cross-Origin-Opener-Policy (`same-origin`), Cross-Origin-Resource-Policy (`same-origin`), Report-To, Reporting-Endpoints. Framework fingerprinting disabled (`poweredByHeader: false`).",
        "**Version-controlled project content**: project entries and their assets are committed to the repo (images served as static files) — no database is exposed for this part.",
        "**Rate-limiting** via Upstash Redis (sliding window) on sensitive endpoints: contact (5 req/10 min), testimonials (3 req/24h), cache invalidation (10 req/min), health check (30 req/min), CSP reports (20 req/min), admin panel (5 req/15 min — brute-force protection). In production, if Redis is **not configured** or **returns an error**, write routes (contact, testimonials, invalidation, `/admin`) refuse the request (fail-closed); search, site health and error reports stay open. Only a **slow** Redis (over 500 ms) lets the request through.",
        "**Honeypot fields** on contact and testimonial forms — bots filling hidden fields receive a silent 200 response.",
        "**Origin validation**: API requests from unknown origins are rejected in production.",
        "**CORS restricted**: `/api/health` scoped to the site origin only — monitoring tools call server-to-server, no browser CORS needed.",
        "**security.txt** at `/.well-known/security.txt` (RFC 9116) — responsible disclosure contact.",
        "**No secrets in `NEXT_PUBLIC_*`** — all sensitive keys (Redis token, admin credentials, HMAC secrets) remain strictly server-side.",
        "**External validation (neutral third parties)**: [securityheaders.com](https://securityheaders.com/?q=aicha-imene-dahoumane-portfolio.vercel.app&followRedirects=on) · [Mozilla Observatory](https://observatory.mozilla.org/analyze/aicha-imene-dahoumane-portfolio.vercel.app) — HTTP security posture verified independently from the site.",
      ],
  }, locale);

  function renderMarkdown(text: string): React.ReactNode[] {
    const regex = /\*\*(.*?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
    const result: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let key = 0;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) result.push(<span key={key++}>{text.slice(lastIndex, match.index)}</span>);
      if (match[1] !== undefined) {
        result.push(<strong key={key++} className="font-semibold text-slate-900 dark:text-white">{match[1]}</strong>);
      } else {
        result.push(<a key={key++} href={match[3]} target="_blank" rel="noopener noreferrer" className="tap-target underline underline-offset-4 hover:opacity-70 soft-ring rounded-sm">{match[2]}</a>);
      }
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) result.push(<span key={key++}>{text.slice(lastIndex)}</span>);
    return result;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">

      <nav aria-label={t("breadcrumb")} className="mb-6 flex items-center gap-2 text-sm text-muted-2">
        <Link href={`/${locale}`} className="tap-target hover:underline soft-ring rounded-sm px-1">{labels.breadcrumbHome}</Link>
        <span aria-hidden="true">›</span>
        <span className="text-muted">{labels.title}</span>
      </nav>

      <h1 className="text-3xl font-semibold">{labels.title}</h1>
      <p className="mt-3 text-muted">{labels.subtitle}</p>

      {/* Stack */}
      <section aria-labelledby="section-stack" className="mt-12">
        <h2 id="section-stack" className="text-xl font-semibold">{labels.stackTitle}</h2>
        <div className="mt-6 space-y-8">
          {stackSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-2 mb-3">{section.title}</h3>
              <div className="rounded-2xl border border-black/10 dark:border-white/10 overflow-hidden">
                {section.items.map((item, idx) => (
                  <div key={item.name} className={`flex items-start gap-4 px-5 py-4 ${idx < section.items.length - 1 ? "border-b border-black/5 dark:border-white/5" : ""}`}>
                    <div className="w-40 shrink-0">
                      {item.link ? (
                        <a href={item.link} target="_blank" rel="noreferrer noopener" className="tap-target font-medium text-sm hover:underline underline-offset-4 soft-ring rounded-sm">
                          {item.name}<span aria-hidden="true"> ↗</span>
                        </a>
                      ) : (
                        <span className="font-medium text-sm">{item.name}</span>
                      )}
                    </div>
                    <div className="text-sm text-muted flex-1">{item.role}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section aria-labelledby="section-arch" className="mt-14">
        <h2 id="section-arch" className="text-xl font-semibold">{labels.archTitle}</h2>
        <ul className="mt-5 space-y-3">
          {archDecisions.map((d, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
              <span className={`mt-1 shrink-0 ${arrowClass}`}>→</span>
              <span>{renderMarkdown(d)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Cache */}
      <section aria-labelledby="section-cache" className="mt-14">
        <h2 id="section-cache" className="text-xl font-semibold">{labels.cacheTitle}</h2>
        <ul className="mt-5 space-y-3">
          {cachePoints.map((p, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
              <span className={`mt-1 shrink-0 ${arrowClass}`}>→</span>
              <span>{renderMarkdown(p)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Security */}
      <section aria-labelledby="section-sec" className="mt-14">
        <h2 id="section-sec" className="text-xl font-semibold">{labels.secTitle}</h2>
        <ul className="mt-5 space-y-3">
          {secPoints.map((p, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
              <span className="mt-1 shrink-0 text-emerald-500 dark:text-emerald-400">→</span>
              <span>{renderMarkdown(p)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Source code */}
      <section aria-labelledby="section-oss" className="mt-14">
        <h2 id="section-oss" className="text-xl font-semibold">{labels.openSourceTitle}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{labels.sourceNote}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={REPO_URL} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-5 py-2 text-sm hover:bg-black/10 dark:hover:bg-white/10 soft-ring">
            {labels.learnMore}<span aria-hidden="true"> ↗</span>
          </a>
          <a href={`/${locale}`} target="_blank" rel="noreferrer noopener" className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium soft-ring ${ctaBtnClass}`}>
            {labels.viewLive}<span aria-hidden="true"> ↗</span>
          </a>
        </div>
      </section>

      {/* Back */}
      <div className="mt-14 border-t border-black/10 dark:border-white/10 pt-8">
        <Link href={`/${locale}`} className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-5 py-2 text-sm hover:bg-black/10 dark:hover:bg-white/10 soft-ring">
          ← {labels.backHome}
        </Link>
      </div>
    </div>
  );
}
