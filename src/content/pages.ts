// About, colophon, contact, thanks and legal texts — source: specs/content.md. FR and EN are edited together.
import type { Lang } from '../i18n/ui';

export const about = {
  fr: {
    title: 'À propos — Aina Raharison',
    description: "Parcours d'Aina Raharison, développeur Odoo full-stack : intégration web chez Etech Consulting, freelance, puis Captivea. Compétences, formation, langues.",
    h1: "Intégrateur dans l'âme, développeur Odoo de métier.",
    paragraphs: [
      "J'ai commencé par l'intégration web chez Etech Consulting en 2019 : six ans à transformer des maquettes Figma et Zeplin en interfaces responsive, au sein d'équipes de design, de backend et de SEO. J'y ai aussi intégré des sites WordPress et Odoo : site vitrine, e-commerce, portail client et back-office.",
      "Après une année en freelance (intégration Odoo, un site WordPress pour un consultant en hôtellerie et restauration), j'ai rejoint Captivea en février 2026 comme développeur Odoo full-stack.",
      "Je suis autonome, curieux et adaptable, à l'aise avec les clients comme en équipe, et fiable sur les délais serrés.",
    ],
    skillsTitle: 'Compétences',
    skillsHead: ['Domaine', 'Détail'],
    skills: [
      ['Odoo (v12 à v20)', 'Site web, e-commerce, portail client, rapports QWeb, back-office, Odoo.sh, XML, modules Python'],
      ['Front-end', 'HTML, CSS, JavaScript, React, React Native, Sass, PostCSS, Tailwind, Bootstrap, Material UI'],
      ['Back-end et CMS', 'Python, PHP, WordPress (thèmes sur mesure), Strapi'],
      ['Qualité web', 'Accessibilité WCAG et RGAA, responsive, SEO, compatibilité navigateurs, standards W3C'],
      ['Design', 'Figma, Adobe XD, Zeplin, Photoshop, Illustrator'],
      ['Outils', 'Git, GitHub, GitLab, SVN, Jenkins, JIRA, Linux, macOS, Windows'],
    ],
    otherTitle: 'Autres projets',
    other: 'Un site vitrine WordPress avec un thème sur mesure, dont j\'ai aussi conçu les maquettes.',
    educationTitle: 'Formation',
    education: [
      ['2019', 'Master II en informatique, Institut Supérieur Polytechnique de Madagascar'],
      ['2016', 'Licence en informatique, Institut Supérieur Polytechnique de Madagascar'],
    ],
    languagesTitle: 'Langues',
    languages: 'Malgache (langue maternelle), français (courant), anglais (intermédiaire).',
    offTitle: 'En dehors du code',
    off: "J'aime les endroits où l'art et la technique se croisent. Enfant, je dessinais sans arrêt ; aujourd'hui, j'aime toujours le dessin, et c'est un peu de ce regard que je mets dans chaque intégration. À côté : musique, jeux vidéo, basket et cuisine.",
  },
  en: {
    title: 'About — Aina Raharison',
    description: 'Career of Aina Raharison, full-stack Odoo developer: web integration at Etech Consulting, freelance, then Captivea. Skills, education, languages.',
    h1: 'An integrator at heart, an Odoo developer by trade.',
    paragraphs: [
      'I started as a web integrator at Etech Consulting in 2019: six years turning Figma and Zeplin mock-ups into responsive interfaces, in teams of designers, back-end developers and SEO specialists. I also built WordPress and Odoo sites there: showcase sites, e-commerce, customer portals and back offices.',
      'After a year as a freelancer (Odoo integration, a WordPress site for a hospitality consultant), I joined Captivea in February 2026 as a full-stack Odoo developer.',
      'I am autonomous, curious and adaptable, at ease with clients and in a team, and reliable on tight deadlines.',
    ],
    skillsTitle: 'Skills',
    skillsHead: ['Area', 'Detail'],
    skills: [
      ['Odoo (v12 to v20)', 'Website, e-commerce, customer portal, QWeb reports, back office, Odoo.sh, XML, Python modules'],
      ['Front-end', 'HTML, CSS, JavaScript, React, React Native, Sass, PostCSS, Tailwind, Bootstrap, Material UI'],
      ['Back-end and CMS', 'Python, PHP, WordPress (custom themes), Strapi'],
      ['Web quality', 'WCAG and RGAA accessibility, responsive design, SEO, cross-browser support, W3C standards'],
      ['Design', 'Figma, Adobe XD, Zeplin, Photoshop, Illustrator'],
      ['Tools', 'Git, GitHub, GitLab, SVN, Jenkins, JIRA, Linux, macOS, Windows'],
    ],
    otherTitle: 'Other projects',
    other: 'A WordPress showcase site with a custom theme, whose mock-ups I also designed.',
    educationTitle: 'Education',
    education: [
      ['2019', "Master's degree in computer science, Institut Supérieur Polytechnique de Madagascar"],
      ['2016', "Bachelor's degree in computer science, Institut Supérieur Polytechnique de Madagascar"],
    ],
    languagesTitle: 'Languages',
    languages: 'Malagasy (native), French (fluent), English (intermediate).',
    offTitle: 'Away from the keyboard',
    off: 'I like the places where art and technique meet. As a child I drew all the time; I still love drawing, and I bring a bit of that eye to every integration. Besides that: music, video games, basketball and cooking.',
  },
} satisfies Record<Lang, unknown>;

