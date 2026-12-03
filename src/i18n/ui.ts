import routes from './routes.json';

export type Lang = 'fr' | 'en';
export type RouteKey = keyof typeof routes;

export const EMAIL = 'af.raharison@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/aina-fanambinana-raharison-bb14b6313/';

/** URL of a route in a language (specs/content.md, site map). */
export function url(route: RouteKey, lang: Lang): string {
  return routes[route][lang];
}

/** Section links that have no page yet point to their future URL (phase 4). */
export const nav = {
  fr: [
    { href: '/projets/', label: 'Projets' },
    { href: '/a-propos/', label: 'À propos' },
    { href: '/coulisses/', label: 'Coulisses' },
    { href: '/contact/', label: 'Contact' },
  ],
  en: [
    { href: '/en/projects/', label: 'Projects' },
    { href: '/en/about/', label: 'About' },
    { href: '/en/colophon/', label: 'Colophon' },
    { href: '/en/contact/', label: 'Contact' },
  ],
} as const;

export const ui = {
  fr: {
    skip: 'Aller au contenu',
    navLabel: 'Principale',
    otherLang: { lang: 'en', label: 'English' },
    place: 'Antananarivo · UTC+3',
    theme: 'Thème sombre',
    cv: 'CV (PDF)',
    legal: { href: '/mentions-legales/', label: 'Mentions légales' },
    noTracker: 'Site sans traceur ni cookie',
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Main',
    otherLang: { lang: 'fr', label: 'Français' },
    place: 'Antananarivo · UTC+3',
    theme: 'Dark theme',
    cv: 'CV (PDF)',
    legal: { href: '/en/legal/', label: 'Legal notice' },
    noTracker: 'No trackers, no cookies',
  },
} as const;

export const cvHref = { fr: '/cv-aina-raharison.pdf', en: '/en/cv-aina-raharison.pdf' } as const;
