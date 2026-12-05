'use client';

import { ArrowDown, ArrowUp, Pause, Play, RotateCcw } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GAME_KEY } from '@/content/interactive';
import { saveBest, useBest } from '@/lib/scores';
import { createState, GROUND, PLAYER_X, playerBox, score, start, step, togglePause, WORLD, type Phase, type RunnerState } from './runner.logic';

function token(name: string, fallback: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

export default function SahelRun() {
  const t = useTranslations('games');
  const tc = useTranslations('common');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<RunnerState>(createState());
  const input = useRef({ jump: false, duck: false });
  const [phase, setPhase] = useState<Phase>('ready');
  const [current, setCurrent] = useState(0);
  const best = useBest(GAME_KEY);
  const [record, setRecord] = useState(false);

  const sync = useCallback(() => {
    const s = stateRef.current;
    setPhase(s.phase);
    setCurrent(score(s));
  }, []);

  const begin = useCallback(() => {
    stateRef.current = start(stateRef.current);
    setRecord(false);
    sync();
  }, [sync]);

  const pause = useCallback(() => {
    stateRef.current = togglePause(stateRef.current);
    sync();
  }, [sync]);

  // Boucle de rendu
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const c = {
      ink: token('--color-ink-2', '#15171a'),
      line: token('--color-line', '#2b2f34'),
      paper: token('--color-paper', '#ece8df'),
      dim: token('--color-paper-faint', '#6f6c66'),
      signal: token('--color-signal', '#ff6a3d'),
      sun: token('--color-viz-3', '#f2c14e'),
      green: token('--color-viz-2', '#7fd1c7'),
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round((w * WORLD.height) / WORLD.width * dpr);
      ctx.setTransform((canvas.width / WORLD.width), 0, 0, canvas.height / WORLD.height, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const dunes = (offset: number, y: number, amp: number, color: string, factor: number) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, WORLD.height);
      for (let x = 0; x <= WORLD.width; x += 16) ctx.lineTo(x, y + Math.sin((x + offset * factor) / 90) * amp + Math.sin((x + offset * factor) / 37) * amp * 0.3);
      ctx.lineTo(WORLD.width, WORLD.height);
      ctx.fill();
    };

    let raf = 0;
    let last = performance.now();
    let lastShown = -1;

    const draw = (s: RunnerState) => {
      ctx.fillStyle = c.ink;
      ctx.fillRect(0, 0, WORLD.width, WORLD.height);
      // Soleil couchant + dunes en parallaxe
      ctx.fillStyle = c.sun;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.arc(640, 86, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.5;
      dunes(s.distance, 150, 10, c.line, 0.15);
      ctx.globalAlpha = 1;
      dunes(s.distance, 170, 6, c.line, 0.35);
      // Sol
      ctx.strokeStyle = c.dim;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, GROUND + 1);
      ctx.lineTo(WORLD.width, GROUND + 1);
      ctx.stroke();
      ctx.fillStyle = c.dim;
      for (let i = 0; i < 26; i++) {
        const x = (((i * 97 - s.distance) % WORLD.width) + WORLD.width) % WORLD.width;
        ctx.fillRect(x, GROUND + 7 + (i % 3) * 5, 3 + (i % 4), 2);
      }

      // Obstacles
      for (const o of s.obstacles) {
        if (o.kind === 'bird') {
          const flap = Math.sin(o.phase) * 8;
          ctx.strokeStyle = c.paper;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(o.x, o.y + 10 - flap);
          ctx.lineTo(o.x + o.w / 2, o.y + 12);
          ctx.lineTo(o.x + o.w, o.y + 10 - flap);
          ctx.stroke();
          ctx.fillStyle = c.paper;
          ctx.fillRect(o.x + o.w / 2 - 4, o.y + 9, 8, 6);
        } else if (o.kind === 'rock') {
          ctx.fillStyle = c.dim;
          ctx.beginPath();
          ctx.moveTo(o.x, o.y + o.h);
          ctx.lineTo(o.x + 5, o.y + 6);
          ctx.lineTo(o.x + 14, o.y);
          ctx.lineTo(o.x + o.w, o.y + 9);
          ctx.lineTo(o.x + o.w, o.y + o.h);
          ctx.fill();
        } else {
          ctx.fillStyle = c.green;
          const cactus = (x: number, h: number) => {
            ctx.fillRect(x + 6, GROUND - h, 7, h);
            ctx.fillRect(x, GROUND - h * 0.62, 5, 4);
            ctx.fillRect(x, GROUND - h * 0.62 - 12, 4, 12);
            ctx.fillRect(x + 13, GROUND - h * 0.45, 5, 4);
            ctx.fillRect(x + 14, GROUND - h * 0.45 - 10, 4, 10);
          };
          if (o.kind === 'cactus') cactus(o.x, o.h);
          else {
            cactus(o.x, o.h);
            cactus(o.x + 20, o.h - 10);
          }
        }
      }

      // Coureur (silhouette géométrique originale)
      const p = s.player;
      const box = playerBox(p);
      const legPhase = p.grounded && s.phase === 'running' ? Math.sin(s.time * 22) : 0;
      ctx.fillStyle = c.paper;
      if (p.ducking && p.grounded) {
        ctx.fillRect(box.x, box.y + 6, box.w - 10, box.h - 12);
        ctx.beginPath();
        ctx.arc(box.x + box.w - 8, box.y + 10, 8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(PLAYER_X + 15, box.y + 8, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(PLAYER_X + 9, box.y + 17, 12, 16);
        ctx.fillStyle = c.signal;
        ctx.fillRect(PLAYER_X + 5, box.y + 18, 5, 12); // sac à dos
        ctx.fillStyle = c.paper;
      }
      ctx.strokeStyle = c.paper;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      const hipX = p.ducking && p.grounded ? box.x + 8 : PLAYER_X + 15;
      const hipY = p.ducking && p.grounded ? box.y + box.h - 6 : box.y + 33;
      ctx.moveTo(hipX, hipY);
      ctx.lineTo(hipX - 6 + legPhase * 6, p.y - 1);
      ctx.moveTo(hipX, hipY);
      ctx.lineTo(hipX + 6 - legPhase * 6, p.y - 1);
      ctx.stroke();

      // Score
      ctx.fillStyle = c.paper;
      ctx.font = '600 16px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(String(score(s)).padStart(5, '0'), WORLD.width - 16, 28);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const s = stateRef.current;
      const before = s.phase;
      step(s, dt, input.current);
      input.current.jump = false;
      draw(s);
      const sc = score(s);
      if (sc !== lastShown && sc % 5 === 0) {
        lastShown = sc;
        setCurrent(sc);
      }
      if (before === 'running' && s.phase === 'over') {
        const final = score(s);
        setCurrent(final);
        setPhase('over');
        const isRecord = saveBest(GAME_KEY, final);
        setRecord(isRecord);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const onVisibility = () => {
      if (document.hidden && stateRef.current.phase === 'running') {
        stateRef.current = togglePause(stateRef.current);
        setPhase('paused');
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Clavier
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const s = stateRef.current;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        if (!canvasRef.current || canvasRef.current.getBoundingClientRect().bottom < 0) return;
        e.preventDefault();
        if (s.phase === 'running') input.current.jump = true;
        else if (s.phase !== 'paused') begin();
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        if (s.phase === 'running') {
          e.preventDefault();
          input.current.duck = true;
        }
      } else if (e.code === 'KeyP' || e.code === 'Escape') {
        if (s.phase === 'running' || s.phase === 'paused') pause();
      }
    };
    const up = (e: KeyboardEvent) => {
      if (e.code === 'ArrowDown' || e.code === 'KeyS') input.current.duck = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [begin, pause]);

  // Tactile : moitié haute = saut, moitié basse = se baisser
  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    if (s.phase !== 'running') {
      if (s.phase !== 'paused') begin();
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.clientY - rect.top > rect.height * 0.6) input.current.duck = true;
    else input.current.jump = true;
  };
  const release = () => {
    input.current.duck = false;
  };

  const hold = (key: 'jump' | 'duck', value: boolean) => {
    if (stateRef.current.phase !== 'running') {
      if (value && stateRef.current.phase !== 'paused') begin();
      return;
    }
    if (key === 'jump') input.current.jump = value;
    else input.current.duck = value;
  };

  return (
    <div className="panel overflow-hidden">
      <div className="relative">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={t('canvasLabel')}
          className="block aspect-[800/220] w-full touch-none select-none"
          onPointerDown={onPointerDown}
          onPointerUp={release}
          onPointerCancel={release}
          onPointerLeave={release}
        />
        {phase !== 'running' ? (
          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-ink/55 text-center">
            <div>
              <p className="display text-[length:var(--step-2)]">
                {phase === 'over' ? t('gameOver') : phase === 'paused' ? t('paused') : t('ready')}
              </p>
              {phase === 'over' && record ? <p className="text-signal mt-2">★ {current}</p> : null}
            </div>
          </div>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line p-4">
        <p className="text-[0.95rem]" aria-live="polite">
          <span className="text-dim">{tc('score')}</span> <span className="mono">{current}</span>
          <span className="text-paper-faint mx-3" aria-hidden>
            /
          </span>
          <span className="text-dim">{best == null ? t('noBest') : t('best', { score: best })}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-ghost btn-sm md:hidden"
            onPointerDown={() => hold('jump', true)}
            aria-label={t('jump')}
          >
            <ArrowUp size={16} aria-hidden />
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm md:hidden"
            onPointerDown={() => hold('duck', true)}
            onPointerUp={() => hold('duck', false)}
            onPointerLeave={() => hold('duck', false)}
            aria-label={t('duck')}
          >
            <ArrowDown size={16} aria-hidden />
          </button>
          {phase === 'running' || phase === 'paused' ? (
            <button type="button" className="btn btn-ghost btn-sm" onClick={pause}>
              {phase === 'paused' ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
              {phase === 'paused' ? tc('resume') : tc('pause')}
            </button>
          ) : null}
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              stateRef.current = createState();
              begin();
            }}
          >
            <RotateCcw size={16} aria-hidden />
            {phase === 'ready' ? tc('start') : tc('restart')}
          </button>
        </div>
      </div>
      <p className="text-dim border-t border-line p-4 text-[length:var(--step--1)]">{t('help')}</p>
    </div>
  );
}
