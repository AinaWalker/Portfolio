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
permanent full-remote position first, freelance missions second. Tone: open to conversations, no announcement of
an active job search.

---

## Site map

| Id | Page | FR route | EN route | Indexed |
|---|---|---|---|---|
| P-HOME | Home | `/` | `/en/` | yes |
| P-PROJECTS | Projects | `/projets/` | `/en/projects/` | yes |
| P-CASE | Case study ×6 | `/projets/<slug>/` | `/en/projects/<slug>/` | yes |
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

### R-PAGE-01 — Navigation

The header holds the name (link to home), four entries — Projets / Projects, À propos / About, Coulisses /
Colophon, Contact — and the language link (`R-I18N-03`). The current page's link has `aria-current="page"`.
Test: `browser`

### R-PAGE-02 — Footer

The footer holds the email link, LinkedIn, the CV link, the legal page and the line « Site sans traceur ni cookie »
/ "No trackers, no cookies".
Test: `build`

### R-PAGE-03 — Contact always reachable

On the home page at 390 × 844, the email link and the LinkedIn link are visible without scrolling.
Test: `browser`

- **EX-PAGE-03a** — Given the home page at 390 × 844, when it is loaded, then the email link and the LinkedIn link
  are inside the viewport.

### R-PAGE-04 — Case study structure

Every long case study has, in this order, the sections Contexte / Context, Problème / Problem, Mon rôle / My role,
Choix techniques / Technical choices, Résultat / Outcome, then a facts box (stack, team, year, employer), a
reconstructed visual, and links to the previous and next case studies. Short case studies have a summary, the
stack and the facts box.
Test: `build`

### R-PAGE-05 — Client confidentiality

Client projects show no client name, logo, screenshot or data unless the owner confirms it is allowed. Visuals are
reconstructions with a fictional brand, and their caption says so.
Test: `manual`

### R-PAGE-06 — Contact details

The only contact details on the site are the email `af.raharison@gmail.com` and the LinkedIn profile
`https://www.linkedin.com/in/aina-fanambinana-raharison-bb14b6313/`. See `R-SEC-04` for the phone number.
Test: `build`

---

## Texts — French

### Accueil (P-HOME)

- **Sur-titre** : Aina Raharison · Développeur Odoo full-stack
- **H1** : Des sites Odoo accessibles et rapides, de la maquette au module Python.
- **Chapô** : Depuis 7 ans, j'intègre des sites vitrines, des boutiques e-commerce et des portails clients sur Odoo
  (v12 à v20), WordPress et React. Je reproduis fidèlement les maquettes Figma, je rends les interfaces conformes
  aux WCAG et au RGAA, et je soigne le référencement.
- **Ligne pratique** : Basé à Antananarivo (heure de Madagascar, UTC+3), en remote avec des équipes européennes :
  1 à 2 h d'avance sur Paris.
  Ouvert aux échanges sur des postes en full remote et des missions.
- **Liens de contact** (des liens texte, pas des boutons) : af.raharison@gmail.com · LinkedIn · CV (PDF)

**Preuve**
- Ce site est ma première démonstration : Lighthouse mobile {scores} sur chaque page, {violations} violation axe,
  navigable au clavier, {poids} par page. Voir comment il est construit →
- `{…}` = valeurs lues dans le dernier rapport de CI (`R-CONTENT-03`).

**Ce que je fais**
1. **Odoo de bout en bout.** Site web, e-commerce, portail client, rapports QWeb, modules Python sur mesure,
   back-office, Odoo.sh. Versions 12 à 20.
2. **Une intégration fidèle à la maquette.** Maquettes Figma, Zeplin ou Adobe XD transformées en HTML, CSS,
   JavaScript et React responsive, compatibles avec tous les navigateurs, en lien avec les designers et l'équipe
   backend.
3. **Une qualité qui se vérifie.** Accessibilité WCAG et RGAA, SEO travaillé avec les équipes référencement,
   respect des standards du W3C.

**Projets choisis** : les 3 études de cas longues, chacune avec sa phrase de résultat et son visuel. Lien :
« Les 6 projets → »

