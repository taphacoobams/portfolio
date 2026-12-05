import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export default async function NotFound() {
  const t = await getTranslations('common');
  return (
    <section className="container-x min-h-[80vh] pt-40 pb-24">
      <p className="display text-signal text-[length:var(--step-5)] leading-none">404</p>
      <h1 className="mt-6 text-[length:var(--step-3)]">{t('notFound')}</h1>
      <p className="text-dim mt-4 max-w-md">{t('notFoundText')}</p>
      <Link href="/" className="btn btn-primary mt-10">
        {t('backHome')}
      </Link>
    </section>
  );
}
