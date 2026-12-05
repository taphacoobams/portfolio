import { getTranslations } from 'next-intl/server';
import type { ModelMetric } from '@/types/content';

const metrics = ['accuracy', 'f1', 'rocAuc', 'cvF1'] as const;

/**
 * Comparaison de modèles : barres horizontales sur une échelle resserrée (0,85 → 1)
 * clairement indiquée, plus le tableau de valeurs exactes.
 */
export async function ModelComparison({ rows, caption, source }: { rows: ModelMetric[]; caption: string; source: string }) {
  const t = await getTranslations('project');
  const min = 0.85;
  const bestF1 = Math.max(...rows.map((r) => r.f1));
  const scale = (v: number) => Math.max(0, (v - min) / (1 - min));

  return (
    <figure>
      <div className="grid gap-10 md:grid-cols-2">
        {(['f1', 'rocAuc'] as const).map((m) => (
          <div key={m}>
            <p className="mb-4 text-[0.95rem]">
              {t(m)} <span className="text-dim text-[length:var(--step--1)]">(0.85 → 1.00)</span>
            </p>
            <ul className="grid gap-3">
              {rows.map((r) => (
                <li key={r.model} className="grid grid-cols-[9.5rem_minmax(0,1fr)_3.5rem] items-center gap-3 text-[0.95rem]">
                  <span className={r.f1 === bestF1 ? 'text-paper' : 'text-dim'}>{r.model}</span>
                  <span className="h-3 overflow-hidden rounded-sm bg-ink-3" aria-hidden>
                    <span className="block h-full origin-left" style={{ transform: `scaleX(${scale(r[m])})`, background: r.f1 === bestF1 ? 'var(--color-signal)' : 'var(--color-paper-faint)' }} />
                  </span>
                  <span className="mono text-right">{r[m].toFixed(3)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="scroll-x mt-10">
        <table className="w-full min-w-[520px] border-collapse text-left text-[0.95rem]">
          <thead>
            <tr className="text-dim border-b border-line">
              <th className="py-3 pr-4 font-normal">{t('model')}</th>
              {metrics.map((m) => (
                <th key={m} className="py-3 pr-4 text-right font-normal">
                  {t(m)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.model} className="border-b border-line">
                <th scope="row" className="py-3 pr-4 font-normal">
                  {r.model} {r.f1 === bestF1 ? <span className="tag ml-2">{t('best')}</span> : null}
                </th>
                {metrics.map((m) => (
                  <td key={m} className="mono py-3 pr-4 text-right">
                    {r[m].toFixed(4)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="text-dim mt-4 text-[length:var(--step--1)]">
        {caption} {t('modelsSource', { source })}
      </figcaption>
    </figure>
  );
}
