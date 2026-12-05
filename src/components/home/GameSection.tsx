'use client';

import { Gamepad2 } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { GAME_KEY } from '@/content/interactive';
import { useBest } from '@/lib/scores';

/** Le jeu n'est téléchargé qu'au clic sur « Lancer le jeu ». */
const SahelRun = dynamic(() => import('@/components/games/SahelRun'), {
  ssr: false,
  loading: () => <GameLoading />,
});

function GameLoading() {
  const t = useTranslations('games');
  return (
    <div className="panel grid aspect-[800/220] place-items-center" role="status">
      <p className="text-dim">{t('loading')}</p>
    </div>
  );
}

export function GameSection() {
  const t = useTranslations('games');
  const [open, setOpen] = useState(false);
  const best = useBest(GAME_KEY);

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <h2 id="games-title" className="text-[length:var(--step-4)]">
            {t('title')}
          </h2>
          <p className="text-signal mt-3 text-[length:var(--step-1)]">{t('subtitle')}</p>
        </div>
        <p className="text-dim md:col-span-5">{t('intro')}</p>
      </div>
      <div className="mt-14">
        {open ? (
          <SahelRun />
        ) : (
          <div className="panel flex aspect-auto flex-col items-start gap-6 p-8 md:aspect-[800/220] md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <p className="display text-[length:var(--step-3)]">{t('name')}</p>
              <p className="text-dim mt-2">{best == null ? t('noBest') : t('best', { score: best })}</p>
            </div>
            <button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>
              <Gamepad2 size={18} aria-hidden />
              {t('play')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