**Parcours**
- 2026 → aujourd'hui · Développeur Odoo full-stack · Captivea
- 2025 – 2026 · Développeur front-end et intégrateur · Freelance
- 2019 – 2025 · Intégrateur web · Etech Consulting

**Contact** : Un projet Odoo, un poste en remote, une question sur l'accessibilité ? Écrivez-moi.
af.raharison@gmail.com · LinkedIn · Formulaire de contact →

### Projets (P-PROJECTS)

- **H1** : Projets
- **Chapô** : Six projets, de l'e-commerce Odoo à l'application mobile. Les projets clients sont anonymisés : les
  visuels sont des reconstitutions.
- Liste : les 3 projets longs en premier, plus développés ; les 3 courts ensuite.

### Études de cas (P-CASE)

**1. E-commerce Odoo couvrant tout le processus de vente** — `odoo-ecommerce`
- **Contexte** : [SECTEUR ET TAILLE DU CLIENT À CONFIRMER] voulait un site vitrine et une boutique en ligne sur
  Odoo, du catalogue jusqu'au suivi de commande dans le portail client.
- **Problème** : relier les maquettes du designer au fonctionnement natif d'Odoo (produits, panier, paiement,
  portail) sans perdre la fidélité visuelle. [À CONFIRMER]
- **Mon rôle** : intégration des maquettes, configuration du back-office et du portail client.
- **Choix techniques** : [À CONFIRMER : héritage de templates QWeb, assets SCSS, version d'Odoo]
- **Résultat** : [CHIFFRE À CONFIRMER : mise en ligne, délai, conversion, nombre de produits]
- **Fiche** : Odoo, Figma, JIRA, Jenkins, SVN · Employeur : [Etech Consulting ? À CONFIRMER] · Année :
  [À CONFIRMER] · Équipe : [À CONFIRMER]

**2. Gestion de points de vente vétérinaires** — `odoo-points-de-vente-veterinaires`
- **Contexte** : un réseau de points de vente de produits animaliers et vétérinaires [TAILLE DU RÉSEAU À CONFIRMER].
- **Problème** : permettre aux clients de trouver un point de vente sur une carte et de gérer leurs commandes dans
  le portail. [À CONFIRMER]
- **Mon rôle** : intégration des maquettes, back-office et portail client, avec les designers et l'équipe backend.
- **Choix techniques** : intégration de l'API Google Maps dans Odoo, déploiement sur Odoo.sh. [DÉTAILS À CONFIRMER :
  chargement de la carte, géolocalisation, accessibilité de la carte]
- **Résultat** : [CHIFFRE À CONFIRMER : nombre de points de vente, usage]
- **Fiche** : Odoo, Odoo.sh, API Google Maps, Git, GitHub, SVN, Figma, JIRA · Employeur, année, équipe :
  [À CONFIRMER]

**3. Site WordPress conforme au RGAA** — `wordpress-rgaa`
- **Contexte** : un site vitrine soumis à une obligation d'accessibilité [TYPE D'ORGANISME À CONFIRMER].
- **Problème** : intégrer les maquettes tout en respectant le RGAA et les WCAG : contrastes, navigation au clavier,
  structure, formulaires.
- **Mon rôle** : intégration accessible des maquettes et configuration du back-office.
- **Choix techniques** : [À CONFIRMER : outils d'audit, critères les plus difficiles, tests avec lecteur d'écran]
- **Résultat** : [TAUX DE CONFORMITÉ RGAA À CONFIRMER]
- **Fiche** : WordPress, Figma, JIRA, Jenkins, SVN · Employeur, année, équipe : [À CONFIRMER]

**4. Application immobilière web et mobile** (court) — `immobilier-web-mobile`
- Une application de vente et de location immobilière, sur le web et sur mobile. J'ai intégré les maquettes sur les
  deux plateformes et configuré le back-office Strapi.
- **Fiche** : React, React Native, Strapi, Git, GitLab, Figma, JIRA · Résultat : [À CONFIRMER]

**5. Application de membres avec gamification** (court) — `membres-gamification`
- Une application de gestion de membres, avec des mécaniques de jeu [LESQUELLES ? À CONFIRMER]. J'ai intégré les
  maquettes web et mobile et configuré le back-office.
- **Fiche** : React, React Native, Git, GitLab, Figma, JIRA

