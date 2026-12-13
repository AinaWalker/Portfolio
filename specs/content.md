# Content

Site map, page requirements and texts. The texts are the source for `src/content/` (phase 3). French is written
first; English follows the same structure.

Placeholders `[À CONFIRMER]` / `[TO CONFIRM]` mark facts that are not in the CV yet. They must be replaced before
production (`R-CONTENT-01`). No figure is invented (`R-CONTENT-02`).

---

## Message

- **FR** — Développeur Odoo full-stack depuis 7 ans, je construis des sites, des boutiques et des portails clients
  Odoo accessibles et rapides, de la maquette Figma au module Python.
- **EN** — Full-stack Odoo developer with 7 years' experience: I build accessible, fast Odoo websites, shops and
  customer portals, from the Figma mock-up to the Python module.

In 30 seconds a reader knows, in this order: (1) full-stack Odoo, v12 to v20; (2) accessible, fast interfaces,
proven by the site itself; (3) remote from Antananarivo, 1 to 2 hours ahead of France; (4) how to get in touch.

Audience: Odoo partners and IT services companies in France, European start-ups, SMEs as direct clients. Goal: a
permanent full-remote position. Freelance missions are paused while the owner is under contract (`R-CONTENT-04`). Tone: open to conversations, no announcement of
an active job search.

---

## Site map

| Id | Page | FR route | EN route | Indexed |
|---|---|---|---|---|
| P-HOME | Home | `/` | `/en/` | yes |
| P-PROJECTS | Projects | `/projets/` | `/en/projects/` | yes |
| P-CASE | Case study ×7 | `/projets/<slug>/` | `/en/projects/<slug>/` | yes |
| P-ABOUT | About | `/a-propos/` | `/en/about/` | yes |
| P-COLOPHON | How this site is built | `/coulisses/` | `/en/colophon/` | yes |
| P-CONTACT | Contact | `/contact/` | `/en/contact/` | yes |
| P-THANKS | Message sent | `/contact/merci/` | `/en/contact/thanks/` | no |
| P-LEGAL | Legal notice and privacy | `/mentions-legales/` | `/en/legal/` | yes |
| P-404 | Not found | `/404` | `/en/404` | no |
| CV | CV (PDF, no phone number) | `/cv-aina-raharison.pdf` | `/en/cv-aina-raharison.pdf` | no |

Case study slugs (the same in both languages):

| Order | Slug | Project | Format |
|---|---|---|---|
| 1 | `odoo-ecommerce` | Odoo e-commerce covering the whole sales process | long |
| 2 | `odoo-points-de-vente-veterinaires` | Veterinary points of sale (Odoo + Google Maps) | long |
| 3 | `wordpress-rgaa` | WordPress site compliant with RGAA and WCAG | long |
| 4 | `immobilier-web-mobile` | Real-estate app, web and mobile | short |
| 5 | `membres-gamification` | Members app with gamification | short |
| 6 | `plateforme-bim` | BIM platform | short |
| 7 | `belote-gasy` | Belote Gasy, Malagasy belote on Android (personal project, added by the owner on 2026-12-03) | short |

### R-PAGE-01 — Navigation

The header holds the name (link to home), four entries — Projets / Projects, À propos / About, Coulisses /
Colophon, Contact — and the language link (`R-I18N-03`). The current page's link has `aria-current="page"`.
Test: `browser`

### R-PAGE-02 — Footer

The footer holds the email link, LinkedIn, the CV link, the legal page and the line « Site sans traceur ni cookie »
/ "No trackers, no cookies".
Test: `build`

### R-PAGE-10 — Links to other sites open in a new tab

Links to other sites (LinkedIn, GitHub repositories) open in a new tab, as the owner asked on 2026-12-05. Each one has
`target="_blank"` and `rel="noopener noreferrer"`, shows a small arrow icon, and tells assistive technology in the
page language: « (nouvel onglet) » / "(opens in a new tab)" (WCAG technique G201). `mailto:` links and links inside
the site do not change.
Test: `build`

