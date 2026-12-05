'use client';

import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import { categoryOrder, projects } from '@/content/projects';
import { cx } from '@/lib/utils';
import type { ProjectCategory } from '@/types/content';
import { ProjectCard } from './ProjectCard';

type Filter = 'all' | ProjectCategory;

/** Rythme éditorial : formats variés selon la position. */
const layout = [
  { span: 'md:col-span-7', size: 'lg' },
  { span: 'md:col-span-5', size: 'tall' },
  { span: 'md:col-span-5', size: 'tall' },
  { span: 'md:col-span-7', size: 'lg' },
  { span: 'md:col-span-4', size: 'md' },
  { span: 'md:col-span-4', size: 'md' },
  { span: 'md:col-span-4', size: 'md' },
] as const;

export function ProjectGallery({ limit }: { limit?: number }) {
  const t = useTranslations('projects');
  const [filter, setFilter] = useState<Filter>('all');
  const list = useMemo(() => projects.filter((p) => filter === 'all' || p.categories.includes(filter)), [filter]);
  const shown = limit ? list.slice(0, limit) : list;

  return (
    <div>
      <div role="group" aria-label={t('filterLabel')} className="scroll-x -mx-[var(--gutter)] flex gap-2 px-[var(--gutter)] pb-2 md:mx-0 md:flex-wrap md:px-0">
        {(['all', ...categoryOrder.filter((c) => projects.some((p) => p.categories.includes(c)))] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cx('btn btn-sm shrink-0', filter === f ? 'btn-primary' : 'btn-ghost')}
          >
            {t(`filters.${f}`)}
          </button>
        ))}
      </div>
      <p className="text-dim mt-4 text-[length:var(--step--1)]" aria-live="polite">
        {t('count', { count: list.length })}
      </p>

      {shown.length === 0 ? (
        <p className="text-dim mt-10">{t('empty')}</p>
      ) : (
        <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-12">
          {shown.map((p, i) => {
            const l = layout[i % layout.length]!;
            return (
              <li key={p.slug} className={cx('min-w-0', l.span)}>
                <ProjectCard project={p} size={l.size} priority={i < 2} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
