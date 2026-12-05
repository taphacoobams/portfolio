import { getLocale, getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/Reveal';
import { certifications, education } from '@/content/profile';
import { tr } from '@/lib/utils';

function monthYear(ym: string, locale: string) {
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${ym}-01T00:00:00Z`));
}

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

      {certifications.length > 0 ? (
        <div id="certifications" className="mt-24">
          <h2 className="text-[length:var(--step-4)]">{t('certifications')}</h2>
          <ul className="mt-12 border-t border-line">
            {certifications.map((c, i) => (
              <Reveal as="li" key={c.name} delay={i * 0.06} className="grid gap-2 border-b border-line py-8 md:grid-cols-12 md:items-baseline md:gap-6">
                <p className="text-[length:var(--step-1)] md:col-span-6">{c.name}</p>
                <p className="text-dim md:col-span-3">{c.issuer}</p>
                <p className="text-dim md:col-span-2">{monthYear(c.date, locale)}</p>
                <p className="md:col-span-1 md:text-right">
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="link-underline">
                      {t('verify')}
                    </a>
                  ) : null}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