- **EX-PAGE-10a** — Given `dist/`, when every link to another site is read, then it has `target="_blank"`,
  `rel="noopener noreferrer"` and the new-tab text in its page's language; no link inside the site has
  `target="_blank"`.

### R-PAGE-03 — Contact always reachable

On the home page at 390 × 844, the email link and the LinkedIn link are visible without scrolling.
Test: `browser`

- **EX-PAGE-03a** — Given the home page at 390 × 844, when it is loaded, then the email link and the LinkedIn link
  are inside the viewport.

### R-PAGE-04 — Case study structure

Every long case study has, in this order, the sections Contexte / Context, Mon rôle / My role, Ce que le projet
demandait / What it took, then a facts box (stack, platform, "client project, anonymised"), a reconstructed and
annotated visual, and links to the previous and next case studies. Short case studies have a summary and the stack.
Only facts from the CV are used: no client name, year, team size or figure (Q-04: not known). Sections can be
enriched later if the owner recovers facts.
Test: `build`

### R-PAGE-05 — Client confidentiality

Client projects show no client name, logo, screenshot or data unless the owner confirms it is allowed. Visuals are
reconstructions with a fictional brand, and their caption says so.
Test: `manual`

### R-PAGE-06 — Contact details

The only contact details on the site are the email `af.raharison@gmail.com` and the LinkedIn profile
`https://www.linkedin.com/in/aina-fanambinana-raharison-bb14b6313/`. See `R-SEC-04` for the phone number.
Test: `build`

### R-PAGE-07 — The home page leads with Odoo

The home page shows Odoo work before quality claims: right after the opening section comes "Sur Odoo, concrètement"
/ "Odoo, in practice", listing the six Odoo areas the owner confirmed (2026-12-03): website themes, QWeb templates,
e-commerce, customer portal, custom modules, reports. The proof block (scores, colophon link) comes after the selected
projects. No Odoo skill the owner did not confirm is listed in that section (migrations, Odoo.sh and API integrations
appear only where the CV states them).
Test: `build`

- **EX-PAGE-07a** — Given the built FR and EN home pages, when their `h2` headings are listed in order, then the first
  is "Sur Odoo, concrètement" / "Odoo, in practice", and the proof block comes after "Projets choisis" / "Selected
  projects".
- **EX-PAGE-07b** — Given that section, when its items are counted, then there are exactly six, one per confirmed area.

---

## Texts — French

### Accueil (P-HOME)

- **Sur-titre** : Aina Raharison · Développeur Odoo full-stack
- **H1** : Des sites et des modules Odoo sur mesure, du thème au code Python.
- **Chapô** : Depuis 7 ans, je développe sur Odoo (v12 à v20) : thèmes de site web, boutiques e-commerce, portails
  clients, modules personnalisés et rapports. Côté front, je reproduis fidèlement les maquettes Figma en interfaces
  accessibles (WCAG, RGAA) et rapides, avec Odoo, WordPress ou React.
- **Liens de contact** (des liens texte, pas des boutons) : af.raharison@gmail.com · LinkedIn · CV (PDF)
- **Ligne pratique** (note mono, 14 px) : Remote depuis Antananarivo (UTC+3), 1 à 2 h d'avance sur Paris. Ouvert
  aux échanges sur de futurs postes en full remote.

**Sur Odoo, concrètement** (`R-PAGE-07`, six domaines confirmés par le propriétaire)
1. **Thèmes de site web** — la mise en page, les styles et les blocs du site Odoo, fidèles à la maquette.
2. **Templates QWeb** — héritage et personnalisation des vues du site, de la boutique et du portail.
3. **E-commerce** — catalogue, fiche produit, panier et tunnel de commande.
4. **Portail client** — les pages et les parcours que les clients utilisent après la vente.
5. **Modules personnalisés** — des modules Odoo sur mesure en Python, pour les besoins propres à chaque client.
6. **Rapports** — des rapports QWeb personnalisés.

**Au-delà d'Odoo** (deux blocs)
1. **Une intégration fidèle à la maquette.** Maquettes Figma, Zeplin ou Adobe XD transformées en HTML, CSS,
   JavaScript, React et React Native, compatibles avec tous les navigateurs, en lien avec les designers et l'équipe
   backend.
