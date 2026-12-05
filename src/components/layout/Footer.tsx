import { LogoMark } from '@/components/brand/Logo';
import { ArrowUp } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { profile } from '@/content/profile';

export async function Footer() {
  const t = await getTranslations('footer');
  const nav = await getTranslations('nav');
  return (
    <footer className="border-t border-line">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <LogoMark className="mb-6 w-16" />
          <p className="display text-[length:var(--step-3)]">{profile.name}</p>
          <p className="text-dim mt-3 max-w-md text-[length:var(--step--1)]">{t('built')}</p>
        </div>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.95rem]">
          <li>
            <a className="link-underline" href={`mailto:${profile.email}`}>
              Email
            </a>
          </li>
          <li>
            <a className="link-underline" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link-underline" href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a className="link-underline" href={`${profile.github}/portfolio`} target="_blank" rel="noopener noreferrer">
              {t('source')}
            </a>
          </li>
          <li>
            <a className="link-underline" href={profile.cv} download>
              {nav('cv')}
            </a>
          </li>
          <li>
            <a className="btn btn-ghost btn-sm" href="#main" aria-label={t('top')}>
              <ArrowUp size={16} aria-hidden />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