export const colophon = {
  fr: {
    title: 'Coulisses — comment ce site est construit',
    description: 'Comment ce portfolio est construit : choix techniques, accessibilité, sécurité et tests automatiques à chaque modification.',
    h1: 'Comment ce site est construit.',
    lead: "Un portfolio d'intégrateur doit se vérifier. Voici les choix, les règles et la façon dont elles sont testées.",
    scoresTitle: 'Les scores',
    scores: "À chaque modification, l'intégration continue construit le site et vérifie chaque page, en français et en anglais : Lighthouse en mobile (100 exigé dans les 4 catégories, sur la médiane de 5 passages), axe sans aucune violation en thème clair et sombre, navigation au clavier, mouvement réduit, affichage à 320 px.",
    choicesTitle: 'Les choix techniques',
    choices: [
      ['Astro', 'HTML statique ; un seul petit script (moins de 1 ko) retient le thème clair ou sombre choisi.'],
      ['CSS natif', 'Des variables de couleur et d\'espacement, sans framework, avec des contrastes testés automatiquement.'],
      ['Polices auto-hébergées', 'Cinq fichiers WOFF2 réduits aux caractères latins et français : 62 ko au total.'],
      ['Animations en CSS', 'Le trait se dessine une fois ; avec « réduire les animations », il est déjà posé.'],
      ['Formulaire sans JavaScript', 'Il fonctionne avec un simple envoi de formulaire, protégé par un champ piège et un délai signé.'],
    ],
    a11yTitle: "L'accessibilité",
    a11y: [
      'Lien d\'évitement vers le contenu, en premier élément de chaque page.',
      'Focus visible de 3 px sur tout élément cliquable.',
      'Contrastes conformes WCAG AA, calculés pour chaque couple de couleurs autorisé.',
      'Cibles d\'au moins 24 × 24 px, lecture possible sans JavaScript et sans débordement à 320 px.',
    ],
    methodTitle: 'La méthode',
    method: "Chaque règle est écrite avant le code, avec des exemples ; chaque exemple devient un test qui échoue d'abord, puis passe. Les règles sont dans le dossier specs/ du dépôt.",
    securityTitle: 'La sécurité',
    security: "Aucun traceur, aucun cookie, aucun script tiers. Les en-têtes de sécurité (CSP stricte, HSTS…) sont vérifiés après chaque déploiement.",
    sourceTitle: 'Le code source',
    source: { label: 'Le dépôt GitHub', href: 'https://github.com/AinaWalker/Portfolio' },
  },
  en: {
    title: 'Colophon — how this site is built',
    description: 'How this portfolio is built: technical choices, accessibility, security and automated tests on every change.',
    h1: 'How this site is built.',
    lead: "An integrator's portfolio should be checkable. Here are the choices, the rules and how they are tested.",
    scoresTitle: 'The scores',
    scores: 'On every change, continuous integration builds the site and checks every page, in French and in English: mobile Lighthouse (100 required in the 4 categories, on the median of 5 runs), axe with no violation in light and dark themes, keyboard navigation, reduced motion, layout at 320 px.',
    choicesTitle: 'Technical choices',
    choices: [
      ['Astro', 'Static HTML; one small script (under 1 kB) remembers the light or dark theme you chose.'],
      ['Native CSS', 'Colour and spacing variables, no framework, with contrast tested automatically.'],
      ['Self-hosted fonts', 'Five WOFF2 files reduced to Latin and French characters: 62 kB in total.'],
      ['CSS animations', 'The line draws once; with "reduce motion", it is already in place.'],
      ['A form without JavaScript', 'It works with a plain form submission, protected by a honeypot field and a signed delay.'],
    ],
    a11yTitle: 'Accessibility',
    a11y: [
      'A skip link to the content, the first element of every page.',
      'A visible 3 px focus on every interactive element.',
      'WCAG AA contrast, computed for every allowed colour pair.',
      'Targets of at least 24 × 24 px, readable without JavaScript and without overflow at 320 px.',
    ],
    methodTitle: 'Method',
    method: 'Every rule is written before the code, with examples; each example becomes a test that fails first, then passes. The rules are in the specs/ folder of the repository.',
    securityTitle: 'Security',
    security: 'No trackers, no cookies, no third-party script. Security headers (strict CSP, HSTS…) are checked after every deployment.',
    sourceTitle: 'Source code',
    source: { label: 'The GitHub repository', href: 'https://github.com/AinaWalker/Portfolio' },
  },
} satisfies Record<Lang, unknown>;