2. **Une qualité qui se vérifie.** Accessibilité WCAG et RGAA, SEO travaillé avec les équipes référencement,
   respect des standards du W3C.

**Projets choisis** : les 3 études de cas longues. Lien : « Les 7 projets → »

**Preuve** (après les projets)
- Ce site est ma première démonstration : Lighthouse, axe et navigation au clavier vérifiés à chaque modification.
  Voir comment il est construit →

**Parcours**
- 2026 → aujourd'hui · Développeur Odoo full-stack · Captivea
- 2025 – 2026 · Développeur front-end et intégrateur · Freelance
- 2019 – 2025 · Intégrateur web · Etech Consulting

**Contact** : Un poste en remote, une question sur Odoo ou sur l'accessibilité ? Écrivez-moi.
af.raharison@gmail.com · LinkedIn · Formulaire de contact →

### Projets (P-PROJECTS)

- **H1** : Projets
- **Chapô** : Six projets, de l'e-commerce Odoo à l'application mobile. Les projets clients sont anonymisés : les
  visuels sont des reconstitutions.
- Liste : les 3 projets longs en premier, plus développés ; les 3 courts ensuite.

### Études de cas (P-CASE)

**1. E-commerce Odoo couvrant tout le processus de vente** — `odoo-ecommerce`
- **Contexte** : un client voulait un site vitrine et une boutique en ligne sur Odoo, couvrant tout le processus de
  vente, du catalogue jusqu'au portail client. Avec Odoo, le site, la boutique et la gestion des ventes partagent la
  même base : une commande passée en ligne arrive directement dans le back-office.
- **Mon rôle** : j'ai intégré les maquettes du designer, personnalisé le tunnel d'achat et le portail client, et
  configuré le back-office.
- **Ce que le projet demandait** : rester fidèle aux maquettes Figma sans modifier le code standard d'Odoo : j'ai
  adapté les gabarits QWeb par héritage et écrit les styles en SCSS dans les assets du thème, pour que les mises à
  jour d'Odoo restent possibles. J'ai personnalisé le tunnel d'achat (panier, adresse, paiement) et les pages du
  portail client (commandes, factures). La livraison suivait les tickets JIRA et l'intégration continue (Jenkins).
- **Fiche** : Odoo, Figma, JIRA, Jenkins, SVN · Site web · Projet client, anonymisé

**2. Gestion de points de vente vétérinaires** — `odoo-points-de-vente-veterinaires`
- **Contexte** : une application de gestion de points de vente de produits animaliers et vétérinaires, construite sur
  Odoo et reliée à l'API Google Maps. Les points de vente sont gérés dans le back-office Odoo (adresse, coordonnées)
  et la carte du site se met à jour seule.
- **Mon rôle** : j'ai intégré les maquettes, travaillé sur le back-office et le portail client, en collaboration avec
  les designers et l'équipe backend.
- **Ce que le projet demandait** : intégrer une carte Google Maps dans des écrans Odoo : un marqueur par point de
  vente avec sa fiche au clic, la recherche du point de vente le plus proche, et une liste des points de vente à côté
  de la carte pour ceux qui ne peuvent pas l'utiliser. La clé de l'API est restreinte au domaine du site. Le code
  était partagé entre plusieurs équipes (Git, GitHub, SVN) et déployé sur Odoo.sh.
- **Fiche** : Odoo, Odoo.sh, API Google Maps, Git, GitHub, SVN, Figma, JIRA · Application web · Projet client,
  anonymisé

**3. Site WordPress conforme au RGAA** — `wordpress-rgaa`
- **Contexte** : un site vitrine WordPress qui devait être conforme au RGAA et aux WCAG.
- **Mon rôle** : j'ai développé un thème sur mesure à partir des maquettes, intégré de façon accessible, et configuré
  le back-office.
