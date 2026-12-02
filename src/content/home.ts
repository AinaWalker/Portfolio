// Home page texts — source: specs/content.md (P-HOME). FR and EN are edited together.
import type { Lang } from '../i18n/ui';

export const home = {
  fr: {
    title: 'Aina Raharison — Développeur Odoo full-stack',
    description:
      'Développeur Odoo full-stack depuis 7 ans : sites, boutiques et portails clients Odoo accessibles et rapides, de la maquette Figma au module Python.',
    eyebrow: 'Aina Raharison · Développeur Odoo full-stack',
    h1: 'Des sites Odoo accessibles et rapides, de la maquette au module Python.',
    lead: "Depuis 7 ans, j'intègre des sites vitrines, des boutiques e-commerce et des portails clients sur Odoo (v12 à v20), WordPress et React. Je reproduis fidèlement les maquettes Figma, je rends les interfaces conformes aux WCAG et au RGAA, et je soigne le référencement.",
    practical: "Remote depuis Antananarivo (UTC+3), 1 à 2 h d'avance sur Paris. Ouvert aux postes et aux missions.",
    proof: {
      label: 'Preuve',
      text: 'Ce site est ma première démonstration :',
      checks: 'Lighthouse, axe et navigation au clavier vérifiés à chaque modification.',
      link: 'Voir comment il est construit →',
      href: '/coulisses/',
    },
    whatTitle: 'Ce que je fais',
    what: [
      {
        title: 'Odoo de bout en bout',
        text: 'Site web, e-commerce, portail client, rapports QWeb, modules Python sur mesure, back-office, Odoo.sh. Versions 12 à 20.',
      },
      {
        title: 'Une intégration fidèle à la maquette',
        text: "Maquettes Figma, Zeplin ou Adobe XD transformées en HTML, CSS, JavaScript et React responsive, compatibles avec tous les navigateurs, en lien avec les designers et l'équipe backend.",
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
    allProjects: { label: 'Les 6 projets →', href: '/projets/' },
    careerTitle: 'Parcours',
    career: [
      { when: "2026 → aujourd'hui", what: 'Développeur Odoo full-stack · Captivea' },
      { when: '2025 – 2026', what: 'Développeur front-end et intégrateur · Freelance' },
      { when: '2019 – 2025', what: 'Intégrateur web · Etech Consulting' },
    ],
    contactTitle: 'Contact',
    contactText: "Un projet Odoo, un poste en remote, une question sur l'accessibilité ? Écrivez-moi.",
    contactForm: { label: 'Formulaire de contact →', href: '/contact/' },
  },
  en: {
    title: 'Aina Raharison — Full-stack Odoo developer',
    description:
      'Full-stack Odoo developer with 7 years of experience: accessible, fast Odoo websites, shops and customer portals, from the Figma mock-up to the Python module.',
    eyebrow: 'Aina Raharison · Full-stack Odoo developer',
    h1: 'Accessible, fast Odoo websites, from the mock-up to the Python module.',
    lead: 'For 7 years I have built showcase websites, online shops and customer portals on Odoo (v12 to v20), WordPress and React. I turn Figma mock-ups into faithful interfaces, make them WCAG and RGAA compliant, and take care of search engine optimisation.',
    practical: 'Remote from Antananarivo (UTC+3), 1 to 2 hours ahead of Paris. Open to roles and missions.',
    proof: {
      label: 'Proof',
      text: 'This site is my first demonstration:',
      checks: 'Lighthouse, axe and keyboard navigation checked on every change.',
      link: 'See how it is built →',
      href: '/en/colophon/',
    },
    whatTitle: 'What I do',
    what: [
      {
        title: 'Odoo end to end',
        text: 'Website, e-commerce, customer portal, QWeb reports, custom Python modules, back office, Odoo.sh. Versions 12 to 20.',
      },
      {
        title: 'Integration true to the mock-up',
        text: 'Figma, Zeplin or Adobe XD mock-ups turned into responsive HTML, CSS, JavaScript and React that works in every browser, alongside designers and back-end teams.',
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
    allProjects: { label: 'All 6 projects →', href: '/en/projects/' },
    careerTitle: 'Career',
    career: [
      { when: '2026 → today', what: 'Full-stack Odoo developer · Captivea' },
      { when: '2025 – 2026', what: 'Front-end developer and web integrator · Freelance' },
      { when: '2019 – 2025', what: 'Web integrator · Etech Consulting' },
    ],
    contactTitle: 'Contact',
    contactText: 'An Odoo project, a remote role, a question about accessibility? Write to me.',
    contactForm: { label: 'Contact form →', href: '/en/contact/' },
  },
} satisfies Record<Lang, unknown>;
