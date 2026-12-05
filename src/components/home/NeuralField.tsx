'use client';

import { useEffect, useRef } from 'react';
import { seeded } from '@/lib/utils';

type Node = { x: number; y: number; layer: number; glow: number };
type Edge = { a: number; b: number };
type Packet = { edge: number; t: number; speed: number; color: string };

const LAYERS = [4, 6, 7, 6, 3];

function cssVar(name: string, fallback: string) {
  if (typeof window === 'undefined') return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

/**
 * Signature du hero : un réseau de neurones où des paquets de données
 * circulent des sources (gauche) vers le produit (droite).
 * Canvas 2D, pause hors écran / onglet masqué, image fixe si mouvement réduit.
 */
export function NeuralField({ label, onLayerPulse }: { label: string; onLayerPulse?: (layer: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pulseRef = useRef(onLayerPulse);
  useEffect(() => {
    pulseRef.current = onLayerPulse;
  }, [onLayerPulse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors = {
      line: cssVar('--color-line', '#2b2f34'),
      node: cssVar('--color-paper-faint', '#6f6c66'),
      paper: cssVar('--color-paper', '#ece8df'),
      packets: [cssVar('--color-viz-1', '#ff6a3d'), cssVar('--color-viz-2', '#7fd1c7'), cssVar('--color-viz-3', '#f2c14e')],
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rand = seeded(7);

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let edges: Edge[] = [];
    let outgoing: number[][] = [];
    const packets: Packet[] = [];
    const pointer = { x: -9999, y: -9999 };
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let spawnClock = 0;

    function build() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const r = seeded(11);
      nodes = [];
      LAYERS.forEach((count, layer) => {
        const x = (width * (layer + 0.5)) / LAYERS.length;
        for (let i = 0; i < count; i++) {
          const y = (height * (i + 0.5)) / count + (r() - 0.5) * (height / count) * 0.5;
          nodes.push({ x: x + (r() - 0.5) * 24, y, layer, glow: 0 });
        }
      });
      edges = [];
      outgoing = nodes.map(() => []);
      nodes.forEach((n, i) => {
        if (n.layer === LAYERS.length - 1) return;
        const next = nodes.map((m, j) => ({ m, j })).filter(({ m }) => m.layer === n.layer + 1);
        // Chaque nœud se relie à ses 2-3 voisins les plus proches de la couche suivante.
        next.sort((a, b) => Math.abs(a.m.y - n.y) - Math.abs(b.m.y - n.y));
        const k = 2 + Math.round(r());
        for (const { j } of next.slice(0, k)) {
          outgoing[i]!.push(edges.length);
          edges.push({ a: i, b: j });
        }
      });
    }

    function spawn() {
      const sources = nodes.map((n, i) => ({ n, i })).filter(({ n }) => n.layer === 0);
      const src = sources[Math.floor(rand() * sources.length)];
      if (!src) return;
      const options = outgoing[src.i]!;
      const edge = options[Math.floor(rand() * options.length)];
      if (edge == null) return;
      packets.push({ edge, t: 0, speed: 0.5 + rand() * 0.5, color: colors.packets[Math.floor(rand() * colors.packets.length)]! });
    }

    function draw(dt: number) {
      ctx!.clearRect(0, 0, width, height);

      // Liens
      ctx!.lineWidth = 1;
      ctx!.strokeStyle = colors.line;
      ctx!.beginPath();
      for (const e of edges) {
        const a = nodes[e.a]!;
        const b = nodes[e.b]!;
        ctx!.moveTo(a.x, a.y);
        ctx!.lineTo(b.x, b.y);
      }
      ctx!.stroke();

      // Paquets
      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i]!;
        p.t += dt * p.speed * 1.4;
        const e = edges[p.edge]!;
        if (p.t >= 1) {
          const target = nodes[e.b]!;
          target.glow = 1;
          pulseRef.current?.(target.layer);
          const options = outgoing[e.b]!;
          if (options.length) {
            p.edge = options[Math.floor(rand() * options.length)]!;
            p.t = 0;
          } else {
            packets.splice(i, 1);
          }
          continue;
        }
        const a = nodes[e.a]!;
        const b = nodes[e.b]!;
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        // Traînée
        const tx = a.x + (b.x - a.x) * Math.max(0, p.t - 0.18);
        const ty = a.y + (b.y - a.y) * Math.max(0, p.t - 0.18);
        ctx!.strokeStyle = p.color;
        ctx!.globalAlpha = 0.55;
        ctx!.lineWidth = 2;
        ctx!.beginPath();
        ctx!.moveTo(tx, ty);
        ctx!.lineTo(x, y);
        ctx!.stroke();
        ctx!.globalAlpha = 1;
        ctx!.fillStyle = p.color;
        ctx!.beginPath();
        ctx!.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Nœuds
      for (const n of nodes) {
        const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        const near = Math.max(0, 1 - d / 140);
        n.glow = Math.max(n.glow - dt * 1.6, near);
        const radius = 3.2 + n.glow * 3.5 + (n.layer === LAYERS.length - 1 ? 2 : 0);
        ctx!.fillStyle = n.glow > 0.05 ? colors.paper : colors.node;
        ctx!.globalAlpha = 0.55 + n.glow * 0.45;
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.globalAlpha = 1;
      }
    }

    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      spawnClock += dt;
      if (spawnClock > 0.22 && packets.length < 40) {
        spawn();
        spawnClock = 0;
      }
      draw(dt);
      raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
    }

    function start() {
      if (raf || reduce) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    build();
    if (reduce) {
      // Image fixe : quelques paquets figés pour suggérer le flux.
      for (let i = 0; i < 18; i++) {
        spawn();
        const p = packets[packets.length - 1];
        if (p) p.t = rand() * 0.9;
      }
      draw(0);
    } else {
      for (let i = 0; i < 10; i++) spawn();
      start();
    }

    const ro = new ResizeObserver(() => {
      build();
      packets.length = 0;
      if (reduce) draw(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) start();
    });
    io.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden) start();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} role="img" aria-label={label} className="block h-full w-full" />;
}
