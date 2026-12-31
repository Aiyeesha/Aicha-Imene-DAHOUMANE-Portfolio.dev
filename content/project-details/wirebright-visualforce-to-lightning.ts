// content/project-details/wirebright-visualforce-to-lightning.ts
// Per-locale title, hero subtitle, sections and gallery of one project.
// Assembled in content/projectDetails.ts (see that file for the conventions).

import type { ProjectDetails } from "@/content/projectDetails";

const details: ProjectDetails = {
  "slug": "wirebright-visualforce-to-lightning",
  "gallery": [
    {
      "alt": "Before: the home page in Salesforce Classic",
      "altFr": "Avant : l'accueil en Salesforce Classic",
      "altEs": "Antes: la página de inicio en Salesforce Classic",
      "src": "/projects/wirebright-visualforce-to-lightning/cover.webp"
    },
    {
      "alt": "After: the home page in Lightning Experience",
      "altFr": "Après : l'accueil en Lightning Experience",
      "altEs": "Después: la página de inicio en Lightning Experience",
      "src": "/projects/wirebright-visualforce-to-lightning/screenshot-2.webp"
    },
    {
      "alt": "Review of what to migrate: JavaScript buttons and Visualforce pages",
      "altFr": "Analyse des éléments à migrer : boutons JavaScript et pages Visualforce",
      "altEs": "Análisis de los elementos por migrar: botones JavaScript y páginas Visualforce",
      "src": "/projects/wirebright-visualforce-to-lightning/screenshot-14.webp"
    },
    {
      "alt": "LWC component that searches opportunities",
      "altFr": "Composant LWC de recherche d'opportunités",
      "altEs": "Componente LWC de búsqueda de oportunidades",
      "src": "/projects/wirebright-visualforce-to-lightning/screenshot-4.webp"
    },
    {
      "alt": "“Update Status to Contacted” action in the lead menu",
      "altFr": "Action « Update Status to Contacted » dans le menu du prospect",
      "altEs": "Acción «Update Status to Contacted» en el menú del prospecto",
      "src": "/projects/wirebright-visualforce-to-lightning/screenshot-10.webp"
    },
    {
      "alt": "Lead moved to the “Working - Contacted” status",
      "altFr": "Prospect passé au statut « Working - Contacted »",
      "altEs": "Prospecto en estado «Working - Contacted»",
      "src": "/projects/wirebright-visualforce-to-lightning/screenshot-13.webp"
    }
  ],
  "locales": {
    "en": {
      "title": "Visualforce to Lightning migration (WireBrite)",
      "heroSubtitle": "Full scoping of a Salesforce Classic → Lightning migration: component inventory, a decomposed estimate (17 days), a per-component risk matrix, a tooled diagnostic, then a prototype of the two most critical components (LWC + Aura Quick Action)."
    },
    "fr": {
      "title": "Migration Visualforce vers Lightning (WireBrite Consulting)",
      "heroSubtitle": "Cadrage complet d'une migration Salesforce Classic → Lightning : inventaire des composants, chiffrage décomposé (17 jours), matrice de risques par composant, diagnostic outillé, puis prototype des deux composants les plus critiques (LWC + Aura Quick Action)."
    },
    "es": {
      "title": "Migración de Visualforce a Lightning (WireBrite)",
      "heroSubtitle": "Encuadre completo de una migración de Salesforce Classic → Lightning: inventario de componentes, una estimación descompuesta (17 días), una matriz de riesgos por componente, un diagnóstico apoyado en herramientas, y luego un prototipo de los dos componentes más críticos (LWC + Aura Quick Action)."
    }
  }
};

export default details;