export const contact = {
  fr: {
    title: 'Contact — Aina Raharison, développeur Odoo',
    description: "Écrire à Aina Raharison, développeur Odoo full-stack : un poste en remote, une question sur Odoo ou sur l'accessibilité. Réponse sous 48 h.",
    h1: 'Écrivez-moi.',
    lead: "Un poste en remote, une question sur Odoo ou sur l'accessibilité : je réponds sous 48 h.",
    formTitle: 'Formulaire de contact',
    fields: { name: 'Nom', email: 'Email', message: 'Message', website: 'Ne remplissez pas ce champ' },
    hints: { email: 'Pour que je puisse vous répondre.', message: 'Au moins 10 caractères.' },
    send: 'Envoyer le message',
    privacy: "Votre message m'est transmis par email et n'est stocké nulle part ailleurs.",
    privacyLink: { label: 'Détails dans les mentions légales', href: '/mentions-legales/' },
  },
  en: {
    title: 'Contact — Aina Raharison, Odoo developer',
    description: 'Write to Aina Raharison, full-stack Odoo developer: a remote role, a question about Odoo or accessibility. Reply within 48 hours.',
    h1: 'Write to me.',
    lead: 'A remote role, a question about Odoo or accessibility: I reply within 48 hours.',
    formTitle: 'Contact form',
    fields: { name: 'Name', email: 'Email', message: 'Message', website: 'Leave this field empty' },
    hints: { email: 'So that I can reply.', message: 'At least 10 characters.' },
    send: 'Send the message',
    privacy: 'Your message is sent to me by email and stored nowhere else.',
    privacyLink: { label: 'Details in the legal notice', href: '/en/legal/' },
  },
} satisfies Record<Lang, unknown>;

export const thanks = {
  fr: {
    title: 'Message envoyé — Aina Raharison',
    description: 'Votre message est parti. Réponse sous 48 h.',
    h1: 'Merci, votre message est parti.',
    text: 'Je vous réponds sous 48 h.',
    links: [
      { href: '/', label: "Retour à l'accueil" },
      { href: '/projets/', label: 'Voir les projets' },
    ],
  },
  en: {
    title: 'Message sent — Aina Raharison',
    description: 'Your message is on its way. Reply within 48 hours.',
    h1: 'Thank you, your message is on its way.',
    text: 'I will reply within 48 hours.',
    links: [
      { href: '/en/', label: 'Back to home' },
      { href: '/en/projects/', label: 'See the projects' },
    ],
  },
} satisfies Record<Lang, unknown>;

export const legal = {
  fr: {
    title: 'Mentions légales et confidentialité — Aina Raharison',
    description: 'Éditeur, hébergeur, données personnelles et cookies du portfolio d\'Aina Raharison.',
    h1: 'Mentions légales et confidentialité',
    sections: [
      ['Éditeur', 'Aina Fanambinana Raharison, Antananarivo, Madagascar. Contact : af.raharison@gmail.com.'],
      ['Hébergeur', 'Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis.'],
      ['Données personnelles', "Seul le formulaire de contact en collecte (nom, email, message), pour répondre à votre demande. Le message est transmis par email via le service Resend et n'est pas stocké sur le site. Vous pouvez demander la suppression de nos échanges à la même adresse."],
      ['Cookies et statistiques', "Aucun cookie, aucun traceur, aucun script de mesure. Le nombre de visites est compté par l'hébergeur (Cloudflare), côté serveur, sans donnée personnelle conservée par l'éditeur."],
    ],
  },
  en: {
    title: 'Legal notice and privacy — Aina Raharison',
    description: "Publisher, host, personal data and cookies of Aina Raharison's portfolio.",
    h1: 'Legal notice and privacy',
    sections: [
      ['Publisher', 'Aina Fanambinana Raharison, Antananarivo, Madagascar. Contact: af.raharison@gmail.com.'],
      ['Host', 'Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, United States.'],
      ['Personal data', 'Only the contact form collects data (name, email, message), to answer your request. The message is sent by email through the Resend service and is not stored on the site. You can ask for our exchanges to be deleted at the same address.'],
      ['Cookies and analytics', 'No cookies, no trackers, no measurement script. Visits are counted by the host (Cloudflare), server-side, with no personal data kept by the publisher.'],
    ],
  },
} satisfies Record<Lang, unknown>;
