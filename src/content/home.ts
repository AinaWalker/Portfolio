// Home page texts — source: specs/content.md (P-HOME). FR and EN are edited together.
import type { Lang } from '../i18n/ui';

export const home = {
  fr: {
    title: 'Aina Raharison — Développeur Odoo full-stack',
    description:
      'Développeur Odoo full-stack depuis 7 ans : thèmes, boutiques e-commerce, portails clients, modules personnalisés et rapports Odoo, de la maquette Figma au code Python.',
    eyebrow: 'Aina Raharison · Développeur Odoo full-stack',
    h1: 'Des sites et des modules Odoo sur mesure, du thème au code Python.',
    lead: 'Depuis 7 ans, je développe sur Odoo (v12 à v20) : thèmes de site web, boutiques e-commerce, portails clients, modules personnalisés et rapports. Côté front, je reproduis fidèlement les maquettes Figma en interfaces accessibles (WCAG, RGAA) et rapides, avec Odoo, WordPress ou React.',
    practical: "Remote depuis Antananarivo (UTC+3), 1 à 2 h d'avance sur Paris. Ouvert aux échanges sur de futurs postes en full remote.",
    proof: {
      label: 'Preuve',
      text: 'Ce site est ma première démonstration :',
      checks: 'Lighthouse, axe et navigation au clavier vérifiés à chaque modification.',
      link: 'Voir comment il est construit →',
      href: '/coulisses/',
    },
    odooTitle: 'Sur Odoo, concrètement',
    odoo: [
      { title: 'Thèmes de site web', text: 'La mise en page, les styles et les blocs du site Odoo, fidèles à la maquette.' },
      { title: 'Templates QWeb', text: 'Héritage et personnalisation des vues du site, de la boutique et du portail.' },
      { title: 'E-commerce', text: 'Catalogue, fiche produit, panier et tunnel de commande.' },
      { title: 'Portail client', text: 'Les pages et les parcours que les clients utilisent après la vente.' },
      { title: 'Modules personnalisés', text: 'Des modules Odoo sur mesure en Python, pour les besoins propres à chaque client.' },
      { title: 'Rapports', text: 'Des rapports QWeb personnalisés.' },
    ],
    beyondTitle: "Au-delà d'Odoo",
    what: [
      {
        title: 'Une intégration fidèle à la maquette',
        text: "Maquettes Figma, Zeplin ou Adobe XD transformées en HTML, CSS, JavaScript, React et React Native, compatibles avec tous les navigateurs, en lien avec les designers et l'équipe backend.",
      },
      {
        title: 'Une qualité qui se vérifie',
        text: 'Accessibilité WCAG et RGAA, SEO travaillé avec les équipes référencement, respect des standards du W3C.',
      },
    ],
    projectsTitle: 'Projets choisis',
    projects: [
      { name: 'E-commerce Odoo', note: 'Odoo · site web · portail client', href: '/projets/odoo-ecommerce/' },
      { name: 'Points de vente vétérinaires', note: 'Odoo.sh · API Google Maps', href: '/projets/odoo-points-de-vente-veterinaires/' },
      { name: 'Site WordPress RGAA', note: 'WordPress · accessibilité', href: '/projets/wordpress-rgaa/' },
    ],
    allProjects: { label: 'Les 7 projets →', href: '/projets/' },
    careerTitle: 'Parcours',
    career: [
      { when: "2026 → aujourd'hui", what: 'Développeur Odoo full-stack · Captivea' },
      { when: '2025 – 2026', what: 'Développeur front-end et intégrateur · Freelance' },
      { when: '2019 – 2025', what: 'Intégrateur web · Etech Consulting' },
    ],
    contactTitle: 'Contact',
    contactText: "Un poste en remote, une question sur Odoo ou sur l'accessibilité ? Écrivez-moi.",
    contactForm: { label: 'Formulaire de contact →', href: '/contact/' },
  },
  en: {
    title: 'Aina Raharison — Full-stack Odoo developer',
    description:
      'Full-stack Odoo developer with 7 years of experience: Odoo themes, online shops, customer portals, custom modules and reports, from the Figma mock-up to the Python code.',
    eyebrow: 'Aina Raharison · Full-stack Odoo developer',
    h1: 'Custom Odoo websites and modules, from the theme to the Python code.',
    lead: 'For 7 years I have been developing on Odoo (v12 to v20): website themes, online shops, customer portals, custom modules and reports. On the front end, I turn Figma mock-ups into faithful, accessible (WCAG, RGAA) and fast interfaces, with Odoo, WordPress or React.',
    practical: 'Remote from Antananarivo (UTC+3), 1 to 2 hours ahead of Paris. Open to conversations about future full-remote roles.',
    proof: {
      label: 'Proof',
      text: 'This site is my first demonstration:',
      checks: 'Lighthouse, axe and keyboard navigation checked on every change.',
      link: 'See how it is built →',
      href: '/en/colophon/',
    },
    odooTitle: 'Odoo, in practice',
    odoo: [
      { title: 'Website themes', text: 'Layout, styles and building blocks of the Odoo website, true to the mock-up.' },
      { title: 'QWeb templates', text: 'Inheriting and customising the views of the website, the shop and the portal.' },
      { title: 'E-commerce', text: 'Catalogue, product page, cart and checkout.' },
      { title: 'Customer portal', text: 'The pages and journeys customers use after the sale.' },
      { title: 'Custom modules', text: "Tailor-made Odoo modules in Python, for each client's own needs." },
      { title: 'Reports', text: 'Customised QWeb reports.' },
    ],
    beyondTitle: 'Beyond Odoo',
    what: [
      {
        title: 'Integration true to the mock-up',
        text: 'Figma, Zeplin or Adobe XD mock-ups turned into HTML, CSS, JavaScript, React and React Native that works in every browser, alongside designers and back-end teams.',
      },
      {
        title: 'Quality you can check',
        text: 'WCAG and RGAA accessibility, SEO worked out with SEO teams, W3C standards.',
      },
    ],
    projectsTitle: 'Selected projects',
    projects: [
      { name: 'Odoo e-commerce', note: 'Odoo · website · customer portal', href: '/en/projects/odoo-ecommerce/' },
      { name: 'Veterinary points of sale', note: 'Odoo.sh · Google Maps API', href: '/en/projects/odoo-points-de-vente-veterinaires/' },
      { name: 'RGAA WordPress site', note: 'WordPress · accessibility', href: '/en/projects/wordpress-rgaa/' },
    ],
    allProjects: { label: 'All 7 projects →', href: '/en/projects/' },
    careerTitle: 'Career',
    career: [
      { when: '2026 → today', what: 'Full-stack Odoo developer · Captivea' },
      { when: '2025 – 2026', what: 'Front-end developer and web integrator · Freelance' },
      { when: '2019 – 2025', what: 'Web integrator · Etech Consulting' },
    ],
    contactTitle: 'Contact',
    contactText: 'A remote role, a question about Odoo or accessibility? Write to me.',
    contactForm: { label: 'Contact form →', href: '/en/contact/' },
  },
} satisfies Record<Lang, unknown>;
