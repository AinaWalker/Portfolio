// 404 texts — source: specs/content.md (P-404).
import type { Lang } from '../i18n/ui';

export const notFound = {
  fr: {
    title: 'Page introuvable — Aina Raharison',
    description: "Cette page n'existe pas, ou plus.",
    h1: "Cette page n'existe pas, ou plus.",
    links: [
      { href: '/', label: 'Accueil' },
      { href: '/projets/', label: 'Projets' },
      { href: '/contact/', label: 'Contact' },
    ],
  },
  en: {
    title: 'Page not found — Aina Raharison',
    description: 'This page does not exist, or no longer does.',
    h1: 'This page does not exist, or no longer does.',
    links: [
      { href: '/en/', label: 'Home' },
      { href: '/en/projects/', label: 'Projects' },
      { href: '/en/contact/', label: 'Contact' },
    ],
  },
} satisfies Record<Lang, unknown>;
