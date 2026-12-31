// content/project-details/legarant-axg-salesforce-deployment.ts
// Per-locale title, hero subtitle, sections and gallery of one project.
// Assembled in content/projectDetails.ts (see that file for the conventions).

import type { ProjectDetails } from "@/content/projectDetails";

const details: ProjectDetails = {
  "slug": "legarant-axg-salesforce-deployment",
  "gallery": [
    {
      "alt": "Overview: AXG, Salesforce and Heroku",
      "altFr": "Vue d'ensemble : AXG, Salesforce et Heroku",
      "altEs": "Vista general: AXG, Salesforce y Heroku",
      "src": "/projects/legarant-axg-salesforce-deployment/cover.webp"
    },
    {
      "alt": "Postman collection: 17 tests run on the standard REST API",
      "altFr": "Collection Postman : 17 tests exécutés sur l'API REST standard",
      "altEs": "Colección de Postman: 17 pruebas ejecutadas sobre la API REST estándar",
      "src": "/projects/legarant-axg-salesforce-deployment/screenshot-4.webp"
    },
    {
      "alt": "Objects synced by Heroku Connect",
      "altFr": "Objets synchronisés par Heroku Connect",
      "altEs": "Objetos sincronizados por Heroku Connect",
      "src": "/projects/legarant-axg-salesforce-deployment/screenshot-3.webp"
    },
    {
      "alt": "Heroku app and its add-ons",
      "altFr": "Application Heroku et ses modules",
      "altEs": "Aplicación Heroku y sus complementos",
      "src": "/projects/legarant-axg-salesforce-deployment/screenshot-2.webp"
    },
    {
      "alt": "Deployment procedure written for the project",
      "altFr": "Procédure de déploiement rédigée pour le projet",
      "altEs": "Procedimiento de despliegue redactado para el proyecto",
      "src": "/projects/legarant-axg-salesforce-deployment/screenshot-7.webp"
    }
  ],
  "locales": {
    "en": {
      "title": "Salesforce deployment with Heroku (Legarant‑AXG)",
      "heroSubtitle": "Integrate AXG into Legarant's Salesforce CRM and deliver the integration layer for a mobile app — Apex REST API, Heroku Connect sync, traceable go-live."
    },
    "fr": {
      "title": "Déploiement Salesforce avec Heroku (Legarant‑AXG)",
      "heroSubtitle": "Intégrer AXG dans le CRM Salesforce de Legarant et livrer la couche d'intégration d'une application mobile — API REST Apex, synchronisation Heroku Connect, mise en production tracée."
    },
    "es": {
      "title": "Despliegue de Salesforce con Heroku (Legarant‑AXG)",
      "heroSubtitle": "Integrar AXG en el CRM Salesforce de Legarant y entregar la capa de integración de una aplicación móvil — API REST Apex, sincronización con Heroku Connect, puesta en producción trazable."
    }
  }
};

export default details;