- **Ce que le projet demandait** : appliquer les exigences du RGAA dès l'intégration : contrastes suffisants,
  navigation complète au clavier avec un lien d'évitement et un focus visible, titres et zones bien structurés,
  formulaires correctement étiquetés. J'ai signalé au designer les contrastes insuffisants des maquettes pour les
  corriger, et le back-office permet de saisir le texte alternatif des images. Chaque page était vérifiée avec un
  outil automatique, puis testée à la main au clavier et avec un lecteur d'écran.
- **Fiche** : WordPress, Figma, JIRA, Jenkins, SVN · Site web · Projet client, anonymisé

**4. Application immobilière web et mobile** (court) — `immobilier-web-mobile`
- Une application de vente et de location immobilière, sur le web et sur mobile : liste d'annonces, recherche avec
  filtres, fiches de biens et favoris. J'ai intégré les maquettes sur les deux plateformes et configuré le back-office
  Strapi.
- **Fiche** : React, React Native, Strapi, Git, GitLab, Figma, JIRA

**5. Application de membres avec gamification** (court) — `membres-gamification`
- Une application de gestion de membres avec un programme de points. Chaque membre a une carte avec un code QR,
  scannée à chaque rassemblement : il gagne des points, qu'il échange ensuite contre des produits de première
  nécessité ou du quotidien. J'ai intégré les maquettes web et mobile et configuré le back-office.
- **Fiche** : React, React Native, Git, GitLab, Figma, JIRA

**6. Plateforme BIM** (court) — `plateforme-bim`
- Une plateforme de modélisation des données du bâtiment. J'ai intégré les maquettes et participé à la conception
  graphique avec le designer.
- **Fiche** : React, Java, Zeplin, JIRA, Jenkins, SVN

**7. Belote Gasy** (court, projet personnel) — `belote-gasy`
- Une application Android de belote malgache, en français et en malgache. On joue seul contre trois bots, ou de deux à
  quatre sur des téléphones proches, en Wi-Fi ou en Bluetooth, sans serveur ni compte. Le téléphone hôte arbitre la
  partie : aucun joueur ne reçoit les cartes des autres. Les règles sont écrites en spécifications avec des exemples,
  et chaque exemple devient un test.
- **Fiche** : Flutter, Dart, WebSocket, Google Nearby Connections, GitHub Actions · Client : Projet personnel · Code source : `github.com/AinaWalker/Belote-gasy`

### À propos (P-ABOUT)

- **H1** : Intégrateur dans l'âme, développeur Odoo de métier.
- J'ai commencé par l'intégration web chez Etech Consulting en 2019 : six ans à transformer des maquettes Figma et
  Zeplin en interfaces responsive, au sein d'équipes de design, de backend et de SEO. J'y ai aussi intégré des sites
  WordPress et Odoo : site vitrine, e-commerce, portail client et back-office.
- Après une année en freelance (intégration Odoo, un site WordPress pour un consultant en hôtellerie et
  restauration), j'ai rejoint Captivea en février 2026 comme développeur Odoo full-stack.
- Je suis autonome, curieux et adaptable, à l'aise avec les clients comme en équipe, et fiable sur les délais
  serrés.
- **Compétences** :

  | Domaine | Détail |
  |---|---|
  | Odoo (v12 à v20) | Site web, e-commerce, portail client, rapports QWeb, back-office, Odoo.sh, XML, modules Python |
  | Front-end | HTML, CSS, JavaScript, React, React Native, Sass, PostCSS, Tailwind, Bootstrap, Material UI |
  | Back-end et CMS | Python, PHP, WordPress (thèmes sur mesure), Strapi |
  | Qualité web | Accessibilité WCAG et RGAA, responsive, SEO, compatibilité navigateurs, standards W3C |
  | Design | Figma, Adobe XD, Zeplin, Photoshop, Illustrator |
  | Outils | Git, GitHub, GitLab, SVN, Jenkins, JIRA, Linux, macOS, Windows |

- **Autres projets** : un site vitrine WordPress avec un thème sur mesure, dont j'ai aussi conçu les maquettes.
- **Formation** : Master II en informatique, Institut Supérieur Polytechnique de Madagascar (2019) · Licence en
  informatique, ISPM (2016).
