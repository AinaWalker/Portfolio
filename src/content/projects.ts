// Projects and case studies — source: specs/content.md (P-PROJECTS, P-CASE). FR and EN are edited together.
// Only facts from the CV or confirmed by the owner (Q-04): no client name, year, team size or figure.
import type { Lang } from '../i18n/ui';

export type Visual = 'shop' | 'map' | 'a11y';

interface LongCase {
  slug: string;
  format: 'long';
  visual: Visual;
  name: string;
  title: string;
  note: string;
  description: string;
  context: string;
  role: string;
  took: string;
  stack: string;
  type: string;
  visualLabel: string;
  visualNotes: string[];
  client?: string;
  source?: string;
}

interface ShortCase {
  slug: string;
  format: 'short';
  name: string;
  title: string;
  note: string;
  description: string;
  summary: string;
  stack: string;
  type: string;
  /** Set for a personal project (R-CONTENT-05); client projects are shown as anonymised. */
  client?: string;
  /** Public repository of a personal project (EX-CONTENT-05c). */
  source?: string;
}

export type Case = LongCase | ShortCase;

const fr: Case[] = [
  {
    slug: 'odoo-ecommerce',
    format: 'long',
    visual: 'shop',
    name: 'E-commerce Odoo',
    title: 'E-commerce Odoo couvrant tout le processus de vente',
    note: 'Odoo · site web · portail client',
    description: "Étude de cas : un site vitrine et une boutique Odoo, du catalogue au portail client. Intégration des maquettes et configuration du back-office.",
    context: "Un client voulait un site vitrine et une boutique en ligne sur Odoo, couvrant tout le processus de vente, du catalogue jusqu'au portail client. Avec Odoo, le site, la boutique et la gestion des ventes partagent la même base : une commande passée en ligne arrive directement dans le back-office.",
    role: "J'ai intégré les maquettes du designer, personnalisé le tunnel d'achat et le portail client, et configuré le back-office.",
    took: "Rester fidèle aux maquettes Figma sans modifier le code standard d'Odoo : j'ai adapté les gabarits QWeb par héritage et écrit les styles en SCSS dans les assets du thème, pour que les mises à jour d'Odoo restent possibles. J'ai personnalisé le tunnel d'achat (panier, adresse, paiement) et les pages du portail client (commandes, factures). La livraison suivait les tickets JIRA et l'intégration continue (Jenkins).",
    stack: 'Odoo, Figma, JIRA, Jenkins, SVN',
    type: 'Site web et boutique',
    visualLabel: "Reconstitution d'une boutique en ligne : catalogue de trois produits et panier, marque fictive",
    visualNotes: ['catalogue', 'panier', 'portail client'],
  },
  {
    slug: 'odoo-points-de-vente-veterinaires',
    format: 'long',
    visual: 'map',
    name: 'Points de vente vétérinaires',
    title: 'Gestion de points de vente vétérinaires',
    note: 'Odoo.sh · API Google Maps',
    description: "Étude de cas : une application Odoo de gestion de points de vente de produits animaliers et vétérinaires, reliée à l'API Google Maps.",
    context: "Une application de gestion de points de vente de produits animaliers et vétérinaires, construite sur Odoo et reliée à l'API Google Maps. Les points de vente sont gérés dans le back-office Odoo (adresse, coordonnées) et la carte du site se met à jour seule.",
    role: "J'ai intégré les maquettes, travaillé sur le back-office et le portail client, en collaboration avec les designers et l'équipe backend.",
    took: "Intégrer une carte Google Maps dans des écrans Odoo : un marqueur par point de vente avec sa fiche au clic, la recherche du point de vente le plus proche, et une liste des points de vente à côté de la carte pour ceux qui ne peuvent pas l'utiliser. La clé de l'API est restreinte au domaine du site. Le code était partagé entre plusieurs équipes (Git, GitHub, SVN) et déployé sur Odoo.sh.",
    stack: 'Odoo, Odoo.sh, API Google Maps, Git, GitHub, SVN, Figma, JIRA',
    type: 'Application web',
    visualLabel: 'Reconstitution : une carte avec des points de vente et la liste correspondante, données fictives',
    visualNotes: ['carte', 'liste des points de vente', 'portail'],
  },
  {
    slug: 'wordpress-rgaa',
    format: 'long',
    visual: 'a11y',
    name: 'Site WordPress RGAA',
    title: 'Site WordPress conforme au RGAA',
    note: 'WordPress · accessibilité',
    description: "Étude de cas : un site vitrine WordPress conforme au RGAA et aux WCAG, intégré de façon accessible dès les maquettes.",
    context: 'Un site vitrine WordPress qui devait être conforme au RGAA et aux WCAG.',
    role: "J'ai développé un thème sur mesure à partir des maquettes, intégré de façon accessible, et configuré le back-office.",
    took: "Appliquer les exigences du RGAA dès l'intégration : contrastes suffisants, navigation complète au clavier avec un lien d'évitement et un focus visible, titres et zones bien structurés, formulaires correctement étiquetés. J'ai signalé au designer les contrastes insuffisants des maquettes pour les corriger, et le back-office permet de saisir le texte alternatif des images. Chaque page était vérifiée avec un outil automatique, puis testée à la main au clavier et avec un lecteur d'écran.",
    stack: 'WordPress, Figma, JIRA, Jenkins, SVN',
    type: 'Site web',
    visualLabel: "Reconstitution d'une page annotée : ordre de tabulation, contrastes et étiquettes de formulaire",
    visualNotes: ['ordre de tabulation', 'contrastes', 'étiquettes'],
  },
  {
    slug: 'immobilier-web-mobile',
    format: 'short',
    name: 'Application immobilière',
    title: 'Application immobilière web et mobile',
    note: 'React · React Native · Strapi',
    description: 'Projet : une application de vente et de location immobilière, sur le web et sur mobile (React, React Native, Strapi).',
    summary: "Une application de vente et de location immobilière, sur le web et sur mobile : liste d'annonces, recherche avec filtres, fiches de biens et favoris. J'ai intégré les maquettes sur les deux plateformes et configuré le back-office Strapi.",
    stack: 'React, React Native, Strapi, Git, GitLab, Figma, JIRA',
    type: 'Application web et mobile',
  },
  {
    slug: 'membres-gamification',
    format: 'short',
    name: 'Membres et gamification',
    title: 'Application de membres avec gamification',
    note: 'React · React Native',
    description: 'Projet : une application de membres avec une carte à code QR, des points gagnés aux rassemblements et échangés contre des produits du quotidien.',
    summary: "Une application de gestion de membres avec un programme de points. Chaque membre a une carte avec un code QR, scannée à chaque rassemblement : il gagne des points, qu'il échange ensuite contre des produits de première nécessité ou du quotidien. J'ai intégré les maquettes web et mobile et configuré le back-office.",
    stack: 'React, React Native, Git, GitLab, Figma, JIRA',
    type: 'Application web et mobile',
  },
  {
    slug: 'plateforme-bim',
    format: 'short',
    name: 'Plateforme BIM',
    title: 'Plateforme BIM',
    note: 'React · Java',
    description: 'Projet : une plateforme de modélisation des données du bâtiment (BIM), intégration des maquettes et conception graphique.',
    summary: "Une plateforme de modélisation des données du bâtiment. J'ai intégré les maquettes et participé à la conception graphique avec le designer.",
    stack: 'React, Java, Zeplin, JIRA, Jenkins, SVN',
    type: 'Application web',
  },
  {
    slug: 'belote-gasy',
    format: 'short',
    name: 'Belote Gasy',
    title: 'Belote Gasy, la belote malgache sur Android',
    note: 'Flutter · projet personnel',
    description: 'Projet personnel : une application Android de belote malgache, en français et en malgache, à jouer seul contre des bots ou à plusieurs en Wi-Fi ou en Bluetooth.',
    summary: "Une application Android de belote malgache, en français et en malgache. On joue seul contre trois bots, ou de deux à quatre sur des téléphones proches, en Wi-Fi ou en Bluetooth, sans serveur ni compte. Le téléphone hôte arbitre la partie : aucun joueur ne reçoit les cartes des autres. Les règles sont écrites en spécifications avec des exemples, et chaque exemple devient un test.",
    stack: 'Flutter, Dart, WebSocket, Google Nearby Connections, GitHub Actions',
    type: 'Application mobile',
    client: 'Projet personnel',
    source: 'https://github.com/AinaWalker/Belote-gasy',
  },
];

