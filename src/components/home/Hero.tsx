'use client';

import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useCallback, useRef, useState } from 'react';
import { profile } from '@/content/profile';
import { cx } from '@/lib/utils';
import { NeuralField } from './NeuralField';
import { Typewriter } from './Typewriter';

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function Hero() {
  const t = useTranslations('hero');
  const layers = t.raw('layers') as string[];
  const roles = t.raw('roles') as string[];
  const [active, setActive] = useState<number[]>([]);
  const timers = useRef<Record<number, number>>({});

  const onPulse = useCallback((layer: number) => {
    setActive((prev) => (prev.includes(layer) ? prev : [...prev, layer]));
    window.clearTimeout(timers.current[layer]);
    timers.current[layer] = window.setTimeout(() => setActive((prev) => prev.filter((l) => l !== layer)), 380);
  }, []);

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pt-24 pb-12 md:pb-16">
      <div className="pointer-events-none absolute inset-0 -z-10 md:left-[38%]">
        <ol className="absolute inset-x-0 top-20 hidden grid-cols-5 text-center text-[length:var(--step--1)] md:grid" aria-hidden>
          {layers.map((l, i) => (
            <li key={l} className={cx('transition-colors duration-300', active.includes(i) ? 'text-paper' : 'text-dim')}>
              {l}
            </li>
          ))}
        </ol>
        <div className="absolute inset-x-0 top-28 bottom-[42%] opacity-45 md:bottom-[36%] md:opacity-100">
          <NeuralField label={t('fieldLabel')} onLayerPulse={onPulse} />
        </div>
      </div>

      <div className="container-x">
        <h1 id="hero-title" className="text-[length:var(--step-5)] leading-[0.86] tracking-[-0.035em]">
          <span className="block">Moustapha</span>
          <span className="block">Sambe</span>
        </h1>
        <p className="display mt-6 min-h-[2.3em] text-[length:var(--step-3)] leading-tight md:min-h-[1.2em]">
          <span className="text-dim">{t('iam')} </span>
          <Typewriter words={roles} className="text-signal" />
        </p>
        <div className="mt-6 max-w-3xl">
          <p className="text-paper text-[length:var(--step-1)] font-medium">Data Engineering · Artificial Intelligence · Software Engineering</p>
          <p className="text-dim mt-2 max-w-xl text-[length:var(--step-1)] leading-snug">{t('lead')}</p>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn btn-primary">
            {t('ctaProjects')}
            <ArrowDownRight size={18} aria-hidden />
          </a>
          <a href={profile.cv} download className="btn btn-ghost">
            <Download size={16} aria-hidden />
            {t('ctaCv')}
          </a>
          <a href="#contact" className="btn btn-ghost">
            <Mail size={16} aria-hidden />
            {t('ctaContact')}
          </a>
          <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden />
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm w-11 px-0" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm w-11 px-0" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
