import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['fr', 'en'],
  defaultLocale: 'fr',
  localePrefix: 'always',
  // Français par défaut : « / » mène toujours à /fr, quelle que soit la langue du navigateur.
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];
