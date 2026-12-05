import { seeded } from '@/lib/utils';

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * Couverture générée pour les projets sans capture d'écran publique :
 * un graphe de flux propre à chaque projet. Pas une fausse capture.
 */
export function ProjectCover({ slug, title, className }: { slug: string; title: string; className?: string }) {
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