const en: Case[] = [
  {
    slug: 'odoo-ecommerce',
    format: 'long',
    visual: 'shop',
    name: 'Odoo e-commerce',
    title: 'Odoo e-commerce covering the whole sales process',
    note: 'Odoo · website · customer portal',
    description: 'Case study: an Odoo showcase website and shop, from the catalogue to the customer portal. Mock-up integration and back-office configuration.',
    context: 'A client wanted a showcase website and an online shop on Odoo, covering the whole sales process, from the catalogue to the customer portal. With Odoo, the website, the shop and sales management share the same database: an order placed online lands straight in the back office.',
    role: 'I integrated the designer’s mock-ups, customised the checkout and the customer portal, and configured the back office.',
    took: 'Staying true to the Figma mock-ups without changing Odoo’s standard code: I adapted the QWeb templates through inheritance and wrote the styles in SCSS in the theme’s assets, so that Odoo updates remain possible. I customised the checkout (cart, address, payment) and the customer portal pages (orders, invoices). Delivery followed JIRA tickets and continuous integration (Jenkins).',
    stack: 'Odoo, Figma, JIRA, Jenkins, SVN',
    type: 'Website and shop',
    visualLabel: 'Reconstruction of an online shop: a three-product catalogue and a cart, fictional brand',
    visualNotes: ['catalogue', 'cart', 'customer portal'],
  },
  {
    slug: 'odoo-points-de-vente-veterinaires',
    format: 'long',
    visual: 'map',
    name: 'Veterinary points of sale',
    title: 'Veterinary points of sale',
    note: 'Odoo.sh · Google Maps API',
    description: 'Case study: an Odoo application to manage pet and veterinary product stores, connected to the Google Maps API.',
    context: 'An application to manage pet and veterinary product stores, built on Odoo and connected to the Google Maps API. The stores are managed in the Odoo back office (address, coordinates) and the website’s map updates by itself.',
    role: 'I integrated the mock-ups and worked on the back office and the customer portal, with the designers and the back-end team.',
    took: 'Embedding a Google Maps map in Odoo screens: one marker per store with its details on click, a search for the nearest store, and a list of stores next to the map for people who cannot use it. The API key is restricted to the site’s domain. Several teams shared the code (Git, GitHub, SVN), deployed on Odoo.sh.',
    stack: 'Odoo, Odoo.sh, Google Maps API, Git, GitHub, SVN, Figma, JIRA',
    type: 'Web application',
    visualLabel: 'Reconstruction: a map with points of sale and the matching list, fictional data',
    visualNotes: ['map', 'list of points of sale', 'portal'],
  },
  {
    slug: 'wordpress-rgaa',
    format: 'long',
    visual: 'a11y',
    name: 'RGAA WordPress site',
    title: 'RGAA-compliant WordPress site',
    note: 'WordPress · accessibility',
    description: 'Case study: a WordPress showcase website compliant with RGAA and WCAG, integrated accessibly from the mock-ups.',
    context: 'A WordPress showcase website that had to comply with RGAA and WCAG.',
    role: 'I built a custom theme from the mock-ups, integrated accessibly, and configured the back office.',
    took: 'Applying RGAA requirements from the start of the integration: sufficient contrast, full keyboard navigation with a skip link and a visible focus, well-structured headings and regions, properly labelled forms. I flagged insufficient contrast in the mock-ups to the designer so it could be fixed, and the back office lets editors enter the alternative text of images. Each page was checked with an automated tool, then tested by hand with the keyboard and a screen reader.',
    stack: 'WordPress, Figma, JIRA, Jenkins, SVN',
    type: 'Website',
    visualLabel: 'Reconstruction of an annotated page: tab order, contrast and form labels',
    visualNotes: ['tab order', 'contrast', 'labels'],
  },
  {
    slug: 'immobilier-web-mobile',
    format: 'short',
    name: 'Real-estate app',
    title: 'Real-estate app, web and mobile',
    note: 'React · React Native · Strapi',
    description: 'Project: an app to buy, sell and rent property, on the web and on mobile (React, React Native, Strapi).',
    summary: 'An app to buy, sell and rent property, on the web and on mobile: listings, search with filters, property pages and favourites. I integrated the mock-ups on both platforms and configured the Strapi back office.',
    stack: 'React, React Native, Strapi, Git, GitLab, Figma, JIRA',
    type: 'Web and mobile app',
  },
  {
    slug: 'membres-gamification',
    format: 'short',
    name: 'Members and gamification',
    title: 'Members app with gamification',
    note: 'React · React Native',
    description: 'Project: a members app with a QR-code card, points earned at gatherings and exchanged for everyday products.',
    summary: 'A members management app with a points programme. Each member has a card with a QR code, scanned at every gathering: they earn points, which they then exchange for basic necessities or other everyday products. I integrated the web and mobile mock-ups and configured the back office.',
    stack: 'React, React Native, Git, GitLab, Figma, JIRA',
    type: 'Web and mobile app',
  },
  {
    slug: 'plateforme-bim',
    format: 'short',
    name: 'BIM platform',
    title: 'BIM platform',
    note: 'React · Java',
    description: 'Project: a building information modelling (BIM) platform, mock-up integration and visual design.',
    summary: 'A building information modelling platform. I integrated the mock-ups and worked on the visual design with the designer.',
    stack: 'React, Java, Zeplin, JIRA, Jenkins, SVN',
    type: 'Web application',
  },
  {
    slug: 'belote-gasy',
    format: 'short',
    name: 'Belote Gasy',
    title: 'Belote Gasy, Malagasy belote on Android',
    note: 'Flutter · personal project',
    description: 'Personal project: an Android app for Malagasy belote, in French and Malagasy, to play alone against bots or together over Wi-Fi or Bluetooth.',
    summary: "An Android app for Malagasy belote, in French and Malagasy. Play alone against three bots, or two to four players on nearby phones over Wi-Fi or Bluetooth, with no server and no account. The host phone referees the game: no player ever receives the others' cards. The rules are written as specifications with examples, and each example becomes a test.",
    stack: 'Flutter, Dart, WebSocket, Google Nearby Connections, GitHub Actions',
    type: 'Mobile app',
    client: 'Personal project',
    source: 'https://github.com/AinaWalker/Belote-gasy',
  },
];

