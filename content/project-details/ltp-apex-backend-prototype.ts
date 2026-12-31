// content/project-details/ltp-apex-backend-prototype.ts
// Per-locale title, hero subtitle, sections and gallery of one project.
// Assembled in content/projectDetails.ts (see that file for the conventions).

import type { ProjectDetails } from "@/content/projectDetails";

const details: ProjectDetails = {
  "slug": "ltp-apex-backend-prototype",
  "gallery": [
    {
      "alt": "Exchanges between the carriers and Salesforce",
      "altFr": "Échanges entre les transporteurs et Salesforce",
      "altEs": "Intercambios entre los transportistas y Salesforce",
      "src": "/projects/ltp-apex-backend-prototype/screenshot-11.webp"
    },
    {
      "alt": "Data model",
      "altFr": "Modèle de données",
      "altEs": "Modelo de datos",
      "src": "/projects/ltp-apex-backend-prototype/screenshot-12.webp"
    },
    {
      "alt": "Permission matrix by profile",
      "altFr": "Matrice des droits par profil",
      "altEs": "Matriz de permisos por perfil",
      "src": "/projects/ltp-apex-backend-prototype/screenshot-14.webp"
    },
    {
      "alt": "Tracking a delivery through a REST call",
      "altFr": "Suivi d'une livraison par appel REST",
      "altEs": "Seguimiento de una entrega mediante una llamada REST",
      "src": "/projects/ltp-apex-backend-prototype/screenshot-15.webp"
    },
    {
      "alt": "CSV file import scheduled every 2 hours",
      "altFr": "Import planifié des fichiers CSV toutes les 2 heures",
      "altEs": "Importación de archivos CSV programada cada 2 horas",
      "src": "/projects/ltp-apex-backend-prototype/screenshot-16.webp"
    }
  ],
  "locales": {
    "en": {
      "title": "Delivery tracking CRM design (LTP)",
      "heroSubtitle": "Complete architecture of a multi-carrier Salesforce delivery-tracking backend for a bridal couture house: UML data model, zone-based security model, 2.1M-account import strategy, real-time + batch integration — designed before the first line of code."
    },
    "fr": {
      "title": "Conception CRM de suivi de livraison (LTP)",
      "heroSubtitle": "Architecture complète d'un backend Salesforce de suivi de livraison multi-transporteurs pour une maison de couture nuptiale : modèle de données UML, modèle de sécurité par zone, stratégie d'import 2,1 M de comptes, intégration temps réel + batch — conçue avant la première ligne de code."
    },
    "es": {
      "title": "Diseño de CRM de seguimiento de entregas (LTP)",
      "heroSubtitle": "Arquitectura completa de un backend Salesforce de seguimiento de entregas multi-transportista para una casa de alta costura nupcial: modelo de datos UML, modelo de seguridad por zona, estrategia de importación de 2,1 M de cuentas, integración en tiempo real + batch — diseñada antes de la primera línea de código."
    }
  }
};

export default details;