- **Langues** : malgache (langue maternelle), français (courant), anglais (intermédiaire).
- **En dehors du code** : J'aime les endroits où l'art et la technique se croisent. Enfant, je dessinais sans
  arrêt ; aujourd'hui, j'aime toujours le dessin, et c'est un peu de ce regard que je mets dans chaque intégration.
  À côté : musique, jeux vidéo, basket et cuisine.

### Coulisses (P-COLOPHON)

- **H1** : Comment ce site est construit.
- **Chapô** : Un portfolio d'intégrateur doit se vérifier. Voici les scores, les choix et le code.
- **Scores** : tableau par page — Performance, Accessibilité, Bonnes pratiques, SEO, violations axe, poids, LCP —
  avec la date de mesure et le lien vers le run GitHub Actions (`R-CONTENT-03`).
- **Choix techniques** (une ligne et sa raison chacun) : Astro, HTML statique sans JavaScript par défaut ; CSS
  natif et tokens ; polices auto-hébergées en WOFF2 et sous-ensembles ; images AVIF et WebP ; View Transitions ;
  respect de `prefers-reduced-motion`.
- **Accessibilité** : les engagements `R-A11Y-…` et la façon dont chacun est testé.
- **Méthode** : chaque exigence est écrite avant le code, avec des exemples, puis testée en intégration continue.
- **Sécurité** : les en-têtes envoyés, avec les liens vers securityheaders.com et Mozilla Observatory. Aucun
  traceur, aucun cookie.
- **Code source** : lien vers le dépôt GitHub (rendu public à la mise en ligne).

### Contact (P-CONTACT)

- **H1** : Écrivez-moi.
- Un poste en remote, une question sur Odoo ou sur l'accessibilité : je réponds sous 48 h.
- af.raharison@gmail.com · LinkedIn
- Formulaire : voir [contact.md](contact.md).
- Votre message m'est transmis par email et n'est stocké nulle part ailleurs. Détails dans les mentions légales.

### Message envoyé (P-THANKS)

- **H1** : Merci, votre message est parti.
- Je vous réponds sous 48 h. Retour à l'accueil · Voir les projets

### Mentions légales et confidentialité (P-LEGAL)

- **Éditeur** : Aina Fanambinana Raharison, Antananarivo, Madagascar. Contact : af.raharison@gmail.com.
- **Hébergeur** : Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis.
- **Données personnelles** : seul le formulaire de contact en collecte (nom, email, message), pour répondre à votre
  demande. Le message est transmis par email via Resend et n'est pas stocké sur le site. Vous pouvez demander la
  suppression de nos échanges à la même adresse.
- **Cookies et statistiques** : aucun cookie, aucun traceur, aucun script de mesure. Le nombre de visites est
  compté par l'hébergeur (Cloudflare), côté serveur, sans donnée personnelle conservée par l'éditeur.

### 404 (P-404)

- **H1** : Cette page n'existe pas, ou plus.
- Accueil · Projets · Contact

---

## Texts — English

### Home (P-HOME)

- **Eyebrow**: Aina Raharison · Full-stack Odoo developer
- **H1**: Custom Odoo websites and modules, from the theme to the Python code.
- **Lead**: For 7 years I have been developing on Odoo (v12 to v20): website themes, online shops, customer portals,
  custom modules and reports. On the front end, I turn Figma mock-ups into faithful, accessible (WCAG, RGAA) and fast
  interfaces, with Odoo, WordPress or React.
- **Contact links**: af.raharison@gmail.com · LinkedIn · CV (PDF)
- **Practical line** (mono note, 14 px): Remote from Antananarivo (UTC+3), 1 to 2 hours ahead of Paris. Open to
  conversations about future full-remote roles.

**Odoo, in practice** (`R-PAGE-07`)
1. **Website themes** — layout, styles and building blocks of the Odoo website, true to the mock-up.
2. **QWeb templates** — inheriting and customising the views of the website, the shop and the portal.
3. **E-commerce** — catalogue, product page, cart and checkout.
4. **Customer portal** — the pages and journeys customers use after the sale.
5. **Custom modules** — tailor-made Odoo modules in Python, for each client's own needs.
6. **Reports** — customised QWeb reports.

