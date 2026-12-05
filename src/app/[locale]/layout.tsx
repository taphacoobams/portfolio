import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Bricolage_Grotesque, Geist } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Footer } from '@/components/layout/Footer';
import { Nav } from '@/components/layout/Nav';
import { profile } from '@/content/profile';
import { routing } from '@/i18n/routing';
import { alternates, SITE_URL } from '@/lib/seo';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap', weight: ['500', '600'] });
const sans = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#0d0e10',
  colorScheme: 'dark',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t('title'), template: `%s — ${profile.name}` },
    description: t('description'),
    alternates: alternates(locale),
    authors: [{ name: profile.name, url: profile.linkedin }],
    creator: profile.name,
    openGraph: {
      type: 'website',
      siteName: profile.name,
      locale: locale === 'en' ? 'en_GB' : 'fr_FR',
      title: t('title'),
      description: t('description'),
      url: `${SITE_URL}/${locale}`,
    },
    twitter: { card: 'summary_large_image', title: t('title'), description: t('description') },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'nav' });
  const meta = await getTranslations({ locale, namespace: 'meta' });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: profile.name,
        jobTitle: profile.cvTitle,
        email: `mailto:${profile.email}`,
        url: SITE_URL,
        address: { '@type': 'PostalAddress', addressLocality: 'Paris', addressCountry: 'FR' },
        sameAs: [profile.linkedin, profile.github],
        alumniOf: [
          { '@type': 'CollegeOrUniversity', name: 'ESTIAM' },
          { '@type': 'CollegeOrUniversity', name: 'EPSI' },
        ],
        knowsAbout: ['Data Engineering', 'Machine Learning', 'Artificial Intelligence', 'Data Integration', 'MuleSoft', 'Python', 'SQL'],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: profile.name,
        description: meta('description'),
        inLanguage: ['fr', 'en'],
        author: { '@id': `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <html lang={locale} className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh bg-ink text-paper">
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a
          href="#main"
          className="btn btn-primary fixed left-4 top-4 z-[100] -translate-y-24 focus-visible:translate-y-0"
        >
          {t('skip')}
        </a>
        <NextIntlClientProvider>
          <Nav />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
