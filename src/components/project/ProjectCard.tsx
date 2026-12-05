import { ArrowUpRight, Lock } from 'lucide-react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { cx, tr } from '@/lib/utils';
import type { Project } from '@/types/content';
import { ProjectCover } from './ProjectCover';

export function ProjectCard({ project, size = 'md', priority = false }: { project: Project; size?: 'lg' | 'md' | 'tall'; priority?: boolean }) {
  const t = useTranslations('projects');
  const locale = useLocale();
  const aspect = size === 'tall' ? 'aspect-[4/5]' : size === 'lg' ? 'aspect-[16/10]' : 'aspect-[3/2]';

  return (
    <article className="group relative flex flex-col">
      <div className={cx('relative overflow-hidden rounded-[var(--radius-m)] border border-line bg-ink-2', aspect)}>
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ? tr(project.imageAlt, locale) : project.title}
            fill
            priority={priority}
            sizes={size === 'lg' ? '(min-width: 960px) 60vw, 100vw' : '(min-width: 960px) 40vw, 100vw'}
            className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
          />
        ) : (
          <ProjectCover slug={project.slug} title={project.title} theme={project.cover} className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" />
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2 text-[length:var(--step--1)]">
        <span className={project.provenance === 'personal' ? 'text-signal' : 'text-dim'}>{t(`provenance.${project.provenance}`)}</span>
        {project.status ? <span className="tag">{t(`status.${project.status}`)}</span> : null}
      </div>
      <h3 className="mt-3 text-[length:var(--step-2)]">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 group-hover:underline decoration-1 underline-offset-4">
          {project.title}
        </Link>
      </h3>
      <p className="text-dim mt-2 max-w-xl">{tr(project.summary, locale)}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
        {project.stack.flatMap((s) => s.items).slice(0, 5).map((item) => (
          <li key={item} className="tag">
            {item}
          </li>
        ))}
      </ul>
      <div className="relative z-10 mt-5 flex flex-wrap gap-2">
        <Link href={`/projects/${project.slug}`} className="btn btn-ghost btn-sm">
          {t('details')}
        </Link>
        {project.demo ? (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
            {t('demo')}
            <ArrowUpRight size={14} aria-hidden />
          </a>
        ) : null}
        {project.repo ? (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm"
            title={project.repoPrivate ? t('private') : undefined}
          >
            {project.repoPrivate ? <Lock size={13} aria-hidden /> : null}
            {t('code')}
            {project.repoPrivate ? <span className="sr-only"> ({t('private')})</span> : null}
            <ArrowUpRight size={14} aria-hidden />
          </a>
        ) : null}
      </div>
    </article>
  );
}
