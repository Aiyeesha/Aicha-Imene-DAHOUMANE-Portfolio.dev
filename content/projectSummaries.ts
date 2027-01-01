// content/projectSummaries.ts
// ---------------------------
// Short summary shown at the top of the long case studies: problem, my role,
// result and main limit, one sentence each. The code link comes from the
// project's repoUrl (content/projects.ts). A project without an entry has no
// summary block.

export type ProjectSummary = { problem: string; role: string; result: string; limit: string };

const summaries: Record<string, Record<"fr" | "en" | "es", ProjectSummary>> = {
  "ld-digitales-salesforce-automation": {
    fr: {
      problem: "La saisie de données et la répartition des leads, faites à la main, prenaient plusieurs heures.",
      role: "J'ai préparé, développé, intégré et testé, dans une équipe de deux personnes.",
      result: "Environ 30 minutes de travail manuel au lieu de plusieurs heures, sur deux projets.",
      limit: "Le client, le code et les captures sont confidentiels.",
    },
    en: {
      problem: "Data entry and lead distribution, done by hand, took several hours.",
      role: "I prepared, built, integrated and tested, in a team of two.",
      result: "About 30 minutes of manual work instead of several hours, on two projects.",
      limit: "The client, code and screenshots are confidential.",
    },
    es: {
      problem: "Introducir datos y repartir los leads a mano llevaba varias horas.",
      role: "Preparé, desarrollé, integré y probé, en un equipo de dos personas.",
      result: "Unos 30 minutos de trabajo manual en lugar de varias horas, en dos proyectos.",
      limit: "El cliente, el código y las capturas son confidenciales.",
    },
  },
  "legarant-axg-salesforce-deployment": {
    fr: {
      problem: "Un assureur rachète un concurrent : ses clients doivent arriver dans Salesforce sans doublon.",
      role: "J'ai écrit les API Apex REST et l'application Heroku, puis configuré Heroku Connect.",
      result: "3 API (comptes, contacts, contrats) et une synchronisation Heroku ↔ Salesforce qui fonctionne.",
      limit: "Pas de reprise automatique après un échec de synchronisation ; Heroku Connect en version de démonstration.",
    },
    en: {
      problem: "An insurer acquires a competitor: its customers must reach Salesforce without duplicates.",
      role: "I wrote the Apex REST APIs and the Heroku application, then configured Heroku Connect.",
      result: "3 APIs (accounts, contacts, contracts) and a working Heroku ↔ Salesforce sync.",
      limit: "No automatic retry after a failed sync; Heroku Connect runs on its demo edition.",
    },
    es: {
      problem: "Una aseguradora compra a un competidor: sus clientes deben llegar a Salesforce sin duplicados.",
      role: "Escribí las API Apex REST y la aplicación Heroku, y después configuré Heroku Connect.",
      result: "3 API (cuentas, contactos, contratos) y una sincronización Heroku ↔ Salesforce que funciona.",
      limit: "Sin reintento automático tras un fallo de sincronización; Heroku Connect en su edición de demostración.",
    },
  },
  "fasha-apex-backend-optimization": {
    fr: {
      problem: "Un trigger plante à partir de 100 commandes et un calcul est faux lors des imports en masse.",
      role: "J'ai cherché la cause des deux bugs, réécrit le code et ajouté les tests.",
      result: "Les deux bugs sont corrigés et le recalcul hebdomadaire passe en batch planifié.",
      limit: "Le recalcul traite tous les comptes, même ceux qui n'ont pas changé.",
    },
    en: {
      problem: "A trigger fails from 100 orders on, and a calculation is wrong on bulk imports.",
      role: "I looked for the cause of both bugs, rewrote the code and added the tests.",
      result: "Both bugs are fixed, and the weekly recalculation now runs as a scheduled batch.",
      limit: "The recalculation processes every account, even those that have not changed.",
    },
    es: {
      problem: "Un trigger falla a partir de 100 pedidos y un cálculo es incorrecto en las importaciones masivas.",
      role: "Busqué la causa de los dos errores, reescribí el código y añadí las pruebas.",
      result: "Los dos errores están corregidos y el recálculo semanal pasa a un batch planificado.",
      limit: "El recálculo procesa todas las cuentas, incluso las que no han cambiado.",
    },
  },
  "idemconnect-apex-backend": {
    fr: {
      problem: "Une équipe commerciale a besoin de trois règles automatiques sur ses comptes et ses commandes.",
      role: "J'ai conçu et écrit le trigger, les handlers, le batch mensuel, les tests et la documentation.",
      result: "3 règles sur 3 en place, 23 tests réussis, 91 % de couverture.",
      limit: "Une commande qui passe directement de « Cancelled » à « Activated » échappe au contrôle.",
    },
    en: {
      problem: "A sales team needs three automatic rules on its accounts and orders.",
      role: "I designed and wrote the trigger, handlers, monthly batch, tests and documentation.",
      result: "3 out of 3 rules in place, 23 passing tests, 91% coverage.",
      limit: "An order moving straight from \"Cancelled\" to \"Activated\" is not checked.",
    },
    es: {
      problem: "Un equipo comercial necesita tres reglas automáticas en sus cuentas y pedidos.",
      role: "Diseñé y escribí el trigger, los handlers, el batch mensual, las pruebas y la documentación.",
      result: "3 reglas de 3 implementadas, 23 pruebas superadas, 91 % de cobertura.",
      limit: "Un pedido que pasa directamente de «Cancelled» a «Activated» escapa al control.",
    },
  },
  "wirebright-visualforce-to-lightning": {
    fr: {
      problem: "Une page Visualforce et un bouton JavaScript bloquent le passage à Lightning.",
      role: "J'ai fait l'inventaire, chiffré la migration, listé les risques et développé deux prototypes.",
      result: "Un plan de 17 jours détaillé par poste, un composant LWC et une Quick Action Aura.",
      limit: "Les 17 jours sont une estimation, et les prototypes n'ont pas de tests automatiques.",
    },
    en: {
      problem: "A Visualforce page and a JavaScript button block the move to Lightning.",
      role: "I made the inventory, costed the migration, listed the risks and built two prototypes.",
      result: "A 17-day plan broken down by item, an LWC component and an Aura Quick Action.",
      limit: "The 17 days are an estimate, and the prototypes have no automated tests.",
    },
    es: {
      problem: "Una página Visualforce y un botón JavaScript bloquean el paso a Lightning.",
      role: "Hice el inventario, estimé la migración, enumeré los riesgos y desarrollé dos prototipos.",
      result: "Un plan de 17 días detallado por partida, un componente LWC y una Quick Action Aura.",
      limit: "Los 17 días son una estimación y los prototipos no tienen pruebas automáticas.",
    },
  },
  "avenir-telecom-lightning-app": {
    fr: {
      problem: "Des commerciaux ont besoin d'une application Lightning adaptée à leur travail quotidien.",
      role: "J'ai écrit le backlog, le cahier de tests, le référentiel Apex et le planning, dans Notion.",
      result: "20 user stories chiffrées et priorisées, 20 classes de test prévues.",
      limit: "L'application n'a pas été développée en entier : le livrable était la documentation.",
    },
    en: {
      problem: "Sales reps need a Lightning app suited to their daily work.",
      role: "I wrote the backlog, test plan, Apex reference and schedule, in Notion.",
      result: "20 costed and prioritized user stories, 20 planned test classes.",
      limit: "The app was not fully developed: the deliverable was the documentation.",
    },
    es: {
      problem: "Un equipo comercial necesita una aplicación Lightning adaptada a su trabajo diario.",
      role: "Escribí el backlog, el cuaderno de pruebas, el catálogo Apex y la planificación, en Notion.",
      result: "20 user stories estimadas y priorizadas, 20 clases de prueba previstas.",
      limit: "La aplicación no se desarrolló por completo: el entregable era la documentación.",
    },
  },
  "tours-for-life-salesforce-solution": {
    fr: {
      problem: "Une agence de voyages veut suivre ses prospects, ses voyages et ses ventes dans Salesforce.",
      role: "J'ai conçu le modèle de données, les droits d'accès par zone et deux Flows.",
      result: "5 objets métier, 3 rôles et 3 rapports, sans Apex.",
      limit: "Solution montrée dans une Dev Org ; rien n'empêche encore la sur-réservation d'un bus.",
    },
    en: {
      problem: "A travel agency wants to track its prospects, trips and sales in Salesforce.",
      role: "I designed the data model, the access rights per zone and two Flows.",
      result: "5 business objects, 3 roles and 3 reports, with no Apex.",
      limit: "Shown in a Dev Org; nothing prevents a bus from being overbooked yet.",
    },
    es: {
      problem: "Una agencia de viajes quiere seguir sus prospectos, viajes y ventas en Salesforce.",
      role: "Diseñé el modelo de datos, los permisos de acceso por zona y dos Flows.",
      result: "5 objetos de negocio, 3 roles y 3 informes, sin Apex.",
      limit: "Mostrada en una Dev Org; todavía nada impide la sobreventa de un autobús.",
    },
  },
  "workstation-mass-deployment": {
    fr: {
      problem: "Un client doit remettre en service 64 PC reconditionnés et recevoir 200 PC neufs.",
      role: "J'ai effacé et réimagé les 64 PC, puis préparé les 200 PC neufs pour Windows Autopilot.",
      result: "264 postes Dell déployés, avec un certificat d'effacement pour chacun des 64 PC.",
      limit: "Je n'ai pas configuré les profils Autopilot ; les postes en échec étaient traités au cas par cas.",
    },
    en: {
      problem: "A client needs 64 refurbished PCs back in service and 200 new PCs delivered.",
      role: "I wiped and re-imaged the 64 PCs, then prepared the 200 new PCs for Windows Autopilot.",
      result: "264 Dell workstations deployed, with an erasure certificate for each of the 64 PCs.",
      limit: "I did not configure the Autopilot profiles; failed devices were handled case by case.",
    },
    es: {
      problem: "Un cliente debe volver a usar 64 PC reacondicionados y recibir 200 PC nuevos.",
      role: "Borré y reinstalé los 64 PC y después preparé los 200 PC nuevos para Windows Autopilot.",
      result: "264 equipos Dell desplegados, con un certificado de borrado para cada uno de los 64 PC.",
      limit: "No configuré los perfiles de Autopilot; los equipos con fallos se trataban caso por caso.",
    },
  },
  "digit-learning-salesforce-update": {
    fr: {
      problem: "Dans l'application, un étudiant ne peut suivre qu'une seule formation.",
      role: "J'ai mené l'audit, ajouté l'objet manquant, créé les Flows et les rapports, migré les données.",
      result: "Un étudiant peut suivre plusieurs formations ; 3 rapports livrés.",
      limit: "Les gains de temps sont des estimations issues des entretiens du scénario.",
    },
    en: {
      problem: "In the application, a student can only take one training.",
      role: "I ran the audit, added the missing object, built the Flows and reports, and migrated the data.",
      result: "A student can take several trainings; 3 reports delivered.",
      limit: "The time savings are estimates from the scenario's interviews.",
    },
    es: {
      problem: "En la aplicación, un estudiante solo puede seguir una formación.",
      role: "Realicé la auditoría, añadí el objeto que faltaba, creé los Flows y los informes y migré los datos.",
      result: "Un estudiante puede seguir varias formaciones; 3 informes entregados.",
      limit: "Las ganancias de tiempo son estimaciones de las entrevistas del escenario.",
    },
  },
};

export function getProjectSummary(slug: string, locale: string): ProjectSummary | null {
  const loc = locale === "fr" || locale === "es" ? locale : "en";
  return summaries[slug]?.[loc] ?? null;
}

/** The work project page, and the training projects whose methods I also used there. */
export const WORK_PROJECT_SLUG = "ld-digitales-salesforce-automation";
export const METHODS_USED_AT_WORK: ReadonlySet<string> = new Set([
  "legarant-axg-salesforce-deployment",
  "idemconnect-apex-backend",
  "fasha-apex-backend-optimization",
  "wirebright-visualforce-to-lightning",
  "avenir-telecom-lightning-app",
]);

export const summarySlugs = Object.keys(summaries);