**Beyond Odoo** (two blocks)
1. **Integration true to the mock-up.** Figma, Zeplin or Adobe XD mock-ups turned into HTML, CSS, JavaScript, React
   and React Native that works in every browser, alongside designers and back-end teams.
2. **Quality you can check.** WCAG and RGAA accessibility, SEO worked out with SEO teams, W3C standards.

**Selected projects**: the 3 long case studies. Link: "All 7 projects →"

**Proof** (after the projects)
- This site is my first demonstration: Lighthouse, axe and keyboard navigation checked on every change. See how it is
  built →

**Career**
- 2026 → today · Full-stack Odoo developer · Captivea
- 2025 – 2026 · Front-end developer and web integrator · Freelance
- 2019 – 2025 · Web integrator · Etech Consulting

**Contact**: A remote role, a question about Odoo or accessibility? Write to me.
af.raharison@gmail.com · LinkedIn · Contact form →

### Projects (P-PROJECTS)

- **H1**: Projects
- **Lead**: Six projects, from Odoo e-commerce to mobile apps. Client projects are anonymised: the visuals are
  reconstructions.

### Case studies (P-CASE)

**1. Odoo e-commerce covering the whole sales process** — `odoo-ecommerce`
- **Context**: a client wanted a showcase website and an online shop on Odoo, covering the whole sales process, from
  the catalogue to the customer portal. With Odoo, the website, the shop and sales management share the same database:
  an order placed online lands straight in the back office.
- **My role**: I integrated the designer’s mock-ups, customised the checkout and the customer portal, and configured
  the back office.
- **What it took**: staying true to the Figma mock-ups without changing Odoo’s standard code: I adapted the QWeb
  templates through inheritance and wrote the styles in SCSS in the theme’s assets, so that Odoo updates remain
  possible. I customised the checkout (cart, address, payment) and the customer portal pages (orders, invoices).
  Delivery followed JIRA tickets and continuous integration (Jenkins).
- **Facts**: Odoo, Figma, JIRA, Jenkins, SVN · Website · Client project, anonymised

**2. Veterinary points of sale** — `odoo-points-de-vente-veterinaires`
- **Context**: an application to manage pet and veterinary product stores, built on Odoo and connected to the Google
  Maps API. The stores are managed in the Odoo back office (address, coordinates) and the website’s map updates by
  itself.
- **My role**: I integrated the mock-ups and worked on the back office and the customer portal, with the designers and
  the back-end team.
- **What it took**: embedding a Google Maps map in Odoo screens: one marker per store with its details on click, a
  search for the nearest store, and a list of stores next to the map for people who cannot use it. The API key is
  restricted to the site’s domain. Several teams shared the code (Git, GitHub, SVN), deployed on Odoo.sh.
- **Facts**: Odoo, Odoo.sh, Google Maps API, Git, GitHub, SVN, Figma, JIRA · Web application · Client project,
  anonymised

**3. RGAA-compliant WordPress site** — `wordpress-rgaa`
- **Context**: a WordPress showcase website that had to comply with RGAA and WCAG.
- **My role**: I built a custom theme from the mock-ups, integrated accessibly, and configured the back office.
- **What it took**: applying RGAA requirements from the start of the integration: sufficient contrast, full keyboard
  navigation with a skip link and a visible focus, well-structured headings and regions, properly labelled forms. I
  flagged insufficient contrast in the mock-ups to the designer so it could be fixed, and the back office lets editors
  enter the alternative text of images. Each page was checked with an automated tool, then tested by hand with the
  keyboard and a screen reader.
- **Facts**: WordPress, Figma, JIRA, Jenkins, SVN · Website · Client project, anonymised

**4. Real-estate app, web and mobile** (short) — `immobilier-web-mobile`
- An app to buy, sell and rent property, on the web and on mobile: listings, search with filters, property pages and
  favourites. I integrated the mock-ups on both platforms and configured the Strapi back office.
