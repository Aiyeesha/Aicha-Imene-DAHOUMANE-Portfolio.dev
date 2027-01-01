// content/project-details/it-ops-acronis-backup.ts
// Per-locale title, hero subtitle, sections and gallery of one project.
// Assembled in content/projectDetails.ts (see that file for the conventions).

import type { ProjectDetails } from "@/content/projectDetails";

const details: ProjectDetails = {
  "slug": "it-ops-acronis-backup",
  "gallery": [
    {
      "alt": "Backup dashboard: 105 protected devices and 85 active alerts",
      "altFr": "Tableau de bord des sauvegardes : 105 postes protégés et 85 alertes actives",
      "altEs": "Panel de copias de seguridad: 105 equipos protegidos y 85 alertas activas",
      "src": "/projects/it-ops-acronis-backup/2023-05-16%2016_02_50-SRV-MGT.webp"
    }
  ],
  "locales": {
    "en": {
      "title": "Backup monitoring with Acronis",
      "heroSubtitle": "Following up backup alerts for 105 protected devices during my internship at MIDRANGE Group: reading the dashboard, looking for the cause and checking the result.",
      "sections": [
        {
          "type": "text",
          "title": "Context",
          "paragraphs": [
            "At MIDRANGE Group (a French IT services / MSP firm), within the Operations team, I took part in the daily backup monitoring of a managed client: 105 protected devices and 85 active alerts when the screenshot was taken.",
            "To respect confidentiality, this page describes neither the client's infrastructure nor the company's internal procedures."
          ]
        },
        {
          "type": "bullets",
          "title": "My role",
          "items": [
            "Reading the dashboard every morning and spotting the alerts to handle first.",
            "Looking for the cause of an alert: storage space, offline server, backup plan or network.",
            "Handling part of the alerts myself with the Acronis tools.",
            "Observing the work done on Cyber Protect Cloud and on the storage locations: a team member carried it out, and showed and explained it to me."
          ]
        },
        {
          "type": "metrics",
          "title": "Dashboard figures",
          "items": [
            {
              "label": "Protected devices",
              "value": "105"
            },
            {
              "label": "Active alerts when the screenshot was taken",
              "value": "85"
            }
          ]
        },
        {
          "type": "bullets",
          "title": "What I learned",
          "items": [
            "The same red status can have several causes: confirm the cause before acting.",
            "Check the server and the network before suspecting the backup software.",
            "Close an alert only after the next backup has succeeded.",
            "A backup is only useful if the restore is tested: I practised this afterwards in my personal labs."
          ]
        },
        {
          "type": "bullets",
          "title": "Limits",
          "items": [
            "I did not design the backup architecture or the retention policy: those choices belonged to the team.",
            "The figures come from a dashboard screenshot at a given moment. They do not measure a final result."
          ]
        },
        {
          "type": "resources",
          "title": "Tools & references",
          "items": [
            {
              "href": "https://www.acronis.com/en-us/products/cyber-protect/",
              "label": "Acronis Cyber Backup"
            },
            {
              "href": "https://www.acronis.com/en-us/products/cloud/cyber-protect/",
              "label": "Acronis Cyber Protect Cloud"
            },
            {
              "href": "https://www.datto.com/products/rmm",
              "label": "Datto RMM — Remote Monitoring & Management"
            }
          ]
        }
      ]
    },
    "fr": {
      "title": "Suivi des sauvegardes avec Acronis",
      "heroSubtitle": "Suivi des alertes de sauvegarde de 105 postes protégés pendant mon stage chez MIDRANGE Group : lecture du tableau de bord, recherche de la cause et vérification.",
      "sections": [
        {
          "type": "text",
          "title": "Contexte",
          "paragraphs": [
            "Chez MIDRANGE Group (ESN/MSP), au sein de l'équipe Exploitation, j'ai participé au suivi quotidien des sauvegardes d'un client géré : 105 postes protégés et 85 alertes actives au moment de la capture.",
            "Par respect de la confidentialité, cette page ne décrit ni l'infrastructure du client, ni les procédures internes de l'entreprise."
          ]
        },
        {
          "type": "bullets",
          "title": "Mon rôle",
          "items": [
            "Lire chaque matin le tableau de bord et repérer les alertes à traiter en premier.",
            "Rechercher la cause d'une alerte : espace de stockage, serveur hors ligne, plan de sauvegarde ou réseau.",
            "Traiter moi-même une partie des alertes avec les outils Acronis.",
            "Observer les interventions sur Cyber Protect Cloud et sur les espaces de stockage : elles étaient faites par un membre de l'équipe, qui me les a montrées et expliquées."
          ]
        },
        {
          "type": "metrics",
          "title": "Chiffres du tableau de bord",
          "items": [
            {
              "label": "Postes protégés",
              "value": "105"
            },
            {
              "label": "Alertes actives au moment de la capture",
              "value": "85"
            }
          ]
        },
        {
          "type": "bullets",
          "title": "Ce que j'en retiens",
          "items": [
            "Un même statut rouge peut avoir plusieurs causes : il faut confirmer la cause avant d'agir.",
            "Vérifier l'état du serveur et du réseau avant de soupçonner le logiciel de sauvegarde.",
            "Ne clôturer une alerte qu'après une sauvegarde suivante réussie.",
            "Une sauvegarde n'est utile que si la restauration est testée : je m'y suis exercée ensuite dans mes labs personnels."
          ]
        },
        {
          "type": "bullets",
          "title": "Limites",
          "items": [
            "Je n'ai pas conçu l'architecture de sauvegarde ni la politique de conservation : ces choix revenaient à l'équipe.",
            "Les chiffres viennent d'une capture du tableau de bord à un instant donné. Ils ne mesurent pas un résultat final."
          ]
        },
        {
          "type": "resources",
          "title": "Outils & références",
          "items": [
            {
              "href": "https://www.acronis.com/fr-fr/products/cyber-protect/",
              "label": "Acronis Cyber Backup"
            },
            {
              "href": "https://www.acronis.com/fr-fr/products/cloud/cyber-protect/",
              "label": "Acronis Cyber Protect Cloud"
            },
            {
              "href": "https://www.datto.com/fr/products/rmm",
              "label": "Datto RMM — Supervision et gestion à distance"
            }
          ]
        }
      ]
    },
    "es": {
      "title": "Seguimiento de las copias de seguridad con Acronis",
      "heroSubtitle": "Seguimiento de las alertas de copia de seguridad de 105 equipos protegidos durante mis prácticas en MIDRANGE Group: lectura del panel, búsqueda de la causa y comprobación.",
      "sections": [
        {
          "type": "text",
          "title": "Contexto",
          "paragraphs": [
            "En MIDRANGE Group (empresa de servicios informáticos / MSP), dentro del equipo de Explotación, participé en el seguimiento diario de las copias de seguridad de un cliente gestionado: 105 equipos protegidos y 85 alertas activas en el momento de la captura.",
            "Por confidencialidad, esta página no describe la infraestructura del cliente ni los procedimientos internos de la empresa."
          ]
        },
        {
          "type": "bullets",
          "title": "Mi papel",
          "items": [
            "Leer cada mañana el panel e identificar las alertas que tratar primero.",
            "Buscar la causa de una alerta: espacio de almacenamiento, servidor desconectado, plan de copia o red.",
            "Tratar yo misma una parte de las alertas con las herramientas de Acronis.",
            "Observar las intervenciones en Cyber Protect Cloud y en los espacios de almacenamiento: las realizaba un miembro del equipo, que me las mostró y explicó."
          ]
        },
        {
          "type": "metrics",
          "title": "Cifras del panel",
          "items": [
            {
              "label": "Equipos protegidos",
              "value": "105"
            },
            {
              "label": "Alertas activas en el momento de la captura",
              "value": "85"
            }
          ]
        },
        {
          "type": "bullets",
          "title": "Lo que aprendí",
          "items": [
            "Un mismo estado rojo puede tener varias causas: hay que confirmar la causa antes de actuar.",
            "Comprobar el servidor y la red antes de sospechar del software de copia.",
            "Cerrar una alerta solo después de que la siguiente copia termine bien.",
            "Una copia solo es útil si se prueba la restauración: lo practiqué después en mis laboratorios personales."
          ]
        },
        {
          "type": "bullets",
          "title": "Límites",
          "items": [
            "No diseñé la arquitectura de copias ni la política de conservación: esas decisiones correspondían al equipo.",
            "Las cifras proceden de una captura del panel en un momento dado. No miden un resultado final."
          ]
        },
        {
          "type": "resources",
          "title": "Herramientas y referencias",
          "items": [
            {
              "href": "https://www.acronis.com/es-es/products/cyber-protect/",
              "label": "Acronis Cyber Backup"
            },
            {
              "href": "https://www.acronis.com/es-es/products/cloud/cyber-protect/",
              "label": "Acronis Cyber Protect Cloud"
            },
            {
              "href": "https://www.datto.com/products/rmm",
              "label": "Datto RMM — Supervisión y gestión remota"
            }
          ]
        }
      ]
    }
  }
};

export default details;
