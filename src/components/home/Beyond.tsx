import { getLocale, getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { profile } from '@/content/profile';
import { tr } from '@/lib/utils';

/** Langues, soft skills et centres d'intérêt : trois sections courtes, reprises telles quelles du CV. */
export async function Beyond() {
  const t = await getTranslations('beyond');
  const locale = await getLocale();

  return (
    <section id="beyond" aria-labelledby="beyond-title" className="section border-t border-line">
      <div className="container-x">
        <SectionHeading id="beyond-title" title={t('title')} intro={t('intro')} />

        <div className="mt-20 grid gap-16 md:grid-cols-12 md:gap-10">
          <section id="languages" aria-labelledby="languages-title" className="md:col-span-7">
            <h3 id="languages-title" className="text-dim mb-6 text-[length:var(--step-1)] font-sans font-medium">
              {t('languages')}
            </h3>
            <ul className="border-t border-line">
              {profile.languages.map((l, i) => (
                <Reveal as="li" key={l.level} delay={i * 0.06} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 border-b border-line py-6">
                  <span className="display text-[length:var(--step-3)]">{tr(l.name, locale)}</span>
                  <span className="text-right">
                    <span className="display text-signal block text-[length:var(--step-2)]">{l.level}</span>
                    <span className="text-dim text-[length:var(--step--1)]">{t(`levels.${l.level}`)}</span>
                  </span>
                </Reveal>
              ))}
            </ul>
          </section>

          <section id="soft-skills" aria-labelledby="soft-skills-title" className="md:col-span-4 md:col-start-9">
            <h3 id="soft-skills-title" className="text-dim mb-6 text-[length:var(--step-1)] font-sans font-medium">
              {t('softSkills')}
            </h3>
            <ul className="border-t border-line">
              {profile.softSkills.map((s, i) => (
                <Reveal as="li" key={s.fr} delay={i * 0.06} className="display border-b border-line py-5 text-[length:var(--step-2)]">
                  {tr(s, locale)}
                </Reveal>
              ))}
            </ul>
          </section>
        </div>

        <section id="interests" aria-labelledby="interests-title" className="mt-24">
          <h3 id="interests-title" className="text-dim mb-6 text-[length:var(--step-1)] font-sans font-medium">
            {t('interests')}
          </h3>
          <ol className="grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {profile.interests.map((s, i) => (
              <Reveal as="li" key={s.fr} delay={i * 0.05} className="flex gap-4 border-b border-line py-6">
                <span className="text-signal shrink-0 tabular-nums" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[length:var(--step-1)] leading-snug">{tr(s, locale)}</span>
              </Reveal>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}
