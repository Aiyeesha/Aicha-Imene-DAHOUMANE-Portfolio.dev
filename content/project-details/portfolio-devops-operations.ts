// content/project-details/portfolio-devops-operations.ts
// Per-locale title, hero subtitle, sections and gallery of one project.
// Assembled in content/projectDetails.ts (see that file for the conventions).
//
// Every fact below is checked against the repository: .github/workflows/*,
// vercel.json, proxy.ts, lib/health.ts, lib/uptime.ts, lib/incidents.ts,
// lib/incidentPlaybooks.ts, instrumentation.ts. Screenshots: taken from
// production on 2026-12-13 (status page, GitHub Actions, /api/health). Update this page when one
// of them changes.

import type { ProjectDetails } from "@/content/projectDetails";

const details: ProjectDetails = {
  "slug": "portfolio-devops-operations",
  "gallery": [
    {
      "alt": "Cover",
      "src": "/projects/portfolio-devops-operations/cover.svg"
    },
    {
      "alt": "Public status page: per-service state, latency and 30-day availability",
      "altFr": "Page de statut publique : état de chaque service, latence et disponibilité sur 30 jours",
      "altEs": "Página de estado pública: estado de cada servicio, latencia y disponibilidad a 30 días",
      "src": "/projects/portfolio-devops-operations/screenshot-1.webp"
    },
    {
      "alt": "GitHub Actions: CI, CodeQL, Scorecard, content safety and drift check runs",
      "altFr": "GitHub Actions : exécutions de la CI, de CodeQL, de Scorecard, du contrôle de contenu et du contrôle de dérive",
      "altEs": "GitHub Actions: ejecuciones de la CI, CodeQL, Scorecard, el control de contenido y el control de desvíos",
      "src": "/projects/portfolio-devops-operations/screenshot-2.webp"
    },
    {
      "alt": "Scheduled drift check run comparing production with main",
      "altFr": "Exécution planifiée du contrôle de dérive comparant la production à main",
      "altEs": "Ejecución programada del control de desvíos que compara producción con main",
      "src": "/projects/portfolio-devops-operations/screenshot-3.webp"
    },
    {
      "alt": "GET /api/health JSON response with the time of the last stored cron check",
      "altFr": "Réponse JSON de GET /api/health avec l'heure du dernier contrôle cron enregistré",
      "altEs": "Respuesta JSON de GET /api/health con la hora del último control cron registrado",
      "src": "/projects/portfolio-devops-operations/screenshot-4.webp"
    }
  ],
  "locales": {
    "en": {
      "title": "This portfolio, run like a production service",
      "heroSubtitle": "CI with security gates, a strict per-request CSP, daily monitoring, drift detection and an incident runbook — on the site you are reading",
      "sections": [
        {
          "type": "text",
          "title": "Context",
          "body": "A portfolio is usually a static page deployed once and forgotten. I chose to run this one as I would run a production service: every change goes through the same automated checks, the live site is monitored every day, a drift between production and the main branch is detected, and an incident has a written procedure. It is a personal project, built and operated alone, and the source code is public on GitHub."
        },
        {
          "type": "bullets",
          "title": "Continuous integration (GitHub Actions)",
          "items": [
            "On every push and Pull Request: secret scan with gitleaks (with a self-test proving the rules still detect a secret), lint, type checking, unit tests with coverage and a production build",
            "End-to-end tests with Playwright and a Lighthouse CI budget that fails the run below 0.9 in accessibility and 0.85 in SEO",
            "CodeQL code analysis on every change and every week, OpenSSF Scorecard every week",
            "Third-party actions pinned to a commit SHA, least-privilege workflow permissions",
            "A pre-commit hook refuses the commit when gitleaks is missing, so a secret is stopped before it reaches the repository"
          ]
        },
        {
          "type": "bullets",
          "title": "Runtime security",
          "items": [
            "Content Security Policy generated for each request with a nonce and strict-dynamic, frame-ancestors 'none' and object-src 'none'; a Trusted Types policy runs in report-only mode",
            "CSP violations are reported to a dedicated endpoint, rate limited and stripped of query strings",
            "HSTS for two years, X-Frame-Options DENY, a restrictive Permissions-Policy, COOP and CORP same-origin",
            "Write endpoints (contact form) check the request origin, cap the body size, validate it with a strict schema and are rate limited per pseudonymized IP",
            "A security.txt file with an expiry date and a public acknowledgments page"
          ]
        },
        {
          "type": "bullets",
          "title": "Monitoring and alerting",
          "items": [
            "A Vercel cron job runs every day at 08:00 UTC, authenticated by a secret compared in constant time",
            "It runs four real checks (Redis cache, contact form delivery, content integrity, integrity of the Security project cluster), each with a 4-second timeout, and stores the result in a 30-day uptime history",
            "A public status page and a JSON health endpoint show the last recorded state and the checks passed over 30 days",
            "When a service is not operational, an alert is posted to a webhook; unexpected server errors raise a rate-limited alert too",
            "A daily workflow checks that production runs the latest commit of main, and that the monitoring data is less than 48 hours old"
          ]
        },
        {
          "type": "bullets",
          "title": "Incident management",
          "items": [
            "A private incident dashboard, protected by Basic authentication with a brute-force lockout that refuses access when its counter is unavailable",
            "Each incident gets a severity, a status and a checklist prefilled from one of the six playbooks taken from my public incident-response-playbook repository, which holds seven",
            "An operations runbook in the repository (docs/RUNBOOK.md): site down, failed health check, stale monitoring, production drift, CSP reports and a leaked secret, each with its steps and the rollback first",
            "A daily content check blocks the publication of anything that must stay private"
          ]
        },
        {
          "type": "bullets",
          "title": "Decisions & limitations",
          "items": [
            "The per-request CSP nonce makes every page dynamic: no page is served from the CDN cache. I accept a slower first byte in exchange for a strict script policy; a hash-based policy on static pages is the next step I would evaluate",
            "Styles still allow 'unsafe-inline', a common trade-off with the styling stack",
            "Monitoring runs once a day: enough for a portfolio, not for a service with an availability commitment",
            "The website, the blog and the service worker have no dedicated check: the status page lists them apart, without a status",
            "The incident dashboard is designed for one administrator, not for concurrent editors"
          ]
        },
        {
          "type": "metrics",
          "title": "In figures",
          "items": [
            { "label": "Automated workflows", "value": "5", "note": "CI, CodeQL, Scorecard, content safety, drift check" },
            { "label": "Real checks every day", "value": "4", "note": "30-day uptime history" },
            { "label": "Incident playbooks", "value": "6", "note": "Prefilled checklists" }
          ]
        }
      ]
    },
    "fr": {
      "title": "Ce portfolio, exploité comme un service en production",
      "heroSubtitle": "CI avec contrôles de sécurité, CSP stricte à chaque requête, supervision quotidienne, détection de dérive et procédure d'incident — sur le site que vous lisez",
      "sections": [
        {
          "type": "text",
          "title": "Contexte",
          "body": "Un portfolio est souvent une page statique déployée une fois puis oubliée. J'ai choisi d'exploiter celui-ci comme un service en production : chaque modification passe par les mêmes contrôles automatiques, le site en ligne est supervisé chaque jour, un écart entre la production et la branche main est détecté, et un incident a une procédure écrite. C'est un projet personnel, construit et exploité seule, et le code source est public sur GitHub."
        },
        {
          "type": "bullets",
          "title": "Intégration continue (GitHub Actions)",
          "items": [
            "À chaque push et Pull Request : recherche de secrets avec gitleaks (avec un auto-test qui prouve que les règles détectent encore un secret), lint, vérification des types, tests unitaires avec couverture et build de production",
            "Tests de bout en bout avec Playwright et un budget Lighthouse CI qui fait échouer l'exécution sous 0,9 en accessibilité et 0,85 en SEO",
            "Analyse de code CodeQL à chaque modification et chaque semaine, OpenSSF Scorecard chaque semaine",
            "Actions tierces épinglées sur un SHA de commit, permissions des workflows au strict minimum",
            "Un hook pre-commit refuse le commit si gitleaks est absent : un secret est arrêté avant d'atteindre le dépôt"
          ]
        },
        {
          "type": "bullets",
          "title": "Sécurité à l'exécution",
          "items": [
            "Content Security Policy générée à chaque requête avec un nonce et strict-dynamic, frame-ancestors 'none' et object-src 'none' ; une politique Trusted Types tourne en mode rapport seul",
            "Les violations de CSP sont remontées à un endpoint dédié, limité en débit et débarrassé des paramètres d'URL",
            "HSTS sur deux ans, X-Frame-Options DENY, Permissions-Policy restrictive, COOP et CORP en same-origin",
            "Les endpoints d'écriture (formulaire de contact) vérifient l'origine de la requête, plafonnent la taille du corps, le valident avec un schéma strict et sont limités en débit par IP pseudonymisée",
            "Un fichier security.txt avec date d'expiration et une page publique de remerciements"
          ]
        },
        {
          "type": "bullets",
          "title": "Supervision et alertes",
          "items": [
            "Une tâche cron Vercel s'exécute chaque jour à 08:00 UTC, authentifiée par un secret comparé en temps constant",
            "Elle exécute quatre contrôles réels (cache Redis, envoi du formulaire de contact, intégrité du contenu, intégrité du groupe de projets Sécurité), chacun avec un délai de 4 secondes, et enregistre le résultat dans un historique de disponibilité de 30 jours",
            "Une page de statut publique et un endpoint JSON de santé affichent le dernier état relevé et les contrôles réussis sur 30 jours",
            "Quand un service n'est pas opérationnel, une alerte part vers un webhook ; les erreurs serveur inattendues déclenchent aussi une alerte, limitée en débit",
            "Un workflow quotidien vérifie que la production exécute le dernier commit de main et que les données de supervision ont moins de 48 heures"
          ]
        },
        {
          "type": "bullets",
          "title": "Gestion des incidents",
          "items": [
            "Un tableau de bord d'incidents privé, protégé par authentification Basic avec un verrou anti-force brute qui refuse l'accès si son compteur est indisponible",
            "Chaque incident a une gravité, un statut et une checklist préremplie à partir de l'un des six playbooks repris de mon dépôt public incident-response-playbook, qui en compte sept",
            "Un runbook d'exploitation dans le dépôt (docs/RUNBOOK.md) : site indisponible, contrôle de santé en échec, supervision périmée, dérive de la production, rapports CSP et secret divulgué, chacun avec ses étapes et le retour arrière en premier",
            "Un contrôle quotidien du contenu bloque la publication de ce qui doit rester privé"
          ]
        },
        {
          "type": "bullets",
          "title": "Choix & limites",
          "items": [
            "Le nonce CSP par requête rend chaque page dynamique : aucune page n'est servie depuis le cache du CDN. J'accepte un premier octet plus lent en échange d'une politique de scripts stricte ; une politique par hash sur des pages statiques est la prochaine piste que j'évaluerais",
            "Les styles autorisent encore 'unsafe-inline', un compromis courant avec la chaîne de styles utilisée",
            "La supervision tourne une fois par jour : suffisant pour un portfolio, pas pour un service avec un engagement de disponibilité",
            "Le site, le blog et le service worker n'ont pas de contrôle dédié : la page de statut les liste à part, sans statut",
            "Le tableau de bord d'incidents est conçu pour une seule administratrice, pas pour plusieurs éditeurs simultanés"
          ]
        },
        {
          "type": "metrics",
          "title": "En chiffres",
          "items": [
            { "label": "Workflows automatisés", "value": "5", "note": "CI, CodeQL, Scorecard, sûreté du contenu, détection de dérive" },
            { "label": "Contrôles réels chaque jour", "value": "4", "note": "Historique de disponibilité sur 30 jours" },
            { "label": "Playbooks d'incident", "value": "6", "note": "Checklists préremplies" }
          ]
        }
      ]
    },
    "es": {
      "title": "Este portfolio, operado como un servicio en producción",
      "heroSubtitle": "CI con controles de seguridad, CSP estricta en cada petición, supervisión diaria, detección de desvíos y procedimiento de incidentes — en el sitio que estás leyendo",
      "sections": [
        {
          "type": "text",
          "title": "Contexto",
          "body": "Un portfolio suele ser una página estática que se despliega una vez y se olvida. Decidí operar este como un servicio en producción: cada cambio pasa por los mismos controles automáticos, el sitio en línea se supervisa cada día, se detecta cualquier desvío entre producción y la rama main, y un incidente tiene un procedimiento escrito. Es un proyecto personal, construido y operado por mí sola, y el código fuente es público en GitHub."
        },
        {
          "type": "bullets",
          "title": "Integración continua (GitHub Actions)",
          "items": [
            "En cada push y Pull Request: búsqueda de secretos con gitleaks (con una autoprueba que demuestra que las reglas siguen detectando un secreto), lint, comprobación de tipos, pruebas unitarias con cobertura y build de producción",
            "Pruebas de extremo a extremo con Playwright y un presupuesto de Lighthouse CI que hace fallar la ejecución por debajo de 0,9 en accesibilidad y 0,85 en SEO",
            "Análisis de código CodeQL en cada cambio y cada semana, OpenSSF Scorecard cada semana",
            "Acciones de terceros fijadas a un SHA de commit, permisos de los workflows al mínimo necesario",
            "Un hook pre-commit rechaza el commit si falta gitleaks: un secreto se detiene antes de llegar al repositorio"
          ]
        },
        {
          "type": "bullets",
          "title": "Seguridad en ejecución",
          "items": [
            "Content Security Policy generada en cada petición con un nonce y strict-dynamic, frame-ancestors 'none' y object-src 'none'; una política Trusted Types funciona en modo solo informe",
            "Las violaciones de CSP se envían a un endpoint dedicado, con límite de frecuencia y sin parámetros de URL",
            "HSTS de dos años, X-Frame-Options DENY, Permissions-Policy restrictiva, COOP y CORP en same-origin",
            "Los endpoints de escritura (formulario de contacto) comprueban el origen de la petición, limitan el tamaño del cuerpo, lo validan con un esquema estricto y tienen límite de frecuencia por IP seudonimizada",
            "Un archivo security.txt con fecha de caducidad y una página pública de agradecimientos"
          ]
        },
        {
          "type": "bullets",
          "title": "Supervisión y alertas",
          "items": [
            "Una tarea cron de Vercel se ejecuta cada día a las 08:00 UTC, autenticada con un secreto comparado en tiempo constante",
            "Ejecuta cuatro comprobaciones reales (caché Redis, envío del formulario de contacto, integridad del contenido, integridad del grupo de proyectos de Seguridad), cada una con un tiempo límite de 4 segundos, y guarda el resultado en un historial de disponibilidad de 30 días",
            "Una página de estado pública y un endpoint JSON de salud muestran el estado actual y la disponibilidad en 30 días",
            "Cuando un servicio no está operativo, se envía una alerta a un webhook; los errores de servidor inesperados también generan una alerta, con límite de frecuencia",
            "Un workflow diario comprueba que producción ejecuta el último commit de main y que los datos de supervisión tienen menos de 48 horas"
          ]
        },
        {
          "type": "bullets",
          "title": "Gestión de incidentes",
          "items": [
            "Un panel de incidentes privado, protegido con autenticación Basic y un bloqueo contra fuerza bruta que deniega el acceso si su contador no está disponible",
            "Cada incidente tiene una gravedad, un estado y una checklist rellenada a partir de uno de los seis playbooks tomados de mi repositorio público incident-response-playbook, que contiene siete",
            "Un runbook de operaciones en el repositorio (docs/RUNBOOK.md): sitio caído, control de salud fallido, supervisión desactualizada, desvío de producción, informes CSP y secreto filtrado, cada uno con sus pasos y la reversión primero",
            "Un control diario del contenido bloquea la publicación de lo que debe seguir siendo privado"
          ]
        },
        {
          "type": "bullets",
          "title": "Decisiones y límites",
          "items": [
            "El nonce de CSP por petición hace que cada página sea dinámica: ninguna página se sirve desde la caché del CDN. Acepto un primer byte más lento a cambio de una política de scripts estricta; una política por hash en páginas estáticas es el siguiente paso que evaluaría",
            "Los estilos todavía permiten 'unsafe-inline', un compromiso habitual con la cadena de estilos utilizada",
            "La supervisión se ejecuta una vez al día: suficiente para un portfolio, no para un servicio con un compromiso de disponibilidad",
            "El sitio, el blog y el service worker no tienen una comprobación propia: la página de estado los lista aparte, sin estado",
            "El panel de incidentes está pensado para una sola administradora, no para varios editores a la vez"
          ]
        },
        {
          "type": "metrics",
          "title": "En cifras",
          "items": [
            { "label": "Workflows automatizados", "value": "5", "note": "CI, CodeQL, Scorecard, seguridad del contenido, detección de desvíos" },
            { "label": "Comprobaciones reales cada día", "value": "4", "note": "Historial de disponibilidad de 30 días" },
            { "label": "Playbooks de incidentes", "value": "6", "note": "Checklists rellenadas" }
          ]
        }
      ]
    }
  }
};

export default details;
