'use client';

import { useTranslations } from 'next-intl';
import { useEffect } from 'react';

const NAME = 'MOUSTAPHA SAMBE';
const KEY = 'ms-intro-seen';

/** Script inline : affiche l'intro seulement au premier passage de la session et sans mouvement réduit. */
export const introBootScript = `try{if(!sessionStorage.getItem('${KEY}')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro')}}catch(e){}`;

export function Intro() {
  const t = useTranslations('intro');

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains('intro')) return;
    const done = () => {
      root.classList.add('intro-out');
      window.setTimeout(() => root.classList.remove('intro', 'intro-out'), 500);
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {
        /* ignore */
      }
    };
    const timer = window.setTimeout(done, 1500);
    const skip = (e: KeyboardEvent) => e.key === 'Escape' && done();
    window.addEventListener('keydown', skip);
    (window as unknown as { __skipIntro?: () => void }).__skipIntro = done;
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', skip);
    };
  }, []);

  return (
    <div className="intro-overlay" aria-hidden>
      <div className="container-x">
        <p className="display intro-name text-[length:var(--step-4)]">
          {NAME.split('').map((c, i) => (
            <span key={i} style={{ animationDelay: `${i * 38}ms` }}>
              {c === ' ' ? ' ' : c}
            </span>
          ))}
        </p>
        <div className="intro-bar mt-6" />
        <button
          type="button"
          tabIndex={-1}
          className="btn btn-ghost btn-sm mt-8"
          onClick={() => (window as unknown as { __skipIntro?: () => void }).__skipIntro?.()}
        >
          {t('skip')}
        </button>
      </div>
    </div>
  );
}