export const projects: Record<Lang, Case[]> = { fr, en };

export const projectsUi = {
  fr: {
    title: 'Projets — Aina Raharison',
    description: "Sept projets d'Aina Raharison, de l'e-commerce Odoo à l'application mobile. Projets clients anonymisés, visuels reconstitués.",
    h1: 'Projets',
    lead: "Sept projets, de l'e-commerce Odoo à l'application mobile. Les projets clients sont anonymisés : les visuels sont des reconstitutions.",
    longTitle: 'Études de cas',
    shortTitle: 'Autres projets',
    crumb: 'Projets',
    context: 'Contexte',
    role: 'Mon rôle',
    took: 'Ce que le projet demandait',
    summary: 'Le projet',
    facts: { stack: 'Stack', type: 'Type', client: 'Client', source: 'Code source' },
    client: 'Projet client, anonymisé',
    caption: 'Reconstitution : marque fictive, aucune donnée client.',
    other: 'Autres projets',
    previous: '← Projet précédent',
    next: 'Projet suivant →',
    all: 'Tous les projets',
  },
  en: {
    title: 'Projects — Aina Raharison',
    description: "Seven projects by Aina Raharison, from Odoo e-commerce to mobile apps. Client projects anonymised, reconstructed visuals.",
    h1: 'Projects',
    lead: 'Seven projects, from Odoo e-commerce to mobile apps. Client projects are anonymised: the visuals are reconstructions.',
    longTitle: 'Case studies',
    shortTitle: 'Other projects',
    crumb: 'Projects',
    context: 'Context',
    role: 'My role',
    took: 'What it took',
    summary: 'The project',
    facts: { stack: 'Stack', type: 'Type', client: 'Client', source: 'Source code' },
    client: 'Client project, anonymised',
    caption: 'Reconstruction: fictional brand, no client data.',
    other: 'Other projects',
    previous: '← Previous project',
    next: 'Next project →',
    all: 'All projects',
  },
} as const;
