// content/project-details/ld-digitales-salesforce-automation.ts
// Per-locale title, hero subtitle and sections of one project.
// Real work at LD Digitales, anonymised: no client name, no screenshot (the cover is a generic diagram) and no
// detail beyond what is written here.
// Assembled in content/projectDetails.ts (see that file for the conventions).

import type { ProjectDetails } from "@/content/projectDetails";

const details: ProjectDetails = {
  "slug": "ld-digitales-salesforce-automation",
  "gallery": [
    {
      "alt": "Overview diagram: REST API and web services, Salesforce (Apex, Flows, LWC, access rights) and Heroku",
      "altFr": "Schéma général : API REST et web services, Salesforce (Apex, Flows, LWC, droits d'accès) et Heroku",
      "altEs": "Esquema general: API REST y web services, Salesforce (Apex, Flows, LWC, derechos de acceso) y Heroku",
      "src": "/projects/ld-digitales-salesforce-automation/cover.svg"
    }
  ],
  "locales": {
    "en": {
      "title": "Salesforce automation and integration (LD Digitales)",
      "heroSubtitle": "Work done in my job, first for a client of LD Digitales, then for the company itself: Apex, Flows, LWC, REST API, Heroku and access rights.",
      "sections": [
        {
          "type": "text",
          "title": "Context",
          "paragraphs": [
            "I carried out this type of project twice at LD Digitales: first for a client, then for the company itself. In both cases, tasks done by hand took several hours, such as entering or importing data and distributing leads.",
            "The client, data, code and screenshots are confidential. This page therefore describes my work without going into detail."
          ]
        },
        {
          "type": "text",
          "title": "My projects on the job",
          "paragraphs": [
            "Over three years, I worked on about fifteen projects. The two largest are the ones described here. The others were shorter: building applications and a few Flow automations."
          ]
        },
        {
          "type": "bullets",
          "title": "What I prepared",
          "items": [
            "User stories and a prioritized backlog",
            "Order of the tasks",
            "Test plan",
            "Technical documentation"
          ]
        },
        {
          "type": "bullets",
          "title": "What I built",
          "items": [
            "Apex triggers and handlers to apply the business rules",
            "Apex batches for large volumes",
            "Flows and data model changes",
            "Web-to-Lead, with automatic lead assignment by geographic area and by product or need, using Flow or Apex depending on the project",
            "Automated customer follow-up: status update, review request, then a loyalty offer, discount or promotion",
            "Automatic creation of tasks to call or email a customer, for example after the purchase of a product or service, or after a meeting",
            "Salesforce Classic components rebuilt as Lightning Web Components"
          ]
        },
        {
          "type": "bullets",
          "title": "Integration",
          "items": [
            "REST API and web services to receive data from other tools in Salesforce",
            "Link between Salesforce and Heroku, to feed an application",
            "Dedicated integration user, with its own rights"
          ]
        },
        {
          "type": "bullets",
          "title": "Security and access rights",
          "items": [
            "Record sharing: default settings (OWD) defined per object",
            "Field-level security (FLS)",
            "Different profiles and Permission Sets depending on the users",
            "Page layouts and display adapted to profiles and permissions",
            "Multi-factor authentication (MFA): configuration and user support"
          ]
        },
        {
          "type": "text",
          "title": "Result",
          "paragraphs": [
            "About 30 minutes of manual work instead of several hours, on both projects."
          ]
        },
        {
          "type": "text",
          "title": "Internal IT",
          "paragraphs": [
            "Alongside Salesforce, during the apprenticeship and then the permanent contract: Google Workspace and Microsoft 365 accounts and access, workstation installation and troubleshooting, user support, backup and restore of workstations, files and Salesforce data."
          ]
        },
        {
          "type": "resources",
          "title": "Comparable projects to look at",
          "items": [
            {
              "label": "Legarant-AXG: Apex REST API, Heroku and Permission Set",
              "href": "/en/projects/legarant-axg-salesforce-deployment",
              "note": "Training project, same methods"
            },
            {
              "label": "iDEM Connect: trigger, handlers, batch and FLS",
              "href": "/en/projects/idemconnect-apex-backend",
              "note": "Training project, same methods"
            },
            {
              "label": "FASHA: bulk processing",
              "href": "/en/projects/fasha-apex-backend-optimization",
              "note": "Training project, same methods"
            },
            {
              "label": "WireBrite: from Classic to Lightning",
              "href": "/en/projects/wirebright-visualforce-to-lightning",
              "note": "Training project, same methods"
            }
          ]
        }
      ]
    },
    "fr": {
      "title": "Automatisation et intégration Salesforce (LD Digitales)",
      "heroSubtitle": "Travail réalisé en poste, d'abord pour un client de LD Digitales, puis pour l'entreprise elle-même : Apex, Flows, LWC, API REST, Heroku et droits d'accès.",
      "sections": [
        {
          "type": "text",
          "title": "Contexte",
          "paragraphs": [
            "J'ai mené ce type de projet deux fois chez LD Digitales : d'abord pour un client, puis pour l'entreprise elle-même. Dans les deux cas, des traitements faits à la main prenaient plusieurs heures, comme la saisie ou l'import de données et la répartition des leads.",
            "Le client, les données, le code et les captures sont confidentiels. Cette fiche décrit donc mon travail sans entrer dans le détail."
          ]
        },
        {
          "type": "text",
          "title": "Mes projets en poste",
          "paragraphs": [
            "En trois ans, j'ai travaillé sur une quinzaine de projets. Les deux plus importants sont ceux décrits ici. Les autres étaient plus courts : création d'applications et quelques automatisations par Flow."
          ]
        },
        {
          "type": "bullets",
          "title": "Ce que j'ai préparé",
          "items": [
            "User stories et backlog classé par priorité",
            "Ordre des tâches",
            "Cahier de tests",
            "Documentation technique"
          ]
        },
        {
          "type": "bullets",
          "title": "Ce que j'ai développé",
          "items": [
            "Triggers et handlers Apex pour appliquer les règles métier",
            "Batchs Apex pour les gros volumes",
            "Flows et évolution du modèle de données",
            "Web-to-Lead, avec attribution automatique des leads selon la zone géographique et le produit ou le besoin, par Flow ou par Apex selon le projet",
            "Suivi client automatisé : mise à jour du statut, demande d'avis, puis proposition de fidélisation, de réduction ou de promotion",
            "Création automatique de tâches pour rappeler un client ou lui écrire, par exemple après l'achat d'un produit ou d'un service, ou après une réunion",
            "Composants Salesforce Classic refaits en Lightning Web Components"
          ]
        },
        {
          "type": "bullets",
          "title": "L'intégration",
          "items": [
            "API REST et web services pour recevoir dans Salesforce les données d'autres outils",
            "Liaison entre Salesforce et Heroku, pour alimenter une application",
            "Utilisateur d'intégration dédié, avec ses propres droits"
          ]
        },
        {
          "type": "bullets",
          "title": "La sécurité et les droits",
          "items": [
            "Partage des enregistrements : réglages par défaut (OWD) définis par objet",
            "Droits sur les champs (FLS)",
            "Profils et Permission Sets différents selon les utilisateurs",
            "Page layouts et affichage adaptés selon les profils et les permissions",
            "Authentification multifacteur (MFA) : configuration et aide aux utilisateurs"
          ]
        },
        {
          "type": "text",
          "title": "Résultat",
          "paragraphs": [
            "Environ 30 minutes de travail manuel, au lieu de plusieurs heures, sur les deux projets."
          ]
        },
        {
          "type": "text",
          "title": "Informatique interne",
          "paragraphs": [
            "En parallèle de Salesforce, pendant l'alternance puis le CDI : comptes et accès Google Workspace et Microsoft 365, installation et dépannage des postes, support aux utilisateurs, sauvegarde et restauration des postes, des fichiers et des données Salesforce."
          ]
        },
        {
          "type": "resources",
          "title": "Projets comparables à consulter",
          "items": [
            {
              "label": "Legarant-AXG : API Apex REST, Heroku et Permission Set",
              "href": "/fr/projects/legarant-axg-salesforce-deployment",
              "note": "Projet de formation, mêmes méthodes"
            },
            {
              "label": "iDEM Connect : trigger, handlers, batch et FLS",
              "href": "/fr/projects/idemconnect-apex-backend",
              "note": "Projet de formation, mêmes méthodes"
            },
            {
              "label": "FASHA : traitements en masse",
              "href": "/fr/projects/fasha-apex-backend-optimization",
              "note": "Projet de formation, mêmes méthodes"
            },
            {
              "label": "WireBrite : de Classic à Lightning",
              "href": "/fr/projects/wirebright-visualforce-to-lightning",
              "note": "Projet de formation, mêmes méthodes"
            }
          ]
        }
      ]
    },
    "es": {
      "title": "Automatización e integración Salesforce (LD Digitales)",
      "heroSubtitle": "Trabajo realizado en mi puesto, primero para un cliente de LD Digitales y después para la propia empresa: Apex, Flows, LWC, API REST, Heroku y derechos de acceso.",
      "sections": [
        {
          "type": "text",
          "title": "Contexto",
          "paragraphs": [
            "Realicé este tipo de proyecto dos veces en LD Digitales: primero para un cliente y después para la propia empresa. En ambos casos, tareas hechas a mano llevaban varias horas, como introducir o importar datos y repartir los leads.",
            "El cliente, los datos, el código y las capturas son confidenciales. Por eso esta ficha describe mi trabajo sin entrar en detalles."
          ]
        },
        {
          "type": "text",
          "title": "Mis proyectos en el puesto",
          "paragraphs": [
            "En tres años trabajé en unos quince proyectos. Los dos más importantes son los que se describen aquí. Los demás fueron más cortos: creación de aplicaciones y algunas automatizaciones con Flow."
          ]
        },
        {
          "type": "bullets",
          "title": "Lo que preparé",
          "items": [
            "User stories y backlog ordenado por prioridad",
            "Orden de las tareas",
            "Cuaderno de pruebas",
            "Documentación técnica"
          ]
        },
        {
          "type": "bullets",
          "title": "Lo que desarrollé",
          "items": [
            "Triggers y handlers Apex para aplicar las reglas de negocio",
            "Batches Apex para grandes volúmenes",
            "Flows y evolución del modelo de datos",
            "Web-to-Lead, con asignación automática de los leads por zona geográfica y por producto o necesidad, mediante Flow o Apex según el proyecto",
            "Seguimiento automatizado de clientes: actualización del estado, solicitud de opinión y después propuesta de fidelización, descuento o promoción",
            "Creación automática de tareas para llamar o escribir a un cliente, por ejemplo después de la compra de un producto o servicio, o después de una reunión",
            "Componentes de Salesforce Classic rehechos en Lightning Web Components"
          ]
        },
        {
          "type": "bullets",
          "title": "La integración",
          "items": [
            "API REST y web services para recibir en Salesforce los datos de otras herramientas",
            "Enlace entre Salesforce y Heroku, para alimentar una aplicación",
            "Usuario de integración dedicado, con sus propios derechos"
          ]
        },
        {
          "type": "bullets",
          "title": "La seguridad y los derechos",
          "items": [
            "Acceso a los registros: ajustes por defecto (OWD) definidos por objeto",
            "Derechos sobre los campos (FLS)",
            "Perfiles y Permission Sets distintos según los usuarios",
            "Page layouts y visualización adaptados según los perfiles y los permisos",
            "Autenticación multifactor (MFA): configuración y ayuda a los usuarios"
          ]
        },
        {
          "type": "text",
          "title": "Resultado",
          "paragraphs": [
            "Unos 30 minutos de trabajo manual en lugar de varias horas, en ambos proyectos."
          ]
        },
        {
          "type": "text",
          "title": "Informática interna",
          "paragraphs": [
            "En paralelo a Salesforce, durante la alternancia y después con contrato indefinido: cuentas y accesos de Google Workspace y Microsoft 365, instalación y resolución de incidencias de puestos, soporte a usuarios, copia y restauración de puestos, archivos y datos Salesforce."
          ]
        },
        {
          "type": "resources",
          "title": "Proyectos comparables para consultar",
          "items": [
            {
              "label": "Legarant-AXG: API Apex REST, Heroku y Permission Set",
              "href": "/es/projects/legarant-axg-salesforce-deployment",
              "note": "Proyecto de formación, mismos métodos"
            },
            {
              "label": "iDEM Connect: trigger, handlers, batch y FLS",
              "href": "/es/projects/idemconnect-apex-backend",
              "note": "Proyecto de formación, mismos métodos"
            },
            {
              "label": "FASHA: procesamiento masivo",
              "href": "/es/projects/fasha-apex-backend-optimization",
              "note": "Proyecto de formación, mismos métodos"
            },
            {
              "label": "WireBrite: de Classic a Lightning",
              "href": "/es/projects/wirebright-visualforce-to-lightning",
              "note": "Proyecto de formación, mismos métodos"
            }
          ]
        }
      ]
    }
  }
};

export default details;
