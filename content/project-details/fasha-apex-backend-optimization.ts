// content/project-details/fasha-apex-backend-optimization.ts
// Per-locale title, hero subtitle, sections and gallery of one project.
// Assembled in content/projectDetails.ts (see that file for the conventions).

import type { ProjectDetails } from "@/content/projectDetails";

const details: ProjectDetails = {
  "slug": "fasha-apex-backend-optimization",
  "gallery": [
    {
      "alt": "Apex tests: 14 passed, 80 to 100% coverage per class",
      "altFr": "Tests Apex : 14 tests réussis, 80 à 100 % de couverture par classe",
      "altEs": "Pruebas Apex: 14 superadas, del 80 al 100 % de cobertura por clase",
      "src": "/projects/fasha-apex-backend-optimization/cover.webp"
    },
    {
      "alt": "Initial architecture, with the flaws I found",
      "altFr": "Architecture de départ, avec les défauts relevés",
      "altEs": "Arquitectura inicial, con los defectos detectados",
      "src": "/projects/fasha-apex-backend-optimization/screenshot-3.webp"
    },
    {
      "alt": "Target architecture: trigger, handler, service and asynchronous jobs",
      "altFr": "Architecture cible : déclencheur, handler, service et traitements asynchrones",
      "altEs": "Arquitectura final: trigger, handler, servicio y procesos asíncronos",
      "src": "/projects/fasha-apex-backend-optimization/screenshot-6.webp"
    },
    {
      "alt": "A single trigger on Order, with no business logic",
      "altFr": "Un seul déclencheur sur Order, sans logique métier",
      "altEs": "Un solo trigger en Order, sin lógica de negocio",
      "src": "/projects/fasha-apex-backend-optimization/screenshot-14.webp"
    },
    {
      "alt": "Service that calculates revenue per account",
      "altFr": "Service de calcul du chiffre d'affaires par compte",
      "altEs": "Servicio de cálculo de la facturación por cuenta",
      "src": "/projects/fasha-apex-backend-optimization/screenshot-10.webp"
    },
    {
      "alt": "Batch job scheduled every Sunday at 10 p.m.",
      "altFr": "Traitement par lot planifié chaque dimanche à 22 h",
      "altEs": "Proceso por lotes programado cada domingo a las 22 h",
      "src": "/projects/fasha-apex-backend-optimization/screenshot-11.webp"
    }
  ],
  "locales": {
    "en": {
      "title": "Apex backend optimization (FASHA)",
      "heroSubtitle": "Taking over FASHA's Apex backend (training scenario): two bugs diagnosed down to root cause (a trigger that breaks at 100 orders, a calculation that is silently wrong on bulk import), a full refactor into a bulk-safe handler pattern, the weekly batch moved to async, >85% coverage."
    },
    "fr": {
      "title": "Optimisation du backend Apex (FASHA)",
      "heroSubtitle": "Reprise du backend Apex de FASHA (scénario de formation) : deux bugs diagnostiqués jusqu'à leur cause racine (trigger qui casse à 100 commandes, calcul silencieusement faux à l'import en masse), refactoring complet en pattern handler bulk-safe, batch hebdomadaire passé en asynchrone, couverture > 85 %."
    },
    "es": {
      "title": "Optimización de un backend Apex (FASHA)",
      "heroSubtitle": "Hacerse cargo del backend Apex de FASHA (escenario de formación): dos errores diagnosticados hasta su causa raíz (un trigger que se rompe con 100 pedidos, un cálculo silenciosamente incorrecto en la importación masiva), refactorización completa a un patrón handler bulk-safe, el batch semanal pasado a asíncrono, cobertura >85%."
    }
  }
};

export default details;
