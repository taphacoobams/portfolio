'use client';

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useRef } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { cvSkills, profile, skillLabel } from '@/content/profile';
import { tr } from '@/lib/utils';

function Word({ word, progress, range, still }: { word: string; progress: MotionValue<number>; range: [number, number]; still: boolean }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity: still ? 1 : opacity }} className="inline">
      {word}{' '}
    </motion.span>
  );
}

export function About() {
  const t = useTranslations('about');
  const locale = useLocale();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = t('statement').split(' ');
  const pillars = t.raw('pillars') as { title: string; text: string }[];

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x">
        <h2 id="about-title" className="text-dim mb-10 text-[length:var(--step-1)] font-sans font-medium tracking-normal">
          {t('title')}
        </h2>
        <p ref={ref} className="display max-w-[22ch] text-[length:var(--step-3)] leading-[1.12] md:max-w-[28ch]">
          {words.map((w, i) => (
            <Word key={i} word={w} still={Boolean(reduce)} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]} />
          ))}
        </p>

        <div className="mt-20 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <p className="text-signal mb-3 text-[length:var(--step--1)]" aria-hidden>
                0{i + 1}
              </p>
              <h3 className="text-[length:var(--step-2)]">{p.title}</h3>
              <p className="text-dim mt-3">{p.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <h3 className="mb-8 text-[length:var(--step-2)]">{t('skills')}</h3>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {cvSkills.map((g) => (
              <div key={g.label.fr} className="border-t border-line pt-4">
                <dt className="mb-3 text-[0.95rem] font-medium">{tr(g.label, locale)}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {g.items.map((i) => (
                    <span key={i} className="tag">
                      {skillLabel(i, locale)}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <dl className="mt-16 grid gap-8 text-[0.95rem] sm:grid-cols-2 md:grid-cols-12">
          <div className="md:col-span-3">
            <dt className="text-dim mb-2">{t('languages')}</dt>
            {profile.languages.map((l) => (
              <dd key={l.level}>
                {tr(l.name, locale)} <span className="text-dim">{l.level}</span>
              </dd>
            ))}
          </div>
          <div className="md:col-span-3">
            <dt className="text-dim mb-2">{t('softSkills')}</dt>
            {profile.softSkills.map((s) => (
              <dd key={s.fr}>{tr(s, locale)}</dd>
            ))}
          </div>
          <div className="sm:col-span-2 md:col-span-6">
            <dt className="text-dim mb-2">{t('interests')}</dt>
            {profile.interests.map((s) => (
              <dd key={s.fr}>{tr(s, locale)}</dd>
            ))}
          </div>
        </dl>
      </div>
    </section>
  );
}
