'use client';

import { motion, useReducedMotion, useScroll } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useRef } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { experiences } from '@/content/profile';
import { tr } from '@/lib/utils';

export function Timeline() {
  const t = useTranslations('experience');
  const locale = useLocale();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });

  return (
    <div>
      <div className="mb-14 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 id="journey-title" className="text-[length:var(--step-4)]">
          {t('title')}
        </h2>
        <p className="text-dim max-w-sm">{t('intro')}</p>
      </div>
      <ol ref={ref} className="relative grid gap-20 pl-8 md:pl-0">
        <div aria-hidden className="absolute top-0 bottom-0 left-[3px] w-px bg-line md:left-[calc(33.333%-1px)]">
          <motion.div className="h-full w-full origin-top bg-signal" style={{ scaleY: reduce ? 1 : scrollYProgress }} />
        </div>
        {experiences.map((e) => (
          <li key={e.id} className="relative grid gap-6 md:grid-cols-3 md:gap-12">
            <span aria-hidden className="absolute top-2 -left-8 size-[7px] rounded-full bg-signal md:left-[calc(33.333%-4px)]" />
            <div className="md:pr-12 md:text-right">
              <p className="text-dim text-[length:var(--step--1)]">
                <time dateTime={e.start}>{tr(e.period, locale)}</time>
              </p>
              <h3 className="mt-2 text-[length:var(--step-3)]">{e.company}</h3>
              <p className="mt-1">{e.role}</p>
              <p className="text-dim text-[length:var(--step--1)]">{e.location}</p>
            </div>
            <Reveal className="md:col-span-2 md:pl-12">
              <p className="display text-[length:var(--step-2)] leading-tight">{tr(e.highlight, locale)}</p>
              <ul className="mt-6 grid gap-3">
                {e.missions.map((m) => (
                  <li key={m.fr} className="text-dim">
                    {tr(m, locale)}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {e.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
