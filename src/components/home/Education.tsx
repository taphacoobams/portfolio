import { getLocale, getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/Reveal';
import { education } from '@/content/profile';
import { tr } from '@/lib/utils';

export async function Education() {
  const t = await getTranslations('education');
  const locale = await getLocale();
  return (
    <div className="mt-32">
      <h2 className="text-[length:var(--step-4)]">{t('title')}</h2>
      <ul className="mt-12 border-t border-line">
        {education.map((e, i) => (
          <Reveal as="li" key={e.id} delay={i * 0.06} className="grid gap-2 border-b border-line py-8 md:grid-cols-12 md:items-baseline md:gap-6">
            <p className="display text-[length:var(--step-2)] md:col-span-2">{e.school}</p>
            <p className="text-[length:var(--step-1)] md:col-span-6">{e.degree}</p>
            <p className="text-dim md:col-span-3">
              {tr(e.period, locale)}
            </p>
            <p className="text-dim md:col-span-1 md:text-right">{e.location}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
