import { ArrowLeft, ArrowUpRight, Lock } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { ModelComparison } from '@/components/project/ModelComparison';
import { PipelineDiagram } from '@/components/project/PipelineDiagram';
import { ProjectCard } from '@/components/project/ProjectCard';
import { ProjectCover } from '@/components/project/ProjectCover';
import { Reveal } from '@/components/ui/Reveal';
import { getProject, projects, relatedProjects } from '@/content/projects';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { alternates, SITE_URL } from '@/lib/seo';
import { tr } from '@/lib/utils';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export const dynamicParams = false;

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const description = tr(project.summary, locale);
  return {
    title: project.title,
    description,
    alternates: alternates(locale, `/projects/${slug}`),
    openGraph: { title: project.title, description, images: project.image ? [{ url: project.image }] : undefined },
  };
}

function Block({ title, children, wide = false }: { title: string; children: ReactNode; wide?: boolean }) {
  return (
    <Reveal as="section" className="grid gap-6 border-t border-line py-14 md:grid-cols-12">
      <h2 className="text-[length:var(--step-3)] md:col-span-4">{title}</h2>
      <div className={wide ? 'min-w-0 md:col-span-12' : 'min-w-0 max-w-[68ch] md:col-span-8'}>{children}</div>
    </Reveal>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(slug);
  if (!project) notFound();
  const t = await getTranslations('project');
  const tp = await getTranslations('projects');
  const related = relatedProjects(project);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: tr(project.summary, locale),
    url: `${SITE_URL}/${locale}/projects/${project.slug}`,
    author: { '@id': `${SITE_URL}/#person` },
    ...(project.repo ? { codeRepository: project.repo } : {}),
  };

  return (
    <article className="pt-32 pb-24">
      <div className="container-x">
        <Link href="/projects" className="link-underline text-dim inline-flex items-center gap-2 text-[0.95rem]">
          <ArrowLeft size={16} aria-hidden />
          {t('back')}
        </Link>

        {/* 1. Hero */}
        <header className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className={project.provenance === 'personal' ? 'text-signal' : 'text-dim'}>{tp(`provenance.${project.provenance}`)}</p>
            <h1
              className={`mt-4 leading-[0.9] ${
                Math.max(...project.title.split(' ').map((w) => w.length)) > 9 ? 'text-[length:clamp(2.6rem,8vw,7.5rem)]' : 'text-[length:var(--step-5)]'
              }`}
            >
              {project.title}
            </h1>
            <p className="text-dim mt-6 max-w-2xl text-[length:var(--step-1)] leading-snug">{tr(project.summary, locale)}</p>
          </div>
          <dl className={`grid ${project.status ? 'grid-cols-3' : 'grid-cols-2'} gap-4 text-[0.95rem] md:col-span-4 md:grid-cols-1`}>
            <div>
              <dt className="text-dim text-[length:var(--step--1)]">{t('sector')}</dt>
              <dd>{tr(project.sector, locale)}</dd>
            </div>
            <div>
              <dt className="text-dim text-[length:var(--step--1)]">{t('year')}</dt>
              <dd>{project.year}</dd>
            </div>
            {project.status ? (
              <div>
                <dt className="text-dim text-[length:var(--step--1)]">{t('status')}</dt>
                <dd>{tp(`status.${project.status}`)}</dd>
              </div>
            ) : null}
          </dl>
        </header>

        <div className="mt-10 flex flex-wrap gap-3">
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {t('openDemo')}
              <ArrowUpRight size={16} aria-hidden />
            </a>
          ) : null}
          {project.repo ? (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              {project.repoPrivate ? <Lock size={15} aria-hidden /> : null}
              {t('openRepo')}
              <ArrowUpRight size={16} aria-hidden />
            </a>
          ) : null}
        </div>

        {/* Visuel principal */}
        <div className="relative mt-14 aspect-[16/9] overflow-hidden rounded-[var(--radius-l)] border border-line bg-ink-2">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt ? tr(project.imageAlt, locale) : project.title}
              fill
              priority
              sizes="(min-width: 1320px) 1320px, 100vw"
              className="object-cover object-top"
            />
          ) : (
            <ProjectCover slug={project.slug} title={project.title} theme={project.cover} className="h-full w-full" />
          )}
        </div>

        <div className="mt-16">
          {/* 2–6 */}
          {project.problem ? (
            <Block title={t('problem')}>
              <p className="text-[length:var(--step-1)] leading-relaxed">{tr(project.problem, locale)}</p>
            </Block>
          ) : null}
          {project.goals?.length ? (
            <Block title={t('goals')}>
              <ol className="grid gap-4">
                {project.goals.map((g, i) => (
                  <li key={g.fr} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-2">
                    <span className="text-signal mono">{String(i + 1).padStart(2, '0')}</span>
                    <span>{tr(g, locale)}</span>
                  </li>
                ))}
              </ol>
            </Block>
          ) : null}
          {project.solution ? (
            <Block title={t('solution')}>
              <p className="leading-relaxed">{tr(project.solution, locale)}</p>
            </Block>
          ) : null}
          {project.features?.length ? (
            <Block title={t('features')}>
              <dl className="grid gap-8 sm:grid-cols-2">
                {project.features.map((f) => (
                  <div key={f.title.fr}>
                    <dt className="font-medium">{tr(f.title, locale)}</dt>
                    <dd className="text-dim mt-1">{tr(f.text, locale)}</dd>
                  </div>
                ))}
              </dl>
            </Block>
          ) : null}
          <Block title={t('role')}>
            <p className="leading-relaxed">{tr(project.role, locale)}</p>
          </Block>

          {/* 7. Architecture */}
          {project.architecture ? (
            <Block title={t('architecture')}>
              <PipelineDiagram nodes={project.architecture.nodes} edges={project.architecture.edges} title={`${t('architecture')} — ${project.title}`} />
              <p className="text-dim mt-4 text-[length:var(--step--1)]">{tr(project.architecture.caption, locale)}</p>
            </Block>
          ) : null}

          {/* 8. Stack */}
          <Block title={t('stack')}>
            <dl className="grid gap-6 sm:grid-cols-2">
              {project.stack.map((s) => (
                <div key={s.label.fr}>
                  <dt className="text-dim mb-2 text-[length:var(--step--1)]">{tr(s.label, locale)}</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {s.items.map((i) => (
                      <span key={i} className="tag text-paper">
                        {i}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Block>

          {/* 9. Étapes */}
          {project.steps?.length ? (
            <Block title={t('steps')}>
              <ol className="relative grid gap-6 border-l border-line pl-6">
                {project.steps.map((s, i) => (
                  <li key={s.fr} className="relative">
                    <span aria-hidden className="absolute top-2 -left-[27px] size-[7px] rounded-full bg-signal" />
                    <span className="text-dim mono mr-3 text-[length:var(--step--1)]">{String(i + 1).padStart(2, '0')}</span>
                    {tr(s, locale)}
                  </li>
                ))}
              </ol>
            </Block>
          ) : null}

          {/* 10. Résultats */}
          {project.results?.length ? (
            <Block title={t('results')}>
              <dl className="grid gap-8 sm:grid-cols-3">
                {project.results.map((r) => (
                  <div key={r.label.fr}>
                    <dd className="display text-[length:var(--step-3)]">{r.value}</dd>
                    <dt className="mt-1">{tr(r.label, locale)}</dt>
                    <p className="text-dim mt-1 text-[length:var(--step--1)]">{t('resultsSource', { source: r.source })}</p>
                  </div>
                ))}
              </dl>
            </Block>
          ) : null}
          {project.modelMetrics ? (
            <Block title={t('models')}>
              <ModelComparison rows={project.modelMetrics.rows} caption={tr(project.modelMetrics.caption, locale)} source={project.modelMetrics.source} />
            </Block>
          ) : null}
          {project.limits ? (
            <Block title={t('limits')}>
              <p className="text-dim leading-relaxed">{tr(project.limits, locale)}</p>
            </Block>
          ) : null}

          {/* 12–13. Démo et dépôt */}
          <Block title={`${t('demo')} · ${t('repository')}`}>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                {project.demo ? (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-2">
                    {new URL(project.demo).hostname.replace(/^www\./, '')}
                    <ArrowUpRight size={16} aria-hidden />
                  </a>
                ) : (
                  <p className="text-dim">{t('noDemo')}</p>
                )}
              </div>
              <div>
                {project.repo ? (
                  <>
                    <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-2">
                      {project.repo.replace('https://github.com/', '')}
                      <ArrowUpRight size={16} aria-hidden />
                    </a>
                    {project.repoPrivate ? (
                      <p className="text-dim mt-2 inline-flex items-start gap-2 text-[length:var(--step--1)]">
                        <Lock size={14} aria-hidden className="mt-1 shrink-0" />
                        {t('privateRepoLinked')}
                      </p>
                    ) : null}
                  </>
                ) : project.repoPrivate ? (
                  <p className="text-dim inline-flex items-start gap-2">
                    <Lock size={16} aria-hidden className="mt-1 shrink-0" />
                    {t('privateRepo')}
                  </p>
                ) : null}
              </div>
            </div>
          </Block>
        </div>
      </div>

      {/* 14. Similaires */}
      {related.length ? (
        <section aria-labelledby="related-title" className="container-x mt-10 border-t border-line pt-16">
          <h2 id="related-title" className="text-[length:var(--step-3)]">
            {t('related')}
          </h2>
          <ul className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug} className="min-w-0">
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </article>
  );
}
