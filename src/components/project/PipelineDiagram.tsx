import type { ArchitectureNode } from '@/types/content';

/** Diagramme d'architecture en colonnes (couches), SVG statique et accessible. */
export function PipelineDiagram({ nodes, edges, title }: { nodes: ArchitectureNode[]; edges: [string, string][]; title: string }) {
  const layers = Math.max(...nodes.map((n) => n.layer)) + 1;
  const colW = 220;
  const rowH = 76;
  const byLayer = Array.from({ length: layers }, (_, l) => nodes.filter((n) => n.layer === l));
  const rows = Math.max(...byLayer.map((l) => l.length));
  const width = layers * colW;
  const height = rows * rowH + 20;
  const pos = new Map<string, { x: number; y: number }>();
  byLayer.forEach((list, l) =>
    list.forEach((n, i) => {
      const offset = ((rows - list.length) * rowH) / 2;
      pos.set(n.id, { x: l * colW + 10, y: offset + i * rowH + 20 });
    }),
  );
  const boxW = 180;
  const boxH = 44;

  return (
    <div className="scroll-x">
      <svg viewBox={`0 0 ${width} ${height}`} className="min-w-[640px] w-full" role="img" aria-label={title}>
        <title>{title}</title>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" fill="var(--color-paper-faint)" />
          </marker>
        </defs>
        {edges.map(([a, b]) => {
          const p = pos.get(a);
          const q = pos.get(b);
          if (!p || !q) return null;
          const x1 = p.x + boxW;
          const y1 = p.y + boxH / 2;
          const x2 = q.x;
          const y2 = q.y + boxH / 2;
          const same = x2 <= x1;
          const d = same ? `M${p.x + boxW / 2} ${p.y + boxH} L${q.x + boxW / 2} ${q.y}` : `M${x1} ${y1} C${x1 + 30} ${y1}, ${x2 - 30} ${y2}, ${x2 - 2} ${y2}`;
          return <path key={`${a}-${b}`} d={d} fill="none" stroke="var(--color-paper-faint)" strokeWidth="1.5" markerEnd="url(#arrow)" />;
        })}
        {nodes.map((n) => {
          const p = pos.get(n.id)!;
          const last = n.layer === layers - 1;
          return (
            <g key={n.id}>
              <rect x={p.x} y={p.y} width={boxW} height={boxH} rx="8" fill={last ? 'var(--color-signal)' : 'var(--color-ink-3)'} stroke="var(--color-line)" />
              <text x={p.x + boxW / 2} y={p.y + boxH / 2 + 5} textAnchor="middle" fontSize="13" fill={last ? 'var(--color-signal-ink)' : 'var(--color-paper)'} fontFamily="var(--font-sans)">
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
