// content/project-details/tours-for-life-salesforce-solution.ts
// Per-locale title, hero subtitle, sections and gallery of one project.
// Assembled in content/projectDetails.ts (see that file for the conventions).

import type { ProjectDetails } from "@/content/projectDetails";

const details: ProjectDetails = {
  "slug": "tours-for-life-salesforce-solution",
  "gallery": [
    {
      "alt": "Profile permissions on each object",
      "altFr": "Droits du profil sur chaque objet",
      "altEs": "Permisos del perfil en cada objeto",
      "src": "/projects/tours-for-life-salesforce-solution/cover.webp"
    },
    {
      "alt": "Data model: leads, trips, bus fleet and purchased trips",
      "altFr": "Modèle de données : prospects, voyages, flotte de bus et voyages achetés",
      "altEs": "Modelo de datos: prospectos, viajes, flota de autobuses y viajes comprados",
      "src": "/projects/tours-for-life-salesforce-solution/screenshot-4.webp"
    },
    {
      "alt": "Default sharing of each object",
      "altFr": "Partage par défaut de chaque objet",
      "altEs": "Uso compartido predeterminado de cada objeto",
      "src": "/projects/tours-for-life-salesforce-solution/screenshot-1.webp"
    },
    {
      "alt": "Role hierarchy: sales director, North and South",
      "altFr": "Hiérarchie des rôles : direction, Nord et Sud",
      "altEs": "Jerarquía de funciones: dirección, Norte y Sur",
      "src": "/projects/tours-for-life-salesforce-solution/screenshot-7.webp"
    },
    {
      "alt": "Flow that updates the number of available seats",
      "altFr": "Flow qui met à jour le nombre de places disponibles",
      "altEs": "Flow que actualiza el número de plazas disponibles",
      "src": "/projects/tours-for-life-salesforce-solution/screenshot-9.webp"
    },
    {
      "alt": "Trip sales dashboard",
      "altFr": "Tableau de bord des ventes de voyages",
      "altEs": "Panel de ventas de viajes",
      "src": "/projects/tours-for-life-salesforce-solution/screenshot-12.webp"
    }
  ],
  "locales": {
    "en": {
      "title": "Salesforce solution design (Tours For Life)",
      "heroSubtitle": "End-to-end Sales Cloud solution design for a travel agency: Prospect → Traveler conversion via Person Accounts, catalog / booking separation (Trip vs Purchased Trip), fleet management, 2 no-code Flows, North/South zone security — with an owned architecture retrospective."
    },
    "fr": {
      "title": "Conception de solution Salesforce (Tours For Life)",
      "heroSubtitle": "Conception d'une solution Sales Cloud de bout en bout pour une agence de voyages : conversion Prospect → Voyageur en Person Account, séparation catalogue / réservation (Voyage vs Voyage Acheté), gestion de flotte, 2 Flows no-code, sécurité par zone Nord/Sud — avec une rétrospective d'architecture assumée."
    },
    "es": {
      "title": "Diseño de solución Salesforce (Tours For Life)",
      "heroSubtitle": "Diseño de una solución Sales Cloud de extremo a extremo para una agencia de viajes: conversión Prospecto → Viajero mediante Person Accounts, separación catálogo / reserva (Viaje vs Viaje Comprado), gestión de flota, 2 Flows sin código, seguridad por zona Norte/Sur — con una retrospectiva de arquitectura asumida."
    }
  }
};

export default details;
