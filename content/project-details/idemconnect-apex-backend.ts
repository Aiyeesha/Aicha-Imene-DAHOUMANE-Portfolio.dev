// content/project-details/idemconnect-apex-backend.ts
// Per-locale title, hero subtitle, sections and gallery of one project.
// Assembled in content/projectDetails.ts (see that file for the conventions).

import type { ProjectDetails } from "@/content/projectDetails";

const details: ProjectDetails = {
  "slug": "idemconnect-apex-backend",
  "gallery": [
    {
      "alt": "Cover",
      "src": "/projects/idemconnect-apex-backend/cover.webp"
    },
    {
      "alt": "AccountReminderBatch: query selecting accounts without orders",
      "altFr": "AccountReminderBatch : requête qui sélectionne les comptes sans commande",
      "altEs": "AccountReminderBatch: consulta que selecciona las cuentas sin pedidos",
      "src": "/projects/idemconnect-apex-backend/screenshot-1.webp"
    },
    {
      "alt": "Traceability matrix: each business rule, its code and its tests",
      "altFr": "Matrice de traçabilité : chaque règle métier, son code et ses tests",
      "altEs": "Matriz de trazabilidad: cada regla de negocio, su código y sus pruebas",
      "src": "/projects/idemconnect-apex-backend/screenshot-9.webp"
    },
    {
      "alt": "Architecture diagram: trigger, handlers, batch and scheduler",
      "altFr": "Schéma d'architecture : trigger, handlers, batch et scheduler",
      "altEs": "Esquema de arquitectura: trigger, handlers, batch y scheduler",
      "src": "/projects/idemconnect-apex-backend/screenshot-10.webp"
    },
    {
      "alt": "OrderTrigger: the trigger only calls the handlers",
      "altFr": "OrderTrigger : le trigger appelle seulement les handlers",
      "altEs": "OrderTrigger: el trigger solo llama a los handlers",
      "src": "/projects/idemconnect-apex-backend/screenshot-11.webp"
    },
    {
      "alt": "OrderValidationHandler: blocks the activation of an order without products",
      "altFr": "OrderValidationHandler : bloque l'activation d'une commande sans produit",
      "altEs": "OrderValidationHandler: bloquea la activación de un pedido sin productos",
      "src": "/projects/idemconnect-apex-backend/screenshot-12.webp"
    },
    {
      "alt": "OrderInsertionHandler: marks the account as active",
      "altFr": "OrderInsertionHandler : passe le compte en actif",
      "altEs": "OrderInsertionHandler: marca la cuenta como activa",
      "src": "/projects/idemconnect-apex-backend/screenshot-13.webp"
    }
  ],
  "locales": {
    "en": {
      "title": "Apex backend development (iDEM Connect)",
      "heroSubtitle": "A full Apex backend for iDEM Connect's sales force: trigger + handlers, monthly batch, scheduler, 3 business rules, end-to-end CRUD/FLS security, 23 tests, 90% org-wide coverage."
    },
    "fr": {
      "title": "Développement backend Apex (iDEM Connect)",
      "heroSubtitle": "Backend Apex complet pour la force de vente d'iDEM Connect : trigger + handlers, batch mensuel, scheduler, 3 règles métier, sécurité CRUD/FLS de bout en bout, 23 tests, 90 % de couverture org-wide."
    },
    "es": {
      "title": "Desarrollo backend Apex (iDEM Connect)",
      "heroSubtitle": "Un backend Apex completo para el equipo de ventas de iDEM Connect: trigger + handlers, batch mensual, scheduler, 3 reglas de negocio, seguridad CRUD/FLS de extremo a extremo, 23 tests, 90% de cobertura a nivel de org."
    }
  }
};

export default details;