- **Facts**: React, React Native, Strapi, Git, GitLab, Figma, JIRA

**5. Members app with gamification** (short) — `membres-gamification`
- A members management app with a points programme. Each member has a card with a QR code, scanned at every gathering:
  they earn points, which they then exchange for basic necessities or other everyday products. I integrated the web
  and mobile mock-ups and configured the back office.
- **Facts**: React, React Native, Git, GitLab, Figma, JIRA

**6. BIM platform** (short) — `plateforme-bim`
- A building information modelling platform. I integrated the mock-ups and worked on the visual design with the
  designer.
- **Facts**: React, Java, Zeplin, JIRA, Jenkins, SVN

**7. Belote Gasy** (short, personal project) — `belote-gasy`
- An Android app for Malagasy belote, in French and Malagasy. Play alone against three bots, or two to four players on
  nearby phones over Wi-Fi or Bluetooth, with no server and no account. The host phone referees the game: no player
  ever receives the others' cards. The rules are written as specifications with examples, and each example becomes a
  test.
- **Facts**: Flutter, Dart, WebSocket, Google Nearby Connections, GitHub Actions · Client: Personal project · Source code: `github.com/AinaWalker/Belote-gasy`

### About (P-ABOUT)

- **H1**: An integrator at heart, an Odoo developer by trade.
- I started as a web integrator at Etech Consulting in 2019: six years turning Figma and Zeplin mock-ups into
  responsive interfaces, in teams of designers, back-end developers and SEO specialists. I also built WordPress and
  Odoo sites there: showcase sites, e-commerce, customer portals and back offices.
- After a year as a freelancer (Odoo integration, a WordPress site for a hospitality consultant), I joined Captivea
  in February 2026 as a full-stack Odoo developer.
- I am autonomous, curious and adaptable, at ease with clients and in a team, and reliable on tight deadlines.
- **Skills**: same table as in French.
- **Other projects**: a WordPress showcase site with a custom theme, whose mock-ups I also designed.
- **Education**: Master's degree in computer science, Institut Supérieur Polytechnique de Madagascar (2019) ·
  Bachelor's degree in computer science, ISPM (2016).
- **Languages**: Malagasy (native), French (fluent), English (intermediate).
- **Away from the keyboard**: I like the places where art and technique meet. As a child I drew all the time; I
  still love drawing, and I bring a bit of that eye to every integration. Besides that: music, video games,
  basketball and cooking.

### Colophon (P-COLOPHON)

- **H1**: How this site is built.
- **Lead**: An integrator's portfolio should be checkable. Here are the scores, the choices and the code.
- Same sections as in French: scores, technical choices, accessibility, method, security, source code.

### Contact (P-CONTACT)

- **H1**: Write to me.
- A remote role, a question about Odoo or accessibility: I reply within 48 hours.
- Your message is sent to me by email and stored nowhere else. Details in the legal notice.

### Message sent (P-THANKS)

- **H1**: Thank you, your message is on its way.
- I will reply within 48 hours. Back to home · See the projects

### Legal notice and privacy (P-LEGAL)

- Same content as in French.

### 404 (P-404)

- **H1**: This page does not exist, or no longer does.
- Home · Projects · Contact

---

## Visuals to prepare

| Id | Visual | By | Note |
|---|---|---|---|
| V2 | Odoo e-commerce reconstruction (catalogue, product page, portal) | Built on the Design canvas | Fictional brand, no client data |
| V3 | Store map reconstruction | Built | A drawn map, not a Google Maps screenshot |
| V4 | RGAA WordPress page with accessibility annotations (tab order, contrast) | Built | Shows the method, not the client |
| V5 | Simple screen outlines for the 3 short projects | Built | One annotated outline each |
| V6 | Hand-drawn style lines and annotations | Built (the owner no longer draws, Q-08) | Light inline SVG |
| V7 | Open Graph images 1200 × 630, per page, FR and EN | Built | Static |
| V8 | Favicon and icon | Built in phase 2 | From the chosen art direction |
| V9 | CV as PDF, FR and EN, **without the phone number** | From the CV canvas | `R-SEC-04` |
