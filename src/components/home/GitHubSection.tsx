import { ArrowUpRight } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { profile } from '@/content/profile';
import { getGitHubSelection } from '@/lib/github';
import { formatDate } from '@/lib/utils';
import { OpenSource } from './OpenSource';

export async function GitHubSection() {
  const t = await getTranslations('github');
  const tp = await getTranslations('projects');
  const locale = await getLocale();
  const data = await getGitHubSelection(profile.githubUser);
  const max = data?.languages[0]?.count ?? 1;

  return (
    <section id="github" aria-labelledby="github-title" className="section border-t border-line">
      <div className="container-x">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 id="github-title" className="text-[length:var(--step-4)]">
            {t('title')}
          </h2>
          <p className="text-dim max-w-md">{t('intro')}</p>
        </div>

        {!data ? (
          <div className="panel mt-12 p-8">
            <p className="text-dim">{t('unavailable')}</p>
            <a className="btn btn-ghost mt-6" href={profile.github} target="_blank" rel="noopener noreferrer">
              {t('profile')}
              <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        ) : (
          <div className="mt-14 grid gap-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <dl className="grid grid-cols-2 gap-8">
                <div>
                  <dt className="text-dim text-[length:var(--step--1)]">{t('shown')}</dt>
                  <dd className="display mt-1 text-[length:var(--step-3)]">{data.repos.length}</dd>
                </div>
                <div>
                  <dt className="text-dim text-[length:var(--step--1)]">{t('since')}</dt>
                  <dd className="display mt-1 text-[length:var(--step-3)]">{new Date(data.createdAt).getFullYear()}</dd>
                </div>
              </dl>
              <h3 className="text-dim mt-12 mb-4 font-sans text-[length:var(--step--1)] font-normal tracking-normal">{t('languages')}</h3>
              <ul className="grid gap-3">
                {data.languages.map((l) => (
                  <li key={l.name} className="grid grid-cols-[7rem_minmax(0,1fr)_2rem] items-center gap-3 text-[0.95rem]">
                    <span>{l.name}</span>
                    <span className="h-2 overflow-hidden rounded-full bg-ink-3" aria-hidden>
                      <span className="block h-full origin-left rounded-full bg-signal" style={{ transform: `scaleX(${l.count / max})` }} />
                    </span>
                    <span className="text-dim text-right">{l.count}</span>
                  </li>
                ))}
              </ul>
              <a className="btn btn-ghost mt-10" href={data.profileUrl} target="_blank" rel="noopener noreferrer">
                {t('profile')}
                <ArrowUpRight size={16} aria-hidden />
              </a>
            </div>
            <ul className="border-t border-line md:col-span-8">
              {data.repos.map((r) => (
                <li key={r.name} className="group relative grid gap-1 border-b border-line py-5 md:grid-cols-[minmax(0,1fr)_auto] md:gap-6">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-3">
                      <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="display text-[length:var(--step-1)] after:absolute after:inset-0 group-hover:underline">
                        {r.name}
                      </a>
                      <span className="tag">{r.group === 'data' ? 'Data' : tp('filters.full-stack')}</span>
                    </p>
                    <p className="text-dim mt-1 truncate text-[0.95rem]">{r.description || t('noDescription')}</p>
                  </div>
                  <p className="text-dim text-[length:var(--step--1)] md:text-right">
                    {r.language ? <span className="text-paper">{r.language}</span> : null}
                    <br className="hidden md:block" />
                    <span className="md:hidden"> — </span>
                    {t('updated', { date: formatDate(r.pushed_at, locale) })}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <OpenSource />
    </section>
  );
}
