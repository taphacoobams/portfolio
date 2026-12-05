import { seeded } from '@/lib/utils';
import type { CoverTheme } from '@/types/content';

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * Couverture générée pour les projets sans capture d'écran publique :
 * un graphe de flux propre à chaque projet, ou une illustration thématique
 * (terrain de football, onde sonore). Jamais une fausse capture.
 */
export function ProjectCover({ slug, title, theme, className }: { slug: string; title: string; theme?: CoverTheme; className?: string }) {
  if (theme === 'pitch') return <PitchCover slug={slug} title={title} className={className} />;
  if (theme === 'sound') return <SoundCover slug={slug} title={title} className={className} />;
  return <FlowCover slug={slug} title={title} className={className} />;
}

type CoverProps = { slug: string; title: string; className?: string };

function FlowCover({ slug, title, className }: CoverProps) {
  const r = seeded(hash(slug));
  const cols = 5;
  const pts: { x: number; y: number; c: number }[] = [];
  for (let c = 0; c < cols; c++) {
    const n = 2 + Math.floor(r() * 4);
    for (let i = 0; i < n; i++) pts.push({ x: 60 + c * 120 + (r() - 0.5) * 30, y: 60 + ((i + 0.5) / n) * 260 + (r() - 0.5) * 30, c });
  }
  const links: [number, number][] = [];
  pts.forEach((p, i) => {
    const next = pts.map((q, j) => ({ q, j })).filter(({ q }) => q.c === p.c + 1);
    next.sort((a, b) => Math.abs(a.q.y - p.y) - Math.abs(b.q.y - p.y));
    next.slice(0, 2).forEach(({ j }) => links.push([i, j]));
  });
  const hot = Math.floor(r() * links.length);
  return (
    <svg viewBox="0 0 600 380" className={className} role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="380" fill="var(--color-ink-2)" />
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={pts[a]!.x}
          y1={pts[a]!.y}
          x2={pts[b]!.x}
          y2={pts[b]!.y}
          stroke={i === hot || i === (hot + 3) % links.length ? 'var(--color-signal)' : 'var(--color-line)'}
          strokeWidth={i === hot ? 2.5 : 1.5}
        />
      ))}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.c === cols - 1 ? 7 : 4.5} fill={p.c === cols - 1 ? 'var(--color-paper)' : 'var(--color-paper-faint)'} />
      ))}
    </svg>
  );
}

/** Terrain vu du dessus, avec un réseau de positions propre au projet. */
function PitchCover({ slug, title, className }: CoverProps) {
  const r = seeded(hash(slug));
  const line = 'var(--color-line)';
  // Onze positions approximatives (4-3-3), légèrement perturbées selon le slug.
  const base = [
    [70, 190],
    [160, 80], [150, 160], [150, 220], [160, 300],
    [270, 120], [250, 190], [270, 260],
    [400, 90], [420, 190], [400, 290],
  ] as const;
  const pts = base.map(([x, y]) => ({ x: x + (r() - 0.5) * 36, y: y + (r() - 0.5) * 36 }));
  const links: [number, number][] = [];
  pts.forEach((p, i) => {
    const near = pts
      .map((q, j) => ({ j, d: Math.hypot(q.x - p.x, q.y - p.y) }))
      .filter(({ j }) => j > i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    near.forEach(({ j }) => links.push([i, j]));
  });
  const hot = new Set([Math.floor(r() * links.length), Math.floor(r() * links.length)]);
  const zone = { x: 360 + r() * 80, y: 110 + r() * 160 };
  return (
    <svg viewBox="0 0 600 380" className={className} role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`zone-${slug}`}>
          <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--color-signal)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="380" fill="var(--color-ink-2)" />
      {/* Bandes de tonte */}
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={30 + i * 90} y="20" width="45" height="340" fill="var(--color-ink-3)" opacity="0.5" />
      ))}
      <circle cx={zone.x} cy={zone.y} r="110" fill={`url(#zone-${slug})`} />
      {/* Tracé du terrain */}
      <g fill="none" stroke={line} strokeWidth="1.5">
        <rect x="30" y="20" width="540" height="340" rx="2" />
        <line x1="300" y1="20" x2="300" y2="360" />
        <circle cx="300" cy="190" r="48" />
        <rect x="30" y="100" width="80" height="180" />
        <rect x="30" y="145" width="28" height="90" />
        <rect x="490" y="100" width="80" height="180" />
        <rect x="542" y="145" width="28" height="90" />
        <path d="M110 160 A40 40 0 0 1 110 220" />
        <path d="M490 160 A40 40 0 0 0 490 220" />
      </g>
      <circle cx="300" cy="190" r="2.5" fill={line} />
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={pts[a]!.x}
          y1={pts[a]!.y}
          x2={pts[b]!.x}
          y2={pts[b]!.y}
          stroke={hot.has(i) ? 'var(--color-signal)' : 'var(--color-paper-faint)'}
          strokeWidth={hot.has(i) ? 2.5 : 1.2}
          opacity={hot.has(i) ? 1 : 0.6}
        />
      ))}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={i === 0 ? 5 : 6.5} fill={i === 0 ? 'var(--color-paper-faint)' : 'var(--color-paper)'} />
      ))}
    </svg>
  );
}

/** Spectre et onde sonore propres au projet. */
function SoundCover({ slug, title, className }: CoverProps) {
  const r = seeded(hash(slug));
  const bars = 48;
  const phase = r() * Math.PI * 2;
  const heights = Array.from({ length: bars }, (_, i) => {
    const env = Math.sin((i / (bars - 1)) * Math.PI);
    return 18 + env * (60 + r() * 150) * (0.55 + 0.45 * Math.abs(Math.sin(i * 0.45 + phase)));
  });
  const peak = heights.indexOf(Math.max(...heights));
  const w = 520 / bars;
  const wave = Array.from({ length: 121 }, (_, i) => {
    const x = 40 + (i / 120) * 520;
    const y = 300 + Math.sin(i * 0.22 + phase) * 16 * Math.sin((i / 120) * Math.PI) + Math.sin(i * 0.61) * 5;
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 600 380" className={className} role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="380" fill="var(--color-ink-2)" />
      <g stroke="var(--color-line)" strokeWidth="1">
        {[70, 130, 190, 250].map((y) => (
          <line key={y} x1="40" y1={y} x2="560" y2={y} strokeDasharray="2 6" />
        ))}
      </g>
      {heights.map((h, i) => {
        const near = Math.abs(i - peak) <= 2;
        return (
          <rect
            key={i}
            x={40 + i * w + w * 0.18}
            y={250 - h}
            width={w * 0.64}
            height={h}
            rx={w * 0.3}
            fill={near ? 'var(--color-signal)' : i % 7 === 0 ? 'var(--color-paper-dim)' : 'var(--color-paper-faint)'}
            opacity={near ? 1 : 0.75}
          />
        );
      })}
      <path d={wave} fill="none" stroke="var(--color-viz-2)" strokeWidth="2" opacity="0.8" />
      <circle cx={40 + peak * w + w / 2} cy={250 - heights[peak]! - 14} r="5" fill="var(--color-signal)" />
    </svg>
  );
}
