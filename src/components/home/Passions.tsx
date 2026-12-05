import { ArrowUpRight } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { passions, type PassionId } from '@/content/passions';
import { getProject } from '@/content/projects';
import { Link } from '@/i18n/navigation';
import { cx, tr } from '@/lib/utils';

/** Rythme : deux grandes cartes, puis trois. */
const spans = ['md:col-span-7', 'md:col-span-5', 'md:col-span-4', 'md:col-span-4', 'md:col-span-4'] as const;

export async function Passions() {
  const t = await getTranslations('passions');
  const locale = await getLocale();

  return (
    <section id="passions" aria-labelledby="passions-title" className="section border-t border-line">
      <div className="container-x">
        <SectionHeading id="passions-title" title={t('title')} intro={t('intro')} />

        <ul className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-12">
          {passions.map((p, i) => {
            const related = (p.projects ?? []).map(getProject).filter((x) => x !== undefined);
            return (
              <Reveal
                as="li"
                key={p.id}
                delay={(i % 3) * 0.08}
                className={cx('passion-card min-w-0', spans[i], i === 0 && 'sm:col-span-2', i === passions.length - 1 && 'sm:col-span-2 md:col-span-4')}
              >
                <article className="panel flex h-full flex-col overflow-hidden" aria-labelledby={`passion-${p.id}`}>
                  <div className="passion-art relative aspect-[16/9] overflow-hidden border-b border-line">
                    <PassionArt id={p.id} />
                    <span className="mono absolute top-4 left-4 text-[length:var(--step--1)] text-paper-dim" aria-hidden>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 id={`passion-${p.id}`} className="text-[length:var(--step-2)]">
                      {tr(p.title, locale)}
                    </h3>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {p.items.map((item) => (
                        <li key={item.fr} className="tag passion-tag">
                          {tr(item, locale)}
                        </li>
                      ))}
                    </ul>
                    {related.length ? (
                      <div className="mt-auto pt-6">
                        <p className="text-dim mb-2 text-[length:var(--step--1)]">{t('related')}</p>
                        <ul className="flex flex-wrap gap-x-5 gap-y-1">
                          {related.map((proj) => (
                            <li key={proj.slug}>
                              <Link href={`/projects/${proj.slug}`} className="link-underline inline-flex items-center gap-1 py-1 text-[0.95rem]">
                                {proj.title}
                                <ArrowUpRight size={14} aria-hidden className="text-signal" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Illustrations vectorielles, décoratives (le titre de la carte porte le sens). */
function PassionArt({ id }: { id: PassionId }) {
  const common = { viewBox: '0 0 400 225', className: 'h-full w-full', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true } as const;
  const faint = 'var(--color-line)';

  switch (id) {
    case 'football':
      return (
        <svg {...common}>
          <rect width="400" height="225" fill="var(--color-ink-2)" />
          {Array.from({ length: 5 }, (_, i) => (
            <rect key={i} x={20 + i * 80} y="16" width="40" height="193" fill="var(--color-ink-3)" opacity="0.45" />
          ))}
          <g fill="none" stroke={faint} strokeWidth="1.5">
            <rect x="20" y="16" width="360" height="193" />
            <line x1="200" y1="16" x2="200" y2="209" />
            <circle cx="200" cy="112" r="32" />
            <rect x="20" y="62" width="52" height="100" />
            <rect x="328" y="62" width="52" height="100" />
          </g>
          <path className="passion-draw" d="M86 170 C 150 150, 170 70, 240 92 S 320 120, 352 104" fill="none" stroke="var(--color-signal)" strokeWidth="2.5" strokeDasharray="6 7" />
          {[
            [86, 170],
            [150, 128],
            [240, 92],
            [300, 118],
          ].map(([x, y]) => (
            <circle key={`${x}`} cx={x} cy={y} r="5" fill="var(--color-paper)" />
          ))}
          <g className="passion-float">
            <circle cx="352" cy="104" r="9" fill="var(--color-paper)" />
            <path d="M352 97 l5 4 -2 6 h-6 l-2 -6 z" fill="var(--color-ink-2)" />
          </g>
        </svg>
      );
    case 'music':
      return (
        <svg {...common}>
          <rect width="400" height="225" fill="var(--color-ink-2)" />
          <g className="passion-spin" style={{ transformOrigin: '120px 112px' }}>
            <circle cx="120" cy="112" r="86" fill="var(--color-ink)" stroke={faint} />
            {[74, 62, 50, 38].map((r) => (
              <circle key={r} cx="120" cy="112" r={r} fill="none" stroke={faint} strokeWidth="1" />
            ))}
            <circle cx="120" cy="112" r="22" fill="var(--color-signal)" />
            <circle cx="120" cy="112" r="3" fill="var(--color-ink)" />
            <path d="M120 30 A82 82 0 0 1 196 78" fill="none" stroke="var(--color-paper-faint)" strokeWidth="2" />
          </g>
          {Array.from({ length: 12 }, (_, i) => {
            const h = 24 + Math.abs(Math.sin(i * 1.3 + 0.6)) * 92;
            return <rect key={i} className="passion-eq" style={{ animationDelay: `${i * 0.09}s` }} x={236 + i * 12} y={178 - h} width="7" height={h} rx="3" fill={i === 5 || i === 6 ? 'var(--color-signal)' : 'var(--color-paper-faint)'} />;
          })}
          <line x1="232" y1="186" x2="380" y2="186" stroke={faint} />
        </svg>
      );
    case 'film':
      return (
        <svg {...common}>
          <rect width="400" height="225" fill="var(--color-ink-2)" />
          <g className="passion-slide">
            <rect x="40" y="58" width="420" height="110" fill="var(--color-ink)" stroke={faint} />
            {Array.from({ length: 16 }, (_, i) => (
              <g key={i} fill="var(--color-ink-3)">
                <rect x={48 + i * 26} y="64" width="14" height="9" rx="2" />
                <rect x={48 + i * 26} y="153" width="14" height="9" rx="2" />
              </g>
            ))}
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={52 + i * 98} y="80" width="88" height="66" rx="3" fill={i === 1 ? 'var(--color-ink-3)' : 'var(--color-ink-2)'} stroke={i === 1 ? 'var(--color-signal)' : faint} />
            ))}
          </g>
          <circle cx="194" cy="113" r="20" fill="var(--color-signal)" />
          <path d="M188 103 L203 113 L188 123 Z" fill="var(--color-signal-ink)" />
        </svg>
      );
    case 'tech': {
      const layers = [
        [56, 100, 144, 188],
        [76, 124, 172],
        [64, 112, 160],
        [112],
      ];
      const xs = [80, 170, 260, 340];
      return (
        <svg {...common}>
          <rect width="400" height="225" fill="var(--color-ink-2)" />
          <g stroke={faint} strokeWidth="1.2">
            {layers.slice(0, -1).flatMap((col, c) =>
              col.flatMap((y1) => layers[c + 1]!.map((y2) => <line key={`${c}-${y1}-${y2}`} x1={xs[c]} y1={y1} x2={xs[c + 1]} y2={y2} />)),
            )}
          </g>
          <path className="passion-draw" d="M80 100 L170 124 L260 112 L340 112" fill="none" stroke="var(--color-signal)" strokeWidth="2.5" />
          {layers.flatMap((col, c) =>
            col.map((y) => <circle key={`${c}-${y}`} cx={xs[c]} cy={y} r={c === 3 ? 11 : 6} fill={c === 3 ? 'var(--color-signal)' : 'var(--color-paper)'} opacity={c === 3 ? 1 : 0.85} />),
          )}
          <g className="passion-pulse" style={{ transformOrigin: '340px 112px' }}>
            <circle cx="340" cy="112" r="22" fill="none" stroke="var(--color-signal)" opacity="0.5" />
          </g>
        </svg>
      );
    }
    case 'learning':
      return (
        <svg {...common}>
          <rect width="400" height="225" fill="var(--color-ink-2)" />
          <g className="passion-float">
            {[
              [140, 44],
              [178, 22],
              [214, 50],
              [256, 28],
              [292, 54],
            ].map(([x, y], i, arr) => (
              <g key={i}>
                {i > 0 ? <line x1={arr[i - 1]![0]} y1={arr[i - 1]![1]} x2={x} y2={y} stroke="var(--color-viz-3)" strokeWidth="1" opacity="0.6" /> : null}
                <circle cx={x} cy={y} r={i === 2 ? 5 : 3} fill={i === 2 ? 'var(--color-viz-3)' : 'var(--color-paper)'} />
              </g>
            ))}
          </g>
          <g fill="var(--color-ink)" stroke={faint} strokeWidth="1.5">
            <path d="M200 96 C 160 80, 110 78, 60 88 L60 184 C 110 174, 160 176, 200 192 Z" />
            <path d="M200 96 C 240 80, 290 78, 340 88 L340 184 C 290 174, 240 176, 200 192 Z" />
          </g>
          <g stroke="var(--color-paper-faint)" strokeWidth="2" strokeLinecap="round">
            {[112, 128, 144, 160].map((y, i) => (
              <g key={y}>
                <line x1="82" y1={y - 6} x2={i === 3 ? 140 : 180} y2={y} />
                <line x1="220" y1={y} x2={i === 3 ? 262 : 318} y2={y - 6} />
              </g>
            ))}
          </g>
          <line x1="200" y1="96" x2="200" y2="192" stroke="var(--color-signal)" strokeWidth="2" />
        </svg>
      );
  }
}
