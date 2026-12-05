'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { useTransition } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { cx } from '@/lib/utils';

export function LocaleSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const t = useTranslations('nav');
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const [pending, startTransition] = useTransition();
  const next = locale === 'fr' ? 'en' : 'fr';

  return (
    <button
      type="button"
      className={cx('btn btn-ghost btn-sm', className)}
      aria-label={t('switchTo')}
      title={t('switchTo')}
      disabled={pending}
      onClick={() =>
        startTransition(() => {
          // @ts-expect-error -- les params correspondent toujours au chemin courant
          router.replace({ pathname, params }, { locale: next, scroll: false });
        })
      }
    >
      <span aria-hidden className="uppercase">
        {locale}
        <span className="text-paper-faint"> / </span>
        <span className="text-dim">{next}</span>
      </span>
    </button>
  );
}
