// content/project-details/legarant-axg-salesforce-deployment.ts
// Per-locale title, hero subtitle, sections and gallery of one project.
// Assembled in content/projectDetails.ts (see that file for the conventions).

import type { ProjectDetails } from "@/content/projectDetails";

const details: ProjectDetails = {
  "slug": "legarant-axg-salesforce-deployment",
  "gallery": [
    {
      "alt": "Architecture diagram: the German AXG CRM sends its data to Salesforce through an Apex REST API secured with OAuth 2.0; Heroku Connect keeps Salesforce and the Heroku application (Node.js API, Postgres) in sync both ways; a mobile app calls that API; a pipeline promotes staging to production.",
      "altFr": "Schéma d'architecture : le CRM allemand d'AXG envoie ses données à Salesforce par une API REST Apex sécurisée en OAuth 2.0 ; Heroku Connect synchronise dans les deux sens Salesforce et l'application Heroku (API Node.js, Postgres) ; une application mobile appelle cette API ; une pipeline fait passer le staging en production.",
      "altEs": "Diagrama de arquitectura: el CRM alemán de AXG envía sus datos a Salesforce mediante una API REST Apex protegida con OAuth 2.0; Heroku Connect sincroniza en ambos sentidos Salesforce y la aplicación Heroku (API Node.js, Postgres); una aplicación móvil llama a esa API; un pipeline promueve de staging a producción.",
      "src": "/projects/legarant-axg-salesforce-deployment/cover.webp"
    },
    {
      "alt": "Screenshot 1",
      "src": "/projects/legarant-axg-salesforce-deployment/screenshot-1.webp"
    },
    {
      "alt": "Screenshot 2",
      "src": "/projects/legarant-axg-salesforce-deployment/screenshot-2.webp"
    },
    {
      "alt": "Screenshot 3",
      "src": "/projects/legarant-axg-salesforce-deployment/screenshot-3.webp"
    },
    {
      "alt": "Screenshot 4",
      "src": "/projects/legarant-axg-salesforce-deployment/screenshot-4.webp"
    },
    {
      "alt": "Screenshot 5",
      "src": "/projects/legarant-axg-salesforce-deployment/screenshot-5.webp"
    },
    {
      "alt": "Screenshot 6",
      "src": "/projects/legarant-axg-salesforce-deployment/screenshot-6.webp"
    },
    {
      "alt": "Screenshot 7",
      "src": "/projects/legarant-axg-salesforce-deployment/screenshot-7.webp"
    },
    {
      "alt": "Screenshot 8",
      "src": "/projects/legarant-axg-salesforce-deployment/screenshot-8.webp"
    },
    {
      "alt": "Screenshot 9",
      "src": "/projects/legarant-axg-salesforce-deployment/screenshot-9.webp"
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
