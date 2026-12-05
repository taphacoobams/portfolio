'use client';

import { LogoMark } from '@/components/brand/Logo';
import { Download, Menu, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { profile } from '@/content/profile';
import { Link } from '@/i18n/navigation';
import { cx } from '@/lib/utils';
import { LocaleSwitcher } from './LocaleSwitcher';

const links = [
  { href: '/#about', key: 'about' },
  { href: '/#projects', key: 'projects' },
  { href: '/#journey', key: 'journey' },
  { href: '/#passions', key: 'passions' },
  { href: '/#games', key: 'games' },
  { href: '/#contact', key: 'contact' },
] as const;

export function Nav() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>('a, button') ?? []);
    focusables()[0]?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === 'Tab') {
        const items = focusables();
        const first = items[0];
        const last = items[items.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300',
        scrolled || open ? 'border-line bg-ink/90 backdrop-blur-md' : 'border-transparent bg-transparent',
      )}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-6" aria-label={t('home')}>
        <Link href="/" className="display flex items-center gap-3 text-lg" aria-label={`${profile.name} — ${t('home')}`}>
          <LogoMark className="w-9" />
          <span className="whitespace-nowrap sm:hidden">M. Sambe</span>
          <span className="hidden whitespace-nowrap sm:inline">Moustapha Sambe</span>
        </Link>

        <ul className="hidden items-center gap-7 text-[0.95rem] md:flex">
          {links.map((l) => (
            <li key={l.key}>
              <Link href={l.href} className="link-underline text-dim transition-colors hover:text-paper">
                {t(l.key)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LocaleSwitcher className="hidden sm:inline-flex" />
          <a href={profile.cv} download className="btn btn-ghost btn-sm hidden sm:inline-flex" hrefLang={locale}>
            <Download size={16} aria-hidden />
            {t('cv')}
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="btn btn-ghost btn-sm md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            <span>{open ? t('close') : t('menu')}</span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-ink md:hidden"
      >
        <ul className="container-x flex flex-col py-6">
          {links.map((l) => (
            <li key={l.key} className="border-b border-line">
              <Link href={l.href} onClick={() => setOpen(false)} className="display block py-4 text-3xl">
                {t(l.key)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="container-x flex flex-wrap gap-3 pb-10">
          <a href={profile.cv} download className="btn btn-primary">
            <Download size={16} aria-hidden />
            {t('cv')}
          </a>
          <LocaleSwitcher />
        </div>
      </div>
    </header>
  );
}
