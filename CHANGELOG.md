# Changelog

All notable changes to this portfolio are documented in this file.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Changed

- **Accueil** : l'introduction va droit au résultat ; les postes visés restent dans « En bref » et « Me recruter » (FR/EN/ES).
- **LD Digitales en première preuve** : profil hybride (nouveau premier cas), Sécurité Salesforce et « Me recruter » (FR/EN/ES).
- **Accueil** : « Où mes deux mondes se rencontrent » tient en une phrase et un lien vers le profil hybride ; sur téléphone, l'accueil passe de 13,5 à 12 écrans (FR/EN/ES).
- **Parcours IT Ops** : accroche, étiquettes, expérience et « Me recruter » reprennent les trois ans d'informatique interne, de sauvegardes et de CI/CD du CV IT Ops (FR/EN/ES).
- **Parcours IT Ops, cohérence** : poste LD Digitales présenté comme principalement Salesforce, avec l'informatique interne, les sauvegardes et le support en alternance comme en CDI ; ligne ajoutée à l'alternance et section « Informatique interne » sur la fiche LD Digitales (FR/EN/ES).
- **Page Projets** : ouverte sur « Tous » ; la note sur le travail confidentiel tient en une phrase, en bas de page.
- **Blog** : temps de lecture plus réaliste (code compté à 120 mots par minute au lieu de 40).
- **Linguaskill** : « C1 écoute / B2 lecture » dans le titre (FR/EN/ES).
- **Menu** : la pastille de la page active ne déborde plus sur les liens voisins.
- **Nova Manufacturing** : fiche supprimée, avec son schéma et la catégorie « étude de cas reconstituée », qu'elle était seule à utiliser (FR/EN/ES).
- **Preuves croisées** : le pipeline CI/CD rejoint Legarant-AXG (badge « Pont Salesforce ⇄ Infra », onglet « Croisés », accueil et profil hybride) ; contrôle des doublons décrit comme sur la fiche Legarant (FR/EN/ES).
- **Accueil** : expérience placée juste après l'introduction ; sur téléphone, expérience résumée avec « Voir la suite », trois projets et un lien vers le blog (18 écrans → 14).
- **Pipeline CI/CD** : lien vers `legarant-axg`, présenté comme l'exemple public d'un autre projet (FR/EN/ES).
- **Tours For Life** : précaution ajoutée sur le décompte des places lors d'une modification (FR/EN/ES).
- **CV** : « Technicienne d'Assistance Informatique » partout ; 264 postes déployés « en autonomie sous la supervision de mon tuteur » dans les CV hybrides et Salesforce, comme dans le CV IT Ops (FR/EN/ES).
- **Menu Projets** : lien vers la page Sécurité Salesforce (FR/EN/ES).
- **iDEM Connect** : couverture de 91 %, comme dans le README du dépôt (FR/EN/ES).
- **LD Digitales** : une quinzaine de projets en poste, dont deux importants, expliqués sur la fiche et dans les compteurs de l'accueil ; accroche Salesforce ouverte sur le résultat (FR/EN/ES).
- **Articles** : corrections vérifiées dans les documentations officielles (sandboxes, flows, SOQL, Autopilot, pfSense, Active Directory) ; ajout de la signature SMB et de Windows LAPS au durcissement (FR/EN/ES).
- **Setup & Outils et Certifications** : étiquettes traduites, « Voir le certificat » distingué de « Voir le diplôme », badges en WebP.
- **Page Projets** : première image chargée sans attendre.
- **Article Triggers** : test de volume à 201 enregistrements, pour couvrir un second lot (FR/EN/ES).
- **Menu** : « Projets sécurité » au lieu de « Cluster Sécurité ».
- **Dépôt allégé** : les 42 articles non publiés (126 fichiers) et l'ancien plan éditorial sont retirés ; leurs liens renvoient toujours vers le blog.
- **Images** : les 21 images les plus lourdes allégées de moitié, sans perte visible (WebP pour les captures).
- **README** : résumé bilingue en tête, avec les liens utiles.
- **Stage MIDRANGE** : page Autopilot alignée sur le travail réel (préparation des postes, sans configuration d'Intune), page Acronis réécrite (suivi, part de l'équipe) et détails d'infrastructure du client retirés, captures comprises (FR/EN/ES).
- **Projets archivés** : Datto RMM et Autotask quittent la galerie, captures retirées ; leurs liens renvoient vers la liste des projets.
- **Projets cybersécurité** : dashboard de surveillance, suivi d'incidents, détecteur d'anomalies et risque360 archivés (code privé, fiches courtes ou en doublon) ; leurs liens renvoient vers la liste des projets.
- **Guide Autopilot** : précise que les étapes Intune viennent de la documentation Microsoft (FR/EN/ES).
- **Expérience** : informatique interne chez LD Digitales ajoutée, comme dans les CV.
- **CV** : « 99,8 % de précision » retiré, ordre « hybride, sur site ou télétravail » aligné sur la FAQ, suivi des sauvegardes Acronis.
- **Articles** : `with sharing` dans les classes d'exemple, test de masse à 201 enregistrements, modes Splice et Bump distingués (FR/EN/ES).
- **Nova et Sécurité Salesforce** : `stripInaccessible` retire le champ, il ne bloque pas l'écriture.
- **Exercices Greta** : nom du formateur retiré.
- **CV** : lien vers le dépôt `legarant-axg` dans les versions Salesforce et hybrides (FR/EN/ES).
- **Legarant-AXG** : lien vers le dépôt public `legarant-axg` et résultats de ses tests (15 tests Apex, 81 % de couverture) (FR/EN/ES).
- **Legarant-AXG** : place réelle de l'API Apex REST et de Heroku Connect, contrôle des doublons, traitement des lots, champ `Active__c`, Developer Edition et Playground au lieu de « sandbox », 3 endpoints et 12 opérations, tests Apex ajoutés (FR/EN/ES, CV compris).
- **LD Digitales** : fin de contrat affichée en décembre 2026 sur tout le site et les CV ; la page Services ne laisse plus croire à un poste en cours.
- **Pipeline CI/CD** : les 75 % de couverture sont présentés comme le minimum exigé par Salesforce, pas comme un résultat.
- **Fiches projets** : valeurs ambiguës clarifiées (Cowrie, Acronis, capture Scapy), étiquette VPN retirée du lab pfSense, Hyper-V et VirtualBox cités dans le lab de virtualisation, limites de WireBrite reprises du dépôt, API Composite et sObject Collections distinguées dans Legarant-AXG (FR/EN/ES).
- **Articles** : noms actuels de Microsoft (Entra ID, Intune) dans le guide Autopilot, liste de filtrage encore distribuée dans l'article pfSense, dépôts Git pris en charge par DevOps Center (FR/EN/ES).
- **Disponibilité** : « Disponible immédiatement » est écrit directement dans les textes ; les règles de bascule de décembre 2026 sont retirées (FR/EN/ES).
- **Ménage** : registre d'articles inutilisé et logo sans projet supprimés, commentaires de `proxy.ts` corrigés ; l'examen de janvier 2027 n'est plus daté au jour dans le code.
- **Espagnol** : « reglas de colaboración », terme officiel de Salesforce, et mention Linguaskill dans les langues.
- **Digit Learning et Tours For Life** : les fiches précisent que le projet a été réalisé dans une Dev Org, avec la documentation comme livrable, donc sans dépôt ; technologies de Digit Learning corrigées (Flows, et non Apex ou LWC) (FR/EN/ES).
- **FASHA** : lien vers le bon dépôt (`Optimisez-un-backend-Apex`) ; fiche alignée sur le code corrigé.
- **Fiches Salesforce** : portée réelle de `WITH SECURITY_ENFORCED` (iDEM Connect et page Sécurité Salesforce), sens de la relation bus / voyage (Tours For Life), Quick Actions possibles aussi en LWC (WireBrite), place de DevOps Center et absence de dépôt signalée (pipeline CI/CD) (FR/EN/ES).
- **Avenir Télécom** : le livrable soutenu (documentation, construite dans Notion et non Jira) est distingué du code d'illustration du dépôt (FR/EN/ES).
- **« Projet fil rouge »** : réservé à Legarant-AXG ; les autres projets RNCP sont des « projets de formation » (FR/EN/ES).
- **Guides Salesforce** : limites de heap de Winter '27 (10 et 25 Mo), limite Queueable corrigée en espagnol, noms de sandbox de 10 caractères au maximum, garde de récursion en before insert, test avec `ORDER BY`, statut « Not verified » quand l'API SIRENE ne répond pas (FR/EN/ES).
- **Guides Windows** : `auditpol` et compte Invité indépendants de la langue, clés de registre existantes préservées, protection réseau autorisée sur Windows Server, BitLocker sans PIN pour le chiffrement silencieux, MS16-072 (FR/EN/ES).
- **Article déploiement** : versions anglaise et espagnole complétées au niveau du français.
- **Anglais et espagnol** : poste chez LD Digitales présenté comme terminé, « permanent contract », noms d'équipes traduits, page À propos espagnole alignée, mentions légales et confidentialité précisées.
- **Compétences** : Java présenté comme pratiqué en entreprise dans « À propos », comme sur l'accueil.
- **Confidentialité** : champs facultatifs du formulaire listés ; le site ne dépose plus de cookie de langue.
- **404** : suit le thème clair ou sombre.
- **Colophon** : tableau lisible sur téléphone ; description du cache alignée sur le code.
- **`/api/health`** : répond 200 (et non 207) quand un service est dégradé, 503 en cas de panne.
- **Rappel d'examen** : avertissement au lieu d'un test en échec, pour ne pas bloquer les mises à jour de sécurité.
- **Profil hybride** : cas 02 et 03 alignés sur les projets cités en preuve (SFDX Auth URL et Quick Deploy ; droits d'intégration de Legarant-AXG), sans mention de JWT ni de `WITH USER_MODE` (FR/EN/ES).
- **Accessibilité** : liens assombris dans les encadrés des articles (contraste insuffisant), et article pfSense ajouté aux pages contrôlées par axe-core.
- **CV ATS français** : niveau d'anglais « C1 compréhension orale, B2 lecture », comme dans les autres versions ; un test vérifie que chaque CV tient sur une page.
- **Compétences** : Java présenté comme pratiqué en entreprise, en formation et en labs, comme dans l'expérience.
- **Profil hybride** : titre anglais reformulé.
- **Captures de stage** : zones floues des tableaux de bord remplacées par des aplats, et captures de tickets conservées sur la seule page des incidents.
- **Galeries** : 17 captures en double et une capture au jour incertain retirées de dix projets.
- **Légendes** : dix projets affichent une sélection de 5 ou 6 captures, chacune légendée en français, anglais et espagnol.
- **Badge des diplômes** : équivalences européennes EQF 5 et EQF 6 ajoutées en anglais et en espagnol.
- **Lab pfSense** : captures recadrées et doublons retirés ; l'article et la page du projet signalent que Squid, SquidGuard et LightSquid sont dépréciés par Netgate et ne doivent plus être déployés (FR/EN/ES).
- **Articles techniques** : commandes et explications corrigées dans sept guides (Windows Server, déploiement Salesforce, AD et GPO, Autopilot, Flow ou Apex, SOQL, triggers Apex) (FR/EN/ES).
- **Tours For Life** : le partage par défaut de la flotte de bus est décrit tel que configuré (public en lecture/écriture).
- **Honeypot Cowrie** : les deux essais Hydra sont distingués (3 mots de passe testés, puis 15 acceptés avec la liste rockyou).
- **Page Accessibilité** : date de la dernière vérification mise à jour (31 décembre 2026), après un nouveau contrôle manuel au clavier (FR/EN/ES).
- **Accueil IT Ops** : le badge du premier écran affiche les titres TSSR (RNCP 5) et RNCP 6 ; le parcours Salesforce garde le sien (FR/EN/ES).
- **Compétences** : Docker présenté comme « notions », comme dans les CV.
- **Page Projets** : la note sur les projets Salesforce mentionne aussi le projet personnel.
- **Palette de commandes** : un mot entier passe avant le début d'un mot plus long ; « cv » propose d'abord le CV.
- **Legarant-AXG** : la couverture devient un schéma d'architecture lisible, décrit en FR/EN/ES (source : `docs/covers/`) ; elle remplace un logo de 212 × 175 px.
- **Projets** : trois projets de formation archivés (Heme Biotech, Parkit, Poch'Lib) ; leurs textes et images restent dans le dépôt (`docs/archive/projects/`) et leurs adresses renvoient vers la page Projets, qui en présente 30.
- **Filtres de la page Projets** : 7 thèmes pour IT Ops et 6 pour Salesforce, au lieu d'une vingtaine de catégories (FR/EN/ES).
- **Premier écran** : certification Salesforce Platform Foundations dans le badge et bouton CV (PDF) du parcours affiché, visible sans défiler sur téléphone.
- **Compétences** : Proxmox, Ansible et Jenkins ajoutés comme pratique en labs personnels ; pfSense et Squid présentés de la même façon dans « À propos ».
- **Expérience** : phrase sur le partage de pratiques et les revues de code croisées avec le mentor (FR/EN/ES).
- **Legarant-AXG** : lien vers le dépôt retiré du site et des CV jusqu'à la publication du code ; rôles de l'External ID et de la Matching Rule précisés.
- **CV** : les labs personnels renvoient vers la page Projets ; les 18 PDF sont régénérés.
- **Diplômes** : la page « Travailler avec moi » renvoie vers la page Certifications.
- **Profil hybride** : les trois cas décrivent ce qui demande de la coordination, sans comparaison avec les profils spécialistes (FR/EN/ES).
- **Certifications** : Salesforce Platform Foundations puis les titres RNCP 6, 5 et 4 en tête de page.
- **Accueil** : 8 projets mis en avant, 4 par parcours ; la page Projets affiche tous les projets. Le menu Projets suit la même sélection.
- **Labs** : mention d'un partage Samba retirée.
- **Blog** : retour d'expérience MIDRANGE Group dépublié (13 articles) ; son adresse et celles des quatre runbooks qu'il remplaçait renvoient vers le blog.
- **Page de statut** : précise qu'il n'y a qu'un contrôle par jour, affiche le nombre de contrôles réussis au lieu d'un pourcentage et sépare les trois éléments sans contrôle dédié.
- **Examen Platform Administrator** : le site ne l'annonce plus comme passé d'après la date ; il faut le confirmer dans `content/certifications.ts` (`taken`).
- **Frise du parcours** : description de l'alternance limitée aux compétences (FR/EN/ES).
- **Diplômes** : zones floutées remplacées par des rectangles unis (TSSR, TAI, Linguaskill, Inside LVMH et cinq vignettes).
- **README** : en français et en anglais, informations à jour.

### Fixed

- **Formulaire de contact** : un message non distribué déclenche une alerte et s'affiche sur la page de statut jusqu'au prochain envoi réussi ; une panne de Redis n'affiche plus « trop de requêtes ».
- **Formulaire de contact** : messages de validation dans la langue de la page, plus dans celle du navigateur (FR/EN/ES).
- **Invitations de témoignage** : deux liens créés dans la même seconde sont désormais différents ; les liens déjà envoyés restent valables.
- **Langue de la page** : `<html lang>` suit le changement de langue sans rechargement, pour que les lecteurs d'écran prennent la bonne voix ; test ajouté (FR/EN/ES).
- **Menu « Projets » au clavier** : Tab pressé à l'instant où le menu s'affiche ne perd plus le focus ; ↑ ouvre toujours sur la dernière entrée.
- **Formulaire de contact** : compteur de caractères remis à zéro après l'envoi ; message traduit en cas de coupure réseau.
- **Code du menu** : `components/Navbar.tsx` découpé en trois vues (`components/navbar/` : ordinateur, tiroir mobile, menu Projets), sans changement d'affichage.
- **Tests** : envoi du formulaire, filtres de projets, menus et liens de navigation.
- **Dépendances de développement** : `glob` 15 (GHSA-ph72-6qx5-m2gq, GHSA-c2rc-mfgr-7g6v, GHSA-hp5p-9wvv-f553) et `parse5` 8.1.1 dans l'environnement de test (GHSA-wp8c-jm64-5g84).
- **Vitesse des articles** : l'article le plus long est désormais mesuré par Lighthouse à chaque PR.
- **Impression** : les frises et les chiffres animés de l'accueil et de « À propos » s'impriment sans avoir fait défiler la page.
- **Logos** : même hauteur pour les quatre logos de l'accueil.
- **Palette de commandes** : aides clavier masquées sur les écrans tactiles.
- **README** : règles d'indexation conformes à `robots.txt`.
- **Contrôles qualité** : seuil Lighthouse de performance relevé de 0,40 à 0,85 ; contrastes mesurés sans dégradé, en thème clair et sombre.
- **Adresse du site** : une barre oblique finale dans `NEXT_PUBLIC_SITE_URL` ne casse plus les liens d'invitation ni le contrôle quotidien.
- **Défauts d'affichage** :
  - avatar de l'accueil : cadre de nouveau centré sur l'image (ordinateur) ;
  - articles : un seul bouton « Retour en haut » ;
  - palette de commandes : bouton visible à toutes les largeurs (loupe seule de 1280 à 1849 px) ; il restait masqué au-dessus de 1280 px, comme le nom à côté du logo au-dessus de 1850 px ;
  - menu « Projets » : titres complets, sur plusieurs lignes si besoin ; un appui rapide sur Tab le ferme toujours ;
  - parcours IT Ops : onglet actif, menus, barre de progression et chiffres clés en violet ;
  - badge de disponibilité : icône d'information plus grande et plus contrastée.
- **Trailhead** : 16 parcours (site et CV).
- **Linux et Windows** : pratique personnelle en labs, serveur et desktop, mentionnée en plus des formations et des stages (À propos, services, stack technique, CV IT Ops et hybrides).
- **Site et CV alignés** (FR/EN/ES) :
  - pile technique : les durées par outil laissent place au contexte d'utilisation (stages, lab personnel, notions) ;
  - expérience : équipe de deux personnes chez LD Digitales, intitulé de stage identique à celui des CV ;
  - chiffres : tâches manuelles « de plusieurs heures à environ 30 minutes » (au lieu d'un pourcentage), tickets Autotask attribués à l'équipe, débit Bulk API du projet LTP présenté comme un objectif de conception ;
  - classes Apex : 20+ sur les trois ans ; Java, bases de données et Heroku présentés avec leur origine (entreprise, formation, labs) ;
  - page hybride : la preuve « contrôle d'accès » renvoie vers un projet dont le code est public.
  Les 18 PDF sont régénérés.
- **Études de cas MIDRANGE Group** : une capture d'écran retirée, textes anonymisés.
- **Certification Salesforce Platform Foundations obtenue** (29 décembre 2026) : ajoutée aux certifications acquises (accueil, page Certifications, FAQ, À propos, recherche, image de partage) et aux 12 CV Salesforce et hybrides. Certificat consultable depuis la page Certifications (identifiant masqué). Badge officiel et lien de vérification vers le profil Trailblazer public.
- **Chiffres Trailhead** actualisés : 96 badges, 60 175 points, 15 parcours (site et CV).
- **Date de l'examen Platform Administrator** : janvier 2027 (et non fin décembre 2026) sur le site et dans les 12 CV Salesforce et hybrides. Sans ce correctif, le site aurait annoncé l'examen comme passé dès le 31 décembre.
- **Attributions** : pfSense/Squid présentés comme pratique en lab personnel, et base de connaissances rattachée à LD Digitales, au lieu de MIDRANGE Group (À propos, parcours, certifications, CV).
- **9 CV mis en page** : contenu aligné sur les versions ATS (sécurité, intégrations, informatique interne, labs), type de contrat retiré de l'en-tête, dépôt `risque360` inaccessible remplacé par `risk-assessment-matrix`. PDF régénérés, toujours sur une page et avec un texte plus grand. Relecture FR/EN/ES : le poste chez LD Digitales est présenté comme terminé (« pendant 3 ans »).

- **Captures de projets : masquage renforcé** : 51 images reprises. Les zones floutées ou pixelisées sont remplacées par des aplats opaques, et quelques zones qui n'étaient pas masquées le sont désormais. `screenshot-2.webp` (déploiement de postes) est un vrai WebP.
- **Cache des fichiers de `public/`** : la règle `Cache-Control` (1 jour + `stale-while-revalidate`) de `next.config.mjs` ne correspondait à aucune URL, la production servait `max-age=0`. Motif corrigé, `/_next/` exclu (reste `immutable`).
- **Lien Trailhead décalé** : `.tap-target` passe dans `@layer components`, pour qu'un utilitaire de marge (`mt-*`) l'emporte sur sa marge négative.
- **Contraste** : onglet de filtre actif de `/projects` (`salesforce-800`) et compteur de dépassement du formulaire de contact (`danger-700`, `danger-300` en sombre).

### Changed

- **Audit des dépendances** : exception `picomatch` (GHSA-fc5q-39xc-vjpf) supprimée, l'avis ayant été retiré. Elle aurait fait échouer la CI à partir du 1er janvier 2027.
- **Étude de cas Acronis** : noms de plans de sauvegarde génériques (fiche FR/EN/ES), et noms génériques dans les archives SQL.
- **Performance : poids de l'avatar et des icônes** : l'avatar affiché passe à une copie 480 px (`public/avatar-480.webp`, 15 Ko au lieu de 35 Ko ; l'original 1024 px est conservé ; `NEXT_PUBLIC_AVATAR_URL` reste prioritaire si elle est définie) et `icon-192.png` / `apple-touch-icon.png` sont recompressés sans perte (53 → 21 Ko, 49 → 19 Ko). L'intégration du CSS au HTML (`experimental.inlineCss`, essayée dans le même temps) est retirée par prudence : l'option est expérimentale et répétait le CSS trois fois dans le HTML (`/fr` : 34 → 65 Ko compressés). Son effet sur la vitesse n'est pas établi : les scores Lighthouse avaient baissé avec elle, mais ne sont pas remontés après son retrait.
- **Dates d'examen Salesforce suivies par le calendrier** : comme la date de disponibilité, les textes « examens prévus fin décembre 2026 » (FAQ, page À propos, description et sous-titres de `/certifications`) deviennent « passés fin décembre 2026, résultats à venir » le lendemain du dernier examen, sans redéploiement (`lib/i18n/examTakenOverrides.ts`, appliqué dans `i18n/request.ts`). Le badge « 📅 Programmés » de l'accueil devient « ⏳ Résultats à venir » et « Préparation active » devient « Résultat à venir ». Test : `exam-taken-overrides.test.ts`.
- **Linguaskill : niveau affiché C1** (au lieu de C1+) : titre « Linguaskill Business — C1 » (page Certifications, palette, données), ligne Langues du site et détail du score (« 180+ (C1) »), et les 18 CV (HTML et PDF régénérés, toujours sur une page). Les scores (180+ écoute, 179/B2 lecture) sont inchangés.
- **Navigation alignée entre desktop, mobile et palette** : une seule liste d'entrées (`lib/navigation.ts`) pour le menu desktop et le tiroir mobile — À propos, Profil hybride, Compétences, Expérience, Certifications, Projets, Blog, Contact — et le même bouton principal « Me recruter » des deux côtés (le tiroir proposait « Me contacter »). « Expertises » (doublon de « Me recruter ») quitte le menu desktop et la palette, « Setup & Outils » quitte le tiroir mobile (pied de page et palette), et la palette nomme le profil hybride comme le menu. Clés `nav.services` et `commandPalette.hybride` supprimées. Un test (`navigation-consistency.test.tsx`) rend la Navbar et compare les deux menus et les libellés de la palette.
- **Performance : traductions envoyées au navigateur** : `NextIntlClientProvider` ne reçoit plus le catalogue complet (~65 Ko par langue) mais les 25 namespaces lus par les Client Components (`lib/i18n/clientMessages.ts`). HTML allégé d'environ 30 Ko sur chaque page (`/fr` : 202 → 170 Ko). Un test (`i18n-client-namespaces.test.ts`) suit les fichiers `"use client"` et leurs imports, et échoue si le code client lit un namespace absent de la liste.
- **CV : certificat Inside LVMH** (Creation & Branding, Retail & Client Experience, déc. 2026) ajouté aux 18 CV : rubrique Certifications des CV Salesforce et hybride, rubrique Formation des CV IT Ops (qui n'ont pas de rubrique Certifications). PDF régénérés ; l'échelle de 8 CV est réduite de 1 à 2 points pour qu'ils tiennent toujours sur une page.
- **Formulaire de contact** : l'option « Portage salarial » est retirée du type de contrat (restent CDI, CDD, intérim, autre), en cohérence avec la recherche d'un CDI.
- **Liens externes morts remplacés** : Acronis Cyber Backup → Cyber Protect (FR/EN/ES), règles Apex de PMD et Datto RMM sur `/uses`, Blancco Drive Eraser (pages FR/ES supprimées par l'éditeur → page EN), Security Compliance Toolkit de Microsoft dans l'article FR sur le durcissement de Windows Server (documentation `learn.microsoft.com`). Tous testés en 200.
- **Article « bug d'intégrité de données »** : note de mise à jour (FR/EN/ES, `updatedDate` 2026-12-14) indiquant que le site n'utilise plus Supabase et que `content/projects.ts` est la seule source de vérité.
- **Textes alternatifs des galeries traduisibles** : `altFr` / `altEs` à côté de `alt` (`lib/galleryAlt.ts`) ; sans traduction, l'anglais est conservé et marqué `lang="en"`. Captures de l'étude de cas DevOps traduites ; libellé « Type » de la fiche projet traduit (« Tipo » en ES).
- **Jetons de couleur** : les composants n'écrivent plus de teinte Tailwind brute pour les accents et les états. `app/globals.css` définit `salesforce` (cyan) et `itops` (violet) pour les accents des deux profils, `salesforce-deep` (bleu) et `itops-deep` (pourpre) pour les fins de dégradé, et `success`, `warning`, `danger`, `info` pour les états (disponibilité, formulaires, page de statut, erreurs, administration, statuts de certification) ; chaque jeton pointe vers sa teinte Tailwind, nuance par nuance. Environ 650 classes et 22 couleurs `rgba()` reliées aux jetons. Les couleurs de catégorie (badges de nature, frise de carrière, types de section, émetteurs de certifications) gardent volontairement leur teinte. Rendu vérifié identique sur 23 480 éléments (15 pages, clair et sombre, deux profils), aux arrondis Tailwind 3 → 4 près ; seuls les rouges d'erreur passent au rose des autres erreurs. Un test (`color-tokens.test.ts`) refuse le retour de `cyan` ou `violet` en dur.

### Added

- **Runbook d'exploitation** (`docs/RUNBOOK.md`) : site indisponible, contrôle de santé en échec, supervision périmée, dérive de la production, rapports CSP, secret divulgué. Référencé par l'étude de cas DevOps, qui l'annonçait.
- **`/favicon.ico`** (16, 32 et 48 px, généré depuis `icon-192.png`) : il répondait 404.
- **Trois projets OpenClassrooms republiés** : Heme Biotech (débogage et refactorisation Java), Parkit (tests Java et TDD) et Poch'Lib (SPA front-end). Images remises dans `public/projects/`, slugs ajoutés à `PUBLISHED_PROJECT_SLUGS`, et points forts traduits en français et en espagnol (`projectHighlights.ts`).
- **Étude de cas « Ce portfolio, exploité comme un service en production »** (`/projects/portfolio-devops-operations`, FR/EN/ES, profil IT Ops) : intégration continue (gitleaks, lint, types, tests, build, Playwright, budget Lighthouse, CodeQL, Scorecard), CSP par requête, supervision quotidienne par la tâche cron et la page de statut, détection de dérive entre la production et `main`, tableau de bord d'incidents et ses 6 playbooks, avec une section « Choix & limites » et 4 captures prises en production (page de statut, exécutions GitHub Actions, contrôle de dérive, réponse de `/api/health`). Elle remplace la supervision Datto RMM parmi les trois projets de l'accueil IT Ops.

### Security

- **Dépendances** : `js-yaml` 4.3.3 (GHSA-2xrw-5p2q-h55j, déni de service).
- **Projets personnels retirés du dépôt public** : les instantanés SQL de l'ancienne base (`about_goals_certifications_snapshot.sql`, `projects_full_snapshot.sql`) et l'ancien script `check-publish-safety-supabase.ts` sont supprimés ; les noms sont effacés du changelog d'archive et des scripts. L'embargo compare désormais des empreintes SHA-256 (`SAAS_EMBARGO_SLUG_HASHES`) au lieu de slugs en clair.
- **Scan du diplôme Linguaskill non indexable** : `X-Robots-Tag: noindex, nofollow` étendu aux `.webp` de `/certifications/`.
- **CV et diplômes non indexables** : `X-Robots-Tag: noindex, nofollow` sur `/cv/*` (PDF et HTML) et sur les PDF de `/certifications/`. `/cv/` est retiré du `Disallow` de `robots.txt` : un robot qui n'a pas le droit de lire un fichier ne voit pas son en-tête `noindex`, et pouvait indexer l'adresse d'un CV lié depuis le site.
- **Embargo SaaS sans date de fin** : `saasEmbargoViolations()` ne se désactive plus au 1er janvier 2027 ; `content:safety` bloque la publication des projets SaaS personnels sans limite de durée.
- **Images des projets en brouillon retirées de `public/`** : déplacées dans `content/unpublished-assets/` (non servi), avec un test qui refuse tout dossier de `public/projects/` sans projet publié.

- **Taille du corps limitée avant validation** sur `/api/contact` (32 Ko), `/api/testimonial-submit` (32 Ko) et `/api/errors` (16 Ko) : `lib/security/readJsonBody.ts` vérifie le `Content-Length` puis les octets réellement lus, et répond `413` au-delà.
- **Filtre du proxy** : les exclusions `api` et `_next` deviennent `api/` et `_next/`, pour qu'une future page comme `/api-docs` reçoive bien la CSP ; test ajouté (`proxy-matcher.test.ts`).
- **Hook pre-commit** : `gitleaks git --staged` remplace la commande dépréciée `gitleaks protect --staged` (détection vérifiée sur une fausse clé AWS).
- **gitleaks obligatoire avant chaque commit** : le hook `pre-commit` refuse désormais le commit si gitleaks est absent (il se contentait d'avertir) ; contournement ponctuel et explicite avec `SKIP_GITLEAKS=1`. Prérequis ajouté à `CONTRIBUTING.md`.
- **Compteur d'échecs admin partagé** (`lib/security/adminLockout.ts`) : appliqué aussi dans `requireAdminAuth()`, car une server action peut être appelée par un POST sur n'importe quel chemin avec l'en-tête `Next-Action`, sans passer par le proxy `/admin`. Une IP bloquée est refusée avant la vérification des identifiants, chaque échec est compté.
- **Délai Redis dépassé = refus** sur le compteur admin : Upstash répond `success: true` avec `reason: "timeout"` après 500 ms, ce qui laissait passer un échec sans le compter.
- **CI** : Lighthouse CI (0.16.1) devient une devDependency épinglée, verrouillée dans `package-lock.json` (plus de téléchargement non verrouillé par `npx --yes`) ; `depcheck` reste sur `npx` à version fixe, car il ne fonctionne pas avec la surcharge de sécurité `minimatch ^11` du projet ; `persist-credentials: false` sur le workflow de sécurité de publication ; `lib/security/` et `lib/env.ts` ajoutés à `CODEOWNERS`.

### Maintenance

- **i18n, derniers ternaires** : les 13 textes encore écrits en `locale === "fr" ? … : …` (blog, projets, accueil, mentions légales, grille des compétences, services, flux RSS) passent dans `messages/*.json` ; le nombre d'années de la grille utilise un pluriel ICU. Un test (`i18n-no-inline-text.test.ts`) refuse tout nouveau ternaire de texte. La migration précédente n'avait visé que les variables `isFr` / `isEs`.
- **Documentation à jour** : session de témoignage de 2 à 4 h (`SECURITY.md`), compteur admin partagé, gitleaks obligatoire et outils de CI épinglés (`README.md`, `SECURITY.md`), `lib/identity.ts`, `pick()` et règles de typographie et de longueur des descriptions (`CONTRIBUTING.md`), procédure des CV et plus de références à l'ancien outillage Supabase (`scripts/README.md`), arborescence du README (`project-details/`, `tech-stack.ts`, `lib/i18n/`).
- **IP client** : une seule fonction `getClientIp()` (`lib/security/clientIp.ts`) pour les 10 routes, le proxy et `requireAdminAuth()`, au lieu de neuf copies ; un `x-real-ip` vide n'est plus pris pour une adresse.
- **`/api/search`** : `dynamic = "force-dynamic"` explicite à la place d'un `revalidate` sans effet (la réponse dépend de la requête) ; le cache CDN reste assuré par `Cache-Control`.
- **i18n, lot C** : colophon, page Statut et « Me recruter ». Plus aucun ternaire `isFr ? … : isEs ? …` dans `app/`, `components/` et `lib/` (181 migrés) : libellés dans `messages/*.json`, contenus traduits (rôles de la stack, listes, étapes de recrutement, sous-titres liés à la disponibilité) via `pick()`, formats de date via `intlLocale()`. Rendu vérifié identique (60 pages).
- **i18n, lot B** : page Certifications (libellés dans `messages`, données des titres via `pick()`), page projet, métadonnées de uses, colophon, accessibilité, mentions légales et confidentialité. 109 ternaires migrés sur 181 au total. Rendu vérifié identique (60 pages).
- **i18n, lot A** : 60 des 181 ternaires `isFr ? … : isEs ? …` déplacés dans `messages/*.json` (petits composants, pages secondaires, images de partage). Les objets déjà traduits passent par `pick()` (`lib/i18n/pick.ts`) et les codes de langue Open Graph par `lib/i18n/ogLocale.ts` (18 pages). Rendu vérifié identique avant et après (39 pages, 21 images de partage).
- **Témoignages** : schéma zod `.strict()` sur `/api/testimonial-submit` (clés inconnues et mauvais types refusés en 400 `invalid_payload`), et premiers tests de la route (8 cas).
- **Supabase archivé** : `@supabase/supabase-js` désinstallé, commandes `db:*` retirées, scripts déplacés dans `scripts/archive/db/` et historique SQL dans `docs/archive/supabase/` ; l'archive est exclue du typecheck et du lint.
- **Couverture** : seuils globaux relevés au niveau mesuré, et seuils par fichier sur `lib/security/**` (90 % des instructions, lignes et fonctions, 70 % des branches).
- **`content/projectDetails.ts` découpé** : un fichier par projet dans `content/project-details/<slug>.ts` (46 projets), le fichier d'origine garde les types et assemble la liste dans le même ordre. Contenu vérifié identique avant et après.

### Fixed

- **Date de l'article sur les stages MIDRANGE** : daté de septembre 2023 (`date: 2023-09-25`) au lieu de septembre 2026, avec `updatedDate: 2026-09-25` pour la version actuelle (qui regroupe les anciens runbooks et fait le lien avec Salesforce), dans les trois langues.
- **Captures du README** : accueil Salesforce et IT Ops, blog, article, À propos et profil hybride reprises sur la version actuelle (badge sans titre en double, nouvelle introduction IT Ops, ordre des articles).
- **Titres de page trop longs** : 39 titres d'articles et de projets dépassaient 65 caractères (jusqu'à 107) et étaient tronqués par Google. `content/seoTitles.ts` leur donne un titre court, utilisé seulement pour `<title>` et `og:title` ; le titre affiché dans la page reste complet. Un test (`seo-titles.test.ts`) refuse tout titre d'article ou de projet de plus de 65 caractères.
- **Zones cliquables en mobile** : 77 liens et boutons isolés faisaient moins de 24 px de haut à 375 px de large (WCAG 2.2, critère 2.5.8) : fil d'Ariane, « Version ATS », « Voir le profil IT Ops / Salesforce », ressources des pages projets, projets liés en fin d'article, liens du colophon, retour aux projets, etc. Une classe `tap-target` (marge intérieure de 5 px compensée par une marge extérieure négative) agrandit la zone sans déplacer le texte ; `.mdx-link` gagne 2 px. Mesure refaite sur les 183 URL du sitemap, ainsi qu'avec le menu mobile et la palette ouverts : 0 cible restante.
- **Images vides en production** : le quota d'optimisation d'images Vercel (Hobby) étant épuisé, `/_next/image` répondait `402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED` et les couvertures et vignettes de projets restaient vides. `images.unoptimized: true` sert désormais les fichiers de `public/`, déjà optimisés en WebP et limités à 1 Mo.
- **Badge de disponibilité** : il n'affiche plus le titre du profil, déjà présent dans le `<h1>` juste en dessous ; seul « Disponible immédiatement » reste (clés `badgeRoleSalesforce` / `badgeRoleItops` retirées).
- **Introduction du profil IT Ops** : elle reprenait mot pour mot celle du profil Salesforce ; elle parle désormais d'exploitation (264 postes déployés, triage de la supervision de plus de 550 appareils, CI, supervision et procédures d'incident sur mes propres services), en FR, EN et ES.
- **FAQ** : « (alternance puis CDI, depuis octobre 2023) a pris fin » devient « (alternance à partir d'octobre 2023, puis CDI) a pris fin » dans les trois langues ; en anglais, la réponse sur la certification n'aligne plus deux parenthèses à la suite.
- **Projets en brouillon** : leurs pages renvoient une vraie 404 au lieu d'une redirection 307 vers la galerie (fausse 404 pour les moteurs) ; les deux projets fusionnés dans un autre redirigent en 308 (permanent). Test mis à jour.
- **Quota des témoignages** : la limite de 3 envois par 24 h n'est décomptée qu'après validation de la saisie ; une faute de frappe ne bloque plus la personne invitée. Deux tests ajoutés.
- **« Me recruter »** : le sur-titre « Hiring » / « Recrutement » / « Selección », qui laissait croire que c'était moi qui recrutais, devient « Open to work » / « Ouverte aux opportunités » / « Abierta a oportunidades ».
- **Certifications** : App Builder, Platform Developer et Security+ (2027) affichent un badge « Prochaine étape » ; « Préparation active » est réservé aux deux examens de fin décembre 2026.
- **`/api/revalidate`** : un corps JSON `null` ne provoque plus d'erreur 500. Premiers tests de la route (accès, paramètres, chemins invalidés).
- **Mobilité** : « basée en Île-de-France, ouverte à la mobilité et à la relocalisation, en France comme à l'international » remplace la liste « Paris / Île-de-France, Provence-Alpes-Côte d'Azur ou relocalisation internationale » (fenêtre de disponibilité, À propos, FAQ, Me recruter, données structurées, 18 CV ; « Île-de-France · mobilité France et international » sur les CV, faute de place).
- **Commentaire RGPD trompeur** sur `/api/contact` : le champ `acceptedPolicy` y était décrit comme un consentement obligatoire, alors qu'il est ignoré (base légale : intérêt légitime).
- **Captures allégées** : les deux captures du projet d'évaluation de vulnérabilités passent en WebP (1,65 Mo → 437 Ko et 1,16 Mo → 283 Ko) ; un test refuse désormais toute image de plus de 1 Mo dans `public/`.
- **Colophon exact** : environ soixante composants sont marqués `use client` (il en annonçait trois), et toutes les pages sont rendues côté serveur à chaque requête (plus de mention SSG ni de « rendu statique » pour le blog et les projets). Un test garde ces deux affirmations vraies.
- **Fil d'Ariane** sur les pages Mentions légales, Confidentialité et Accessibilité (composant `PageBreadcrumb`, avec ses données structurées BreadcrumbList).
- **Chiffres Trailhead** : la page Setup les lit dans `content/certifications.ts` (`trailheadProfile`) au lieu de les recopier ; un test vérifie ceux des 12 CV qui les citent.
- **Mode de travail** : le télétravail complet n'est plus exclu. La FAQ disait « je ne recherche pas de poste en télétravail complet » ; site, données structurées et 18 CV indiquent désormais « Hybride · Sur site · Télétravail complet possible » (« télétravail possible » sur les CV classiques, faute de place), avec l'hybride et le sur site en priorité. Échelle d'impression des CV Salesforce FR et EN réduite d'un cran pour rester sur une page.
- **Intitulé unique** (`lib/identity.ts`) : « Développeuse Salesforce & Infrastructure » pour la vue par défaut, « Administratrice Systèmes & Réseaux · orientée DevOps » pour la vue IT Ops, repris par le titre principal, le badge de disponibilité, la carte auteur du blog, le `<title>`, le JSON-LD, l'image de partage, la barre de navigation, les mentions légales et les CV. Forme courte pour le `<title>` quand l'intitulé complet dépasse 65 caractères. Un test bloque toute dérive (`__tests__/identity.test.ts`).
- **CV (18 HTML + 18 PDF)** : « Disponible à partir du 1er décembre 2026 », formulation vraie avant comme après la bascule du site ; intitulé canonique ; la liste « secteurs ciblés : industrie, énergie, logistique, automobile » des CV hybrides remplacée par « ouverte à tous les secteurs ». Tests ajoutés dans `cv-consistency.test.ts`.
- **Secteurs** : « Tous secteurs · études de cas en luxe et assurance (projets de formation) » (modale de disponibilité, Me recruter, FAQ, JSON-LD, CV hybrides) : ces cas sont des scénarios de formation, pas une expérience professionnelle dans ces secteurs.
- **`WITH USER_MODE`** cité en premier sur la page hybride et dans la couche Apex de la page Sécurité Salesforce (FR/EN/ES), conformément à la recommandation Salesforce pour le code neuf ; la preuve iDEM Connect garde ce que le projet utilise réellement.
- **Examens** : « fin décembre 2026 » partout (page Certifications et sa description).
- **Témoignages** : la session du formulaire dure désormais de 2 à 4 heures (créneaux de 2 h) au lieu de 30 à 60 minutes, pour qu'un auteur qui prend son temps ne reçoive pas un refus ; les erreurs sont affichées dans la langue de la page (session expirée, lien déjà utilisé, trop de tentatives, champs invalides).
- **Formulaire de contact** : la case obligatoire « J'ai lu et j'accepte » est remplacée par une simple mention d'information, cohérente avec la base légale déclarée (intérêt légitime) ; le serveur n'exige plus d'accord.
- **Mentions légales** : localisation au même niveau de précision que le reste du site (« Val-d'Oise (95), Île-de-France »), adresse postale sur demande.
- **Formulations plus factuelles (FR/EN/ES)** : accueil sans secteurs non étayés (industrie, énergie, santé, logistique) ; profil hybride sans comparaison avec « un spécialiste seul », scénario Legarant-AXG présenté comme projet de formation, Matching Rule non décrite comme bloquante, « pratiques DevOps » au lieu de « discipline DevOps réelle » ; Nova Manufacturing n'est plus rattachée au poste et sa charge est présentée comme une estimation.
- **Note de fin de CDI** : « Préavis en cours » disparaît le 1er décembre 2026, en même temps que la bascule de disponibilité (test ajouté).
- **`SECURITY.md` et colophon** : comportement réel de la limitation de débit décrit (routes d'écriture bloquées en production si Redis échoue).
- **Titre « Certifications »** traduit en espagnol sur l'accueil.
- **Badge « Sécurité Salesforce »** sur les projets Salesforce, « Cybersécurité » réservé aux projets de sécurité.
- **CV** : Linguaskill précisé (C1+ compréhension orale, B2 lecture) dans les 12 CV qui le citent.
- **Confidentialité** : durée de conservation de l'adresse IP (jusqu'à 24 h), stockage local du thème, cache hors ligne et rapports d'erreurs mentionnés.
- **Accessibilité** : statut de conformité partielle, recours au Défenseur des droits, navigation au clavier décrite avec son périmètre.
- **Footer** : liens À propos, Projets, Blog et Sécurité Salesforce.
- **Divers** : en-tête HSTS sans `preload` (inapplicable sur `*.vercel.app`), piège à focus de la modale sans éléments désactivés, commentaire du hook pre-commit corrigé.

### Changed

- **Postes visés : deux au lieu de trois** (FR/EN/ES) : « Ingénieure DevOps » est retiré ; le DevOps devient l'orientation du poste systèmes & réseaux (« Administratrice systèmes & réseaux orientée DevOps »), comme dans l'intitulé de la vue IT Ops. Profil, modale de disponibilité, page « Me recruter » et FAQ.
- **Moins de versions par image** : `next/image` ne produit plus que du WebP, en 8 largeurs au lieu de 13 en AVIF et WebP. Le nombre maximal de transformations passe d'environ 5 800 à 1 700, sous le quota gratuit de Vercel (5 000 par 30 jours) ; en contrepartie, jusqu'à 60 Ko d'images en plus sur les pages mesurées.
- **18 CV : « Disponible immédiatement »** (FR/EN/ES) à la place de « à partir du 7 décembre 2026 », comme sur le site depuis cette date.
- **9 CV ATS refaits** (Salesforce, hybride, IT Ops, en FR/EN/ES) : nouveau contenu sur une seule page, liens cliquables (e-mail, LinkedIn, portfolio, GitHub). Les CV Salesforce portent leur propre titre, en français « Développeuse Salesforce — Apex, Flows, intégrations, sécurité, CI/CD ».
- **CV IT Ops (6 HTML + 6 PDF)** : le lien du portfolio ouvre la vue IT Ops dans la langue du CV (`/fr?track=itops`), au lieu de la vue Salesforce par défaut. Test ajouté dans `cv-consistency.test.ts`.
- **Colophon indexable** : la balise `noindex` est retirée et la page rejoint le sitemap, dans les trois langues.
- **framer-motion retiré** : les deux frises de la page À propos et les compteurs animés passent en transitions CSS et `requestAnimationFrame`, déclenchés par `components/useRevealOnScroll.ts` (même mécanisme que `Reveal.tsx`). Le contenu est visible dès le rendu serveur, au lieu d'attendre le JavaScript ; `prefers-reduced-motion` reste respecté. Tests ajoutés (`reveal-on-scroll.test.tsx`).
- **Disponibilité au 7 décembre 2026** (au lieu du 1er) : date précise partout (« à partir du 7 décembre 2026 » sur le site, les données structurées, l'image de partage et les 18 CV ; badge « 7 déc. 2026 »), bascule automatique vers « Disponible immédiatement » le 7 décembre à minuit (Paris). La fin de contrat reste au 30 novembre et devient une étape distincte (`CONTRACT_END`, 1er décembre) : la note de préavis, la réponse de la FAQ, le paragraphe IT Ops et le sous-titre de « Me recruter » passent au passé dès le 1er décembre, tandis que la date de disponibilité reste à venir jusqu'au 7. Tests couvrant les trois périodes.
- **Accueil plus rapide** : l'effet « machine à écrire » de la phrase d'accroche (lettre par lettre en JavaScript après l'hydratation) est remplacé par la phrase complète dans le HTML et un fondu CSS de 0,4 s. LCP mobile mesuré en labo (processeur ralenti 4×) : de 1,0–1,2 s à 0,25–0,38 s ; score Lighthouse mobile de l'accueil de 82 à 93–100. Composant `TypingText` supprimé.
- **Palette de commandes** : les projets de sécurité portent l'indice « Cybersécurité » ou « Sécurité Salesforce » (comme les badges des cartes) au lieu de « IT Ops » ou « Salesforce ».
- **Vue IT Ops** : une ligne rappelle les 3 ans de développement Salesforce en production, avec un lien vers le profil hybride, puisque cette vue masque les compétences Salesforce.
- **Compétences (page À propos)** : l'échelle de niveaux auto-déclarée (Débutant → Expert) laisse place à un usage vérifiable : « En poste » (LD Digitales), « En projet » (ce site, projets de formation) ou « Stages & formation » (MIDRANGE Group, TSSR). Quand un projet publié la montre, le badge devient un lien « Voir en pratique » (10 technologies sur 23). Un test vérifie que chaque preuve mène à une page publiée.
- **Contenu statique** lu directement en mémoire, sans aller-retour Upstash à chaque rendu.
- **CHANGELOG** : version 2.0.0 résumée, détail archivé dans `docs/archive/`.

### Removed

- **`/api/cache/invalidate`** et `CACHE_INVALIDATE_SECRET` : la route visait des clés Redis qui ne sont plus écrites depuis l'abandon de Supabase.

## [2.0.0] — 2026-11-19

Résumé de la version. Le détail complet (environ 550 entrées) est archivé dans [`docs/archive/CHANGELOG-2.0.0-detail.md`](docs/archive/CHANGELOG-2.0.0-detail.md).

### Added

- Page « Sécurité Salesforce » (`/salesforce-security`, FR/EN/ES) : modèle de partage, données, Apex et livraison, chaque point relié au projet qui le prouve.
- Alerte webhook sur les erreurs serveur en production (`onRequestError`), sans données personnelles.
- Bloc Certifications et trois projets phares par parcours sur l'accueil.
- Recherche dans la palette de commandes (⌘K / Ctrl K) et générateur de liens d'invitation pour les témoignages dans `/admin`.
- Nouvelles fiches projet cybersécurité (CVE Watchlist, Vulnerability Assessment Report, Risk Assessment Matrix, Incident Response Playbook, Port Scanner).
- Liens « Version ATS » à côté de chaque CV.

### Changed

- Disponibilité « dès décembre 2026 », avec bascule automatique sur « Disponible immédiatement » le 1er décembre 2026 (`lib/availability.ts`, testée).
- Examens Salesforce annoncés « fin décembre 2026 », sans date exacte, avec libellé « résultat à venir » automatique après la date.
- Projet « 264 postes Dell » réécrit de façon sobre et cohérente partout (64 réimagés, 200 via Windows Autopilot).
- Intitulés alignés : « Administratrice & Développeuse Salesforce » et « Administratrice Systèmes & Réseaux · orientée DevOps » ; recherche d'un CDI uniquement.
- 18 CV régénérés (FR/EN/ES, classiques et ATS) ; CV ATS sans coupure entre les pages et avec une nouvelle mise en page.
- Supabase retiré du site : contenu en TypeScript et MDX, historique de disponibilité et incidents dans Upstash Redis, témoignages reçus par e-mail.
- Accueil resserré, `/resources` fusionnée dans `/uses`, services déplacés vers « Me recruter ».

### Fixed

- Pages 404 complètes (langue, titre, texte) pour les projets et articles inconnus, et vraies 404 pour les fichiers absents.
- Formulaire de contact : plus de faux succès sans Formhook ; `/api/health` signale alors une panne.
- SEO : meta descriptions et titres raccourcis, canonical par page de blog, JSON-LD localisé et aligné sur l'intitulé.
- Accessibilité : contrastes AA, modale avec focus piégé et reste de la page inerte, 404 avec `<main>`, défilement des tableaux MDX.
- Contenu : affirmations corrigées après trois audits (Legarant-AXG, Linguaskill, 316 tickets, fin de CDI, WireBrite, colophon).

### Security

- Diplômes et certificat Linguaskill publiés en versions masquées sans couche texte, empreintes vérifiées par un test ; historique Git purgé des anciennes versions.
- Limitation de débit bloquante en production sur les routes d'écriture en cas de panne Redis ; clés IPv6 regroupées par /64.
- gitleaks reprend ses règles intégrées et la CI vérifie qu'il détecte un faux secret.
- Rapports CSP non falsifiables, contrôle d'origine sur `/api/errors` et `/api/testimonial-submit`, CSP stricte sur les CV HTML.
- Audit des dépendances avec exception documentée et auto-expirante pour `picomatch`.

## [1.8.0] — 2026-03-19

### Added

- **Error boundaries** — `app/error.tsx` (root) and `app/[locale]/error.tsx` (locale-level) catch unhandled rendering errors (Supabase timeout, Redis crash, etc.). Both expose a `reset()` button that re-renders the crashed segment without a full page reload. Locale detected via `useParams()` in the locale boundary (zero flash), via `navigator.language` in the root fallback. Error digest shown in development only.
- **`app/[locale]/not-found.tsx`** — locale-level 404 page, takes priority over the root `not-found.tsx` for all routes under `/[locale]/`. Locale resolved synchronously via `useParams()` (no hydration flash). Root `not-found.tsx` redesigned with compass icon + entrance animation.
- **Client-side error tracking** — `GlobalErrorHandler` (client component, mounted in root layout) intercepts `window.onerror` and `unhandledrejection`. Sends a structured payload to `POST /api/errors` via `navigator.sendBeacon` (non-blocking, survives page unload). Per-session dedup (module-level `Set`) avoids flooding the same error. Browser extension errors and cross-origin "Script error." filtered out. Dev mode: console only (no API call).
- **`POST /api/errors`** — new endpoint receiving client error reports. Rate-limited at 10 req / 60 s / IP (`errorRatelimit`). Strict payload validation (`type`, `message` required, size-bounded). Logs structured JSON tagged `[CLIENT-ERROR]` to stdout (captured by Vercel Runtime Logs, forward-compatible with homelab log aggregators).
- **`errorRatelimit`** — new Upstash Redis sliding-window limiter in `lib/ratelimit.ts` (10 req / 60 s, prefix `portfolio:rl:errors`). Fail-closed in production; permissive no-op in dev/CI.
- **Analytics events wired** — three typed events from `lib/analytics.ts` now fire from actual components:
  - `contact_form_started` — first `onChange` on `ContactForm` (bubbles from all fields, ref-guarded, fires once per mount)
  - `availability_checked` — button click in `AvailabilityModal` (locale + track captured)
  - `blog_article_completed` — `ArticleReadTracker` (new client component): `IntersectionObserver` on a sentinel at the bottom of `<article>`, `rootMargin: "-10% 0px"`, disconnects after first fire; `read_time_sec = readingTimeMin × 60`
- **JSON-LD `areaServed` expanded** — `ProfessionalService` now lists France, Algeria, Belgium, Switzerland, Luxembourg, Canada as structured `Country` objects, plus `"Worldwide"` (Schema.org `Text` value) for remote-international coverage.

### Fixed

- **Service Worker `networkFirst` bug** — on a non-ok server response (e.g. Supabase returning 500), the previous implementation returned the error response directly without consulting the cache. Fixed: on `!response.ok`, the cache is checked first; if a cached version exists it is served; only if absent is the error response returned (React error boundaries handle it client-side). Strategy explicitly documented as "without timeout" (intentional: no `AbortController` + `setTimeout`, avoids serving stale content to users on slow-but-available connections).
- **`adminRatelimit` doc** — `SECURITY.md` showed outdated limit (10 req / 5 min); corrected to current value (5 req / 15 min / IP).

### Changed

- `.env.example` — 9 missing variables documented: `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `REVALIDATE_SECRET`, `CRON_SECRET`, `IP_HASH_SALT`, `TESTIMONIAL_SUBMIT_TOKEN`, `VERCEL_ENV`, `VERCEL_URL` (new sections: Admin, Cron jobs, Security, Testimonials, Vercel runtime).
- 404/500 pages — unified visual design: inline SVG icon (compass for 404, lightning bolt for 500), `animate-[fadeIn_0.4s_ease_forwards]` entrance animation, `type="button"` on all `<button>` elements.

---

## [1.7.0] — 2026-03-17

### Security

- **Nonce-based CSP** — `'unsafe-inline'` removed from `script-src`. A cryptographically unique nonce (`btoa(crypto.randomUUID())`) is generated per request in `proxy.ts` (Edge Runtime) via the Web Crypto API. The nonce is injected into the `Content-Security-Policy` response header and forwarded to Server Components via the `x-nonce` request header. Inline scripts that require explicit authorisation (JSON-LD in root layout, Vercel Analytics, Vercel Speed Insights, Next.js hydration) receive the nonce attribute. Any injected inline script without a matching nonce is now blocked by the browser.
- **CSP moved from static (`next.config.mjs`) to dynamic (`proxy.ts`)** — static CSP headers cannot embed per-request nonces. `next.config.mjs` no longer contains a `Content-Security-Policy` entry; all other security headers (HSTS, X-Frame-Options, Permissions-Policy, Report-To, etc.) remain static.
- **Security documentation updated** — `SECURITY.md`, `/colophon`, `/changelog` reflect the current security posture. Version numbers removed from public-facing tech stack listings. RLS policy on `uptime_pings` tightened (anon SELECT removed).
- **GitHub Advanced Security enabled** — CodeQL code scanning, Dependabot alerts + security updates, secret scanning all activated on the repository.

---

## [1.6.0] — 2026-03-16

### Security

- **Brute-force protection on `/admin`** — `proxy.ts` now applies a Redis rate-limit (10 attempts / 5 min / IP) before the HTTP Basic Auth check; returns `429 Too Many Requests` with `Retry-After: 300` when the limit is exceeded. Prior to this fix, credentials could be brute-forced without any server-side friction.
- **`/api/redis-test` disabled in production** — diagnostic route now returns `404` when `NODE_ENV !== "development"`. Previously accessible publicly, it confirmed Redis presence and allowed unauthenticated writes to the cache key `healthcheck`.
- **Rate-limiting on `/api/newsletter`** — 3 submissions / hour / IP via Upstash Redis. Without this, the endpoint was open to Brevo API quota exhaustion, email enumeration via distinct response codes, and unsolicited third-party submissions.
- **Rate-limiting on `/api/health`** — reuses the `blogRatelimit` limiter (30 req / 60 s / IP) to prevent loop-based infrastructure probing.
- **CORS on `/api/health` restricted** — `Access-Control-Allow-Origin` changed from `*` to `NEXT_PUBLIC_SITE_URL`. The wildcard allowed any third-party page to silently read internal service latencies (Supabase, Redis) via `fetch()` from a browser context. Uptime monitoring tools operate server-to-server and do not require CORS.
- **`poweredByHeader: false`** — suppresses `X-Powered-By: Next.js` response header. Removes framework fingerprinting that enabled targeted CVE scanning.
- **`Cross-Origin-Opener-Policy: same-origin`** — prevents cross-origin windows from accessing the browsing context (mitigates `window.opener` hijack and Spectre-class attacks via shared contexts).
- **`Cross-Origin-Resource-Policy: same-origin`** — prevents other origins from loading site resources (images, JSON, fonts) into their own context without explicit CORS.
- **RLS `project_assets` hardened** — policy changed from `USING (true)` to a sub-select requiring `projects.status = 'published'`. Previously, assets of draft and archived projects were publicly readable via the Supabase anon key REST API regardless of the parent project's visibility.
- **`robots.txt` updated** — added `Disallow: /cv/` (prevents direct PDF indexing by search engines) and `Disallow: /admin/` (explicit exclusion of the admin panel from crawlers).
- **`adminRatelimit` + `newsletterRatelimit` added to `lib/ratelimit.ts`** — two new Upstash sliding-window limiters centralised alongside existing limiters; both fall back to a no-op if Redis is unavailable (development / CI).

---

## [1.5.0] — 2026-03-16

### Added
- **AvailabilityModal** — interactive "open to work" badge in the hero; click opens a modal detailing contract types (CDI · CDD · Freelance · Mission), work modes (Full remote · Hybrid · On-site), target roles, and location (Paris / Île-de-France · Marseille / PACA); bilingual EN/FR
- **OG image for `/about`** — dedicated `opengraph-image.tsx` (1200×630) with indigo accent, journey subtitle, and skill tags; consistent with certifications and blog post OG images
- **B2 case study SQL** — `supabase/update-sections.sql`: 22 UPDATE statements (11 projects × 2 locales) populating `hero_subtitle` and `sections` JSONB (text, bullets, metrics types) extracted from jury evaluation Word documents
- **FAQ updated** — new bilingual question "Êtes-vous ouverte à un CDI, ou uniquement en freelance ?" / "Are you open to permanent roles, or only freelance?"; updated remote work answer to reflect full remote + hybrid + on-site
- **Page Ressources / Boîte à outils** — `/en/resources` & `/fr/resources`, 20 tools in 4 categories (Salesforce, Dev Stack, IT Ops, Learning), static Server Component
- **Page de statut publique** — `/en/status` & `/fr/status`, shows operational status of all services; linked in footer
- **WCAG 2.2 AA fixes** — hamburger `aria-label` dynamic (open/close), ProjectsSection tab arrow-key navigation (APG), ContactForm `aria-describedby` on status region, ScrollToTop `aria-label` via i18n, ServicesFaq `focus-visible` ring
- **Navbar desktop** — pill scroll-spy now always stays on a visible item via `desktopActiveId` mapping; removed truncation at 1280px (5 items, `2xl:px-3`)
- **CommandPalette** — "Resources" page added to Pages group

### Changed
- Availability info updated across the entire portfolio — `ProfileFactsCard`, About page, i18n translations (`messages/fr.json`, `messages/en.json`), `content/about.ts` goals: CDI · CDD · Freelance · Mission, Full remote · Hybrid · On-site, Paris/IDF · Marseille/PACA
- Cron schedule in `vercel.json` changed from `*/5 * * * *` to `0 8 * * *` (Vercel Hobby plan compatibility)

### Fixed
- Navbar hamburger `aria-label` now reads "Close menu" when menu is open (was always "Open menu")
- NavbarPill now hides correctly when active section has no corresponding desktop link

### Removed
- `app/[locale]/projects-test/` — debug page listing all project slugs; was publicly accessible
- `public/projects/python-network-scanner/scanner-ui/node_modules/` — accidentally committed `node_modules` was being served as static assets

---

## [1.4.0] — 2026-03-04

### Added
- **Syntax highlighting** — `rehype-pretty-code` (shiki) integrated into the MDX pipeline
  - Dual theme: `github-light` in light mode, `github-dark-dimmed` in dark mode
  - Language badge in code block toolbar (TypeScript, Apex, SOQL, Bash…)
  - Highlighted lines support (`{2-4}` syntax in fences)
  - Optional line numbers support via CSS
- **Test coverage expanded** — 7 suites, 59 tests (from 1 suite, 2 tests)
  - Pure functions: `formatDate`, `detectTrack`, `getTopTags`, `slugify`, `extractToc`
  - Components: `Accordion`, `TrackToggle`, `ThemeToggle`, `ScrollToTop`
  - Fixed pre-existing `ContactForm` test (missing `useTrack` mock)
- **CHANGELOG.md** — this file, following Keep a Changelog format

### Changed
- `CodeBlockServer.tsx` — now forwards `data-language` and all shiki attrs to `<pre>`
- `mdx-components.tsx` — `pre` override now spreads all props (not just `children`)
- `globals.css` — added shiki CSS variable rules, language badge styles, highlighted line styles

---

## [1.3.4] — 2026-02-xx

### Added
- **Command Palette** (`⌘K` / `Ctrl+K`) — `cmdk` v1.1.1 + Radix UI Dialog
  - Navigation: sections, pages (About, Certifications, Blog, Contact)
  - Actions: switch track, switch theme, switch language, download CV, open LinkedIn
  - Styles injected via `<style>` tag (cmdk uses `data-*` attributes)
- **Navbar trigger** — `CommandPaletteTrigger` inline component dispatching `KeyboardEvent`

### Changed
- `Reveal.tsx` — migrated to Framer Motion `useInView` + `useReducedMotion`
- `AnimatedCounter.tsx` — scroll-triggered counting animation via Framer Motion `useSpring`

---

## [1.3.3] — 2026-01-xx

### Added
- **Framer Motion** — staggered entrance animations on hero, sections, project cards
  - `AnimatePresence mode="wait"` on track switch (Salesforce ↔ IT Ops)
  - `prefers-reduced-motion` respected everywhere
- **SkeletonCard.tsx** — `animate-pulse` skeleton for Supabase loading states
- **`loading.tsx`** — page-level loading skeleton (Next.js Suspense boundary)

---

## [1.3.2] — 2025-12-xx

### Added
- **Page `/certifications`** (dedicated) — diplomas, active certifications, in-preparation
  - RNCP 6 (Développeur Concepteur Logiciel), RNCP 5 (TSSR), RNCP 4 (TAI), Linguaskill C1+
  - Trailhead Ranger (active) with animated counters (badges, points, trails)
  - Upcoming: Salesforce Admin, Platform Developer I, ISC2 CC (2026)
  - Status badges: ✓ Completed, ↻ Active, ◎ In preparation
- **Table of Contents** (blog) — sticky sidebar on `lg` screens, auto-generated from `##`/`###`
  - `extractToc()` skips code fences to avoid false positives
  - `H2`/`H3` server components add `id` anchors with `scroll-mt-24`
- **Related posts** — tag-overlap scoring, max 3 per article
- **Prev/Next navigation** on blog posts
- **Author card** on each blog post
- **JSON-LD BlogPosting + BreadcrumbList** on each blog post page
- **`BackToTop`** client button on blog post pages
- **`RelatedPosts`** component

### Removed
- Certifications accordion from homepage (moved to dedicated page)

---

## [1.3.1] — 2025-11-xx

### Added
- **`TrustedBy.tsx`** — "Trusted by" logos section (replaces empty testimonials placeholder)
  - Logos: LD Digitales, Midrange (in `/public/companies/`)
- **Feature flag** `NEXT_PUBLIC_SHOW_TESTIMONIALS` — `false` by default (shows logos), `true` activates real testimonials from Supabase
- **`ScrollToTop.tsx`** — sticky scroll-to-top button (appears after 300px, smooth scroll)

---

## [1.3.0] — 2025-10-xx

### Added
- **Dark mode** — `next-themes` with `darkMode: ["class"]` Tailwind config
  - `suppressHydrationWarning` on `<html>` to prevent FOUC
  - `ThemeToggle` client component (persists to `localStorage`)
- **`app/manifest.ts`** — PWA manifest (standalone, icons, theme color)
- **`SECURITY.md`** — security policy, responsible disclosure contact
- **`/.well-known/security.txt`** — RFC 9116 compliant
- **HTTP security headers** in `next.config.mjs`:
  - `Content-Security-Policy` (CSP with Calendly, Supabase, Upstash, Formspree)
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` (camera, microphone, geolocation disabled)
  - `Strict-Transport-Security` (HSTS, 2 years, preload)

### Changed
- Hero simplified: 2-column grid (avatar + text). `ProfileFactsCard` and `ProfileNarrative` moved to `/about`
- Track toggle persists via cookie (SSR-safe, no flash on first load)

---

## [1.2.0] — 2025-09-xx

### Added
- **Page `/about`** (dedicated) — `ProfileFactsCard`, `AboutTrackIntro`, timeline, values, goals
  - Track-aware content (Salesforce vs IT Ops)
  - Supabase cached data with Redis SWR
- **Page `/colophon`** — full stack documentation (frontend, backend, infra, security)
- **`DevConsoleMessage.tsx`** — styled `console.log` for developers opening DevTools
- **`SkipToContent.tsx`** — accessible skip link (visible on keyboard focus)
- **`ScrollProgress.tsx`** — reading progress bar on blog posts
- **JSON-LD** — `Person`, `WebSite`, `ProfessionalService` graph in root layout
- **OG images** — `opengraph-image.tsx` (1200×630) and `twitter-image.tsx` via `@vercel/og`
- **Dynamic OG** per blog post — `[slug]/opengraph-image.tsx`
- **RSS feed** — `/feed.xml` (RSS 2.0, 38 EN articles, `<link rel="alternate">` in `<head>`)
- **Sitemap** — `/sitemap.xml` with priorities, blog posts, and project slugs from Supabase
- **`robots.txt`** — allow all, sitemap URL declared
- **hreflang** — `alternates.languages` in metadata for EN/FR canonical handling
- **Rate-limiting** — Upstash Redis, 5 requests / 10 min per IP on `/api/contact`
- **Honeypot field** on contact form (anti-spam, no CAPTCHA)
- **Supabase RLS** — Row Level Security activated on all tables
- **`scripts/apply-supabase-sql.ts`** — idempotent migration script (`npm run db:migrate`)

---

## [1.1.0] — 2025-08-xx

### Added
- **Track toggle** — Salesforce ↔ IT Ops, persisted via cookie + localStorage
  - Hero: distinct taglines, tags, and accent colors per track
  - Skills, Services sections adapt to active track
- **next-intl** — EN (default) / FR bilingual support, `Accept-Language` detection
- **Space Grotesk** (display) + **Inter** (body) via `next/font/google`
- **Blog** — MDX pipeline (`@next/mdx`, `remark-frontmatter`), 38 articles (EN + FR)
  - Tag pages, reading time, date formatting
  - `BlogPostRenderer` client fallback for select posts
- **GitHub Actions CI** — Node 20, `npm ci`, lint → typecheck → test → build
- **`LICENSE`** — MIT
- **`README.md`** — badges CI/live/license, stack table, architecture, env vars, scripts

---

## [1.0.0] — 2025-07-xx

### Added
- Initial Next.js 15 (App Router) + React 19 + TypeScript 5 setup
- Tailwind CSS with custom design tokens
- Supabase backend: projects, about, certifications, contact, testimonials tables
- Upstash Redis: API response caching, rate-limiting
- Formspree: contact form fallback
- Vercel Analytics + Speed Insights (production only)
- One-page landing: Hero, Skills, Experience, Services, Projects, Blog, Contact sections
- `Accordion.tsx` for experience section (accessible: `aria-controls`, `aria-expanded`)
- `Navbar.tsx` with active section indicators
- `ContactForm.tsx` with Supabase API route + Formspree fallback + Calendly modal

---

[Unreleased]: https://github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev/compare/v2.0.0...HEAD
[2.0.0]: https://github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev/compare/v1.8.0...v2.0.0
[1.8.0]: https://github.com/Aiyeesha/portfolio-next/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/Aiyeesha/portfolio-next/compare/v1.6.0...v1.7.0
[1.6.0]: https://github.com/Aiyeesha/portfolio-next/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/Aiyeesha/portfolio-next/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/Aiyeesha/portfolio-next/compare/v1.3.4...v1.4.0
[1.3.4]: https://github.com/Aiyeesha/portfolio-next/compare/v1.3.3...v1.3.4
[1.3.3]: https://github.com/Aiyeesha/portfolio-next/compare/v1.3.2...v1.3.3
[1.3.2]: https://github.com/Aiyeesha/portfolio-next/compare/v1.3.1...v1.3.2
[1.3.1]: https://github.com/Aiyeesha/portfolio-next/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/Aiyeesha/portfolio-next/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/Aiyeesha/portfolio-next/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/Aiyeesha/portfolio-next/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/Aiyeesha/portfolio-next/releases/tag/v1.0.0
