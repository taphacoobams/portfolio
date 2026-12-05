import { ArrowUpRight } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { openSource } from '@/content/opensource';
import { tr } from '@/lib/utils';

export async function OpenSource() {
  const t = await getTranslations('openSource');
  const locale = await getLocale();
  return (
    <div id="open-source" className="container-x mt-32">
        <div className="grid gap-6 md:grid-cols-12">
          <h3 id="oss-title" className="text-[length:var(--step-3)] md:col-span-7">
            {t('title')}
          </h3>
          <p className="text-dim md:col-span-5 md:self-end">{t('intro')}</p>
        </div>
        <ul className="mt-14 grid gap-x-10 md:grid-cols-2">
          {openSource.map((r) => (
            <li key={r.repo} className="group relative border-t border-line py-6">
              <div className="flex items-baseline justify-between gap-4">
                <a
                  href={`https://github.com/${r.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[length:var(--step-1)] font-medium after:absolute after:inset-0 group-hover:underline"
                  aria-label={t('visit', { repo: r.repo })}
                >
                  {r.repo}
                </a>
                <ArrowUpRight size={16} aria-hidden className="text-dim shrink-0" />
              </div>
              <p className="text-dim mt-2">{tr(r.why, locale)}</p>
              <p className="mt-3 flex flex-wrap gap-1.5">
                <span className="tag">{r.domain}</span>
                <span className="tag">{t('license', { license: r.license })}</span>
              </p>
            </li>
          ))}
        </ul>
    </div>
  );
}