**6. Plateforme BIM** (court) — `plateforme-bim`
- Une plateforme de modélisation des données du bâtiment. J'ai intégré les maquettes et participé à la conception
  graphique avec le designer.
- **Fiche** : React, Java, Zeplin, JIRA, Jenkins, SVN

### À propos (P-ABOUT)

- **H1** : Intégrateur dans l'âme, développeur Odoo de métier.
- J'ai commencé par l'intégration web chez Etech Consulting en 2019 : six ans à transformer des maquettes Figma et
  Zeplin en interfaces responsive, au sein d'équipes de design, de backend et de SEO. J'y ai découvert Odoo, que je
  n'ai plus quitté : site web, e-commerce, portail client, puis modules Python.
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
- **En dehors du code** : Je dessine, je fais de la musique, je joue aux jeux vidéo et au basket, et je cuisine.
  [UNE PHRASE PERSONNELLE À CONFIRMER]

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
- Un poste en remote, une mission Odoo ou une question sur l'accessibilité : je réponds sous [DÉLAI À CONFIRMER].
- af.raharison@gmail.com · LinkedIn
- Formulaire : voir [contact.md](contact.md).
- Votre message m'est transmis par email et n'est stocké nulle part ailleurs. Détails dans les mentions légales.

### Message envoyé (P-THANKS)

- **H1** : Merci, votre message est parti.
- Je vous réponds sous [DÉLAI À CONFIRMER]. Retour à l'accueil · Voir les projets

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
- **H1**: Accessible, fast Odoo websites, from the mock-up to the Python module.
- **Lead**: For 7 years I have built showcase websites, online shops and customer portals on Odoo (v12 to v20),
  WordPress and React. I turn Figma mock-ups into faithful interfaces, make them WCAG and RGAA compliant, and take
  care of search engine optimisation.
- **Practical line**: Based in Antananarivo (Madagascar time, UTC+3), working remotely with European teams: 1 to 2
  hours ahead of Paris.
  Open to conversations about full-remote roles and freelance missions.
- **Contact links**: af.raharison@gmail.com · LinkedIn · CV (PDF)

**Proof**
- This site is my first demonstration: mobile Lighthouse {scores} on every page, {violations} axe violations, fully
  keyboard-usable, {weight} per page. See how it is built →

**What I do**
1. **Odoo end to end.** Website, e-commerce, customer portal, QWeb reports, custom Python modules, back office,
   Odoo.sh. Versions 12 to 20.
2. **Integration true to the mock-up.** Figma, Zeplin or Adobe XD mock-ups turned into responsive HTML, CSS,
   JavaScript and React that works in every browser, alongside designers and back-end teams.
3. **Quality you can check.** WCAG and RGAA accessibility, SEO worked out with SEO teams, W3C standards.

**Selected projects**: the 3 long case studies. Link: "All 6 projects →"

**Career**
- 2026 → today · Full-stack Odoo developer · Captivea
- 2025 – 2026 · Front-end developer and web integrator · Freelance
- 2019 – 2025 · Web integrator · Etech Consulting

**Contact**: An Odoo project, a remote role, a question about accessibility? Write to me.
af.raharison@gmail.com · LinkedIn · Contact form →

### Projects (P-PROJECTS)

- **H1**: Projects
- **Lead**: Six projects, from Odoo e-commerce to mobile apps. Client projects are anonymised: the visuals are
  reconstructions.

### Case studies (P-CASE)

**1. Odoo e-commerce covering the whole sales process** — `odoo-ecommerce`
- **Context**: [CLIENT SECTOR AND SIZE TO CONFIRM] wanted a showcase website and an online shop on Odoo, from the
  catalogue to order tracking in the customer portal.
- **Problem**: connect the designer's mock-ups to Odoo's native behaviour (products, cart, payment, portal) without
  losing visual fidelity. [TO CONFIRM]
- **My role**: mock-up integration, back-office and customer portal configuration.
- **Technical choices**: [TO CONFIRM]
- **Outcome**: [FIGURE TO CONFIRM]
- **Facts**: Odoo, Figma, JIRA, Jenkins, SVN · Employer, year, team: [TO CONFIRM]

