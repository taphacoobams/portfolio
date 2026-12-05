import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://taphacoobams.vercel.app').replace(/\/$/, '');

/** Canonical + hreflang pour un chemin sans préfixe de langue (ex. "/projects"). */
export function alternates(locale: string, path = ''): Metadata['alternates'] {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = `${SITE_URL}/${l}${path}`;
  languages['x-default'] = `${SITE_URL}/${routing.defaultLocale}${path}`;
  return { canonical: `${SITE_URL}/${locale}${path}`, languages };
}
