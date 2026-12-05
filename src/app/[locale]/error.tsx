'use client';

import { useTranslations } from 'next-intl';
import { useEffect } from 'react';

export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations('common');
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="container-x min-h-[70vh] pt-40 pb-24">
      <h1 className="text-[length:var(--step-4)]">{t('error')}</h1>
      <p className="text-dim mt-4 max-w-md">{t('errorText')}</p>
      <button type="button" className="btn btn-primary mt-8" onClick={reset}>
        {t('retry')}
      </button>
    </section>
  );
}