**2. Veterinary points of sale** — `odoo-points-de-vente-veterinaires`
- **Context**: a network of pet and veterinary product stores [NETWORK SIZE TO CONFIRM].
- **Problem**: let customers find a store on a map and manage their orders in the portal. [TO CONFIRM]
- **My role**: mock-up integration, back office and customer portal, with the designers and the back-end team.
- **Technical choices**: Google Maps API integrated in Odoo, deployed on Odoo.sh. [DETAILS TO CONFIRM]
- **Outcome**: [FIGURE TO CONFIRM]
- **Facts**: Odoo, Odoo.sh, Google Maps API, Git, GitHub, SVN, Figma, JIRA

**3. RGAA-compliant WordPress site** — `wordpress-rgaa`
- **Context**: a showcase website with a legal accessibility obligation [TYPE OF ORGANISATION TO CONFIRM].
- **Problem**: integrate the mock-ups while meeting RGAA and WCAG: contrast, keyboard navigation, structure, forms.
- **My role**: accessible mock-up integration and back-office configuration.
- **Technical choices**: [TO CONFIRM]
- **Outcome**: [RGAA COMPLIANCE RATE TO CONFIRM]
- **Facts**: WordPress, Figma, JIRA, Jenkins, SVN

**4. Real-estate app, web and mobile** (short) — `immobilier-web-mobile`
- An app to buy, sell and rent property, on the web and on mobile. I integrated the mock-ups on both platforms and
  configured the Strapi back office.
- **Facts**: React, React Native, Strapi, Git, GitLab, Figma, JIRA

**5. Members app with gamification** (short) — `membres-gamification`
- A members management app with game mechanics [WHICH ONES? TO CONFIRM]. I integrated the web and mobile mock-ups
  and configured the back office.
- **Facts**: React, React Native, Git, GitLab, Figma, JIRA

**6. BIM platform** (short) — `plateforme-bim`
- A building information modelling platform. I integrated the mock-ups and worked on the visual design with the
  designer.
- **Facts**: React, Java, Zeplin, JIRA, Jenkins, SVN

### About (P-ABOUT)

- **H1**: An integrator at heart, an Odoo developer by trade.
- I started as a web integrator at Etech Consulting in 2019: six years turning Figma and Zeplin mock-ups into
  responsive interfaces, in teams of designers, back-end developers and SEO specialists. That is where I met Odoo,
  and I never left it: website, e-commerce, customer portal, then Python modules.
- After a year as a freelancer (Odoo integration, a WordPress site for a hospitality consultant), I joined Captivea
  in February 2026 as a full-stack Odoo developer.
- I am autonomous, curious and adaptable, at ease with clients and in a team, and reliable on tight deadlines.
- **Skills**: same table as in French.
- **Other projects**: a WordPress showcase site with a custom theme, whose mock-ups I also designed.
- **Education**: Master's degree in computer science, Institut Supérieur Polytechnique de Madagascar (2019) ·
  Bachelor's degree in computer science, ISPM (2016).
- **Languages**: Malagasy (native), French (fluent), English (intermediate).
- **Away from the keyboard**: I draw, play music, play video games and basketball, and cook. [PERSONAL SENTENCE TO
  CONFIRM]

### Colophon (P-COLOPHON)

- **H1**: How this site is built.
- **Lead**: An integrator's portfolio should be checkable. Here are the scores, the choices and the code.
- Same sections as in French: scores, technical choices, accessibility, method, security, source code.

### Contact (P-CONTACT)

- **H1**: Write to me.
- A remote role, an Odoo mission or a question about accessibility: I reply within [DELAY TO CONFIRM].
- Your message is sent to me by email and stored nowhere else. Details in the legal notice.

### Message sent (P-THANKS)

- **H1**: Thank you, your message is on its way.
- I will reply within [DELAY TO CONFIRM]. Back to home · See the projects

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
| V6 | Hand-drawn sketches and annotations | Owner (scans) | Vectorised to light SVG (Q-08) |
| V7 | Open Graph images 1200 × 630, per page, FR and EN | Built | Static |
| V8 | Favicon and icon | Built in phase 2 | From the chosen art direction |
| V9 | CV as PDF, FR and EN, **without the phone number** | From the CV canvas | `R-SEC-04` |
