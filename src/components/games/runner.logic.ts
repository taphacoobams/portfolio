/**
 * Sahel Run — logique pure (sans DOM), testée par Vitest.
 * Monde logique : 800 × 220, sol à y = GROUND.
 */
import { seeded } from '@/lib/utils';

export const WORLD = { width: 800, height: 220 } as const;
export const GROUND = 188;
export const PLAYER_X = 64;
const GRAVITY = 2600;
const JUMP_VELOCITY = -860;
const FAST_FALL = 4200;
const START_SPEED = 380;
const MAX_SPEED = 920;
const ACCEL = 9; // px/s par seconde

export type ObstacleKind = 'rock' | 'cactus' | 'cactus-pair' | 'bird';

export type Obstacle = { kind: ObstacleKind; x: number; y: number; w: number; h: number; phase: number };

export type Player = { y: number; vy: number; ducking: boolean; grounded: boolean };

export type Phase = 'ready' | 'running' | 'paused' | 'over';

export type RunnerState = {
  phase: Phase;
  player: Player;
  obstacles: Obstacle[];
  speed: number;
  distance: number;
  nextSpawn: number;
  time: number;
  rand: () => number;
};

export type Input = { jump: boolean; duck: boolean };

export const PLAYER_SIZE = { w: 30, h: 44, duckW: 44, duckH: 26 } as const;

export function createState(seed = Date.now()): RunnerState {
  return {
    phase: 'ready',
    player: { y: GROUND, vy: 0, ducking: false, grounded: true },
    obstacles: [],
    speed: START_SPEED,
    distance: 0,
    nextSpawn: 520,
    time: 0,
    rand: seeded(seed),
  };
}

export function score(state: RunnerState): number {
  return Math.floor(state.distance / 10);
}

/** Boîte de collision du joueur (y = pieds). */
export function playerBox(p: Player) {
  const w = p.ducking && p.grounded ? PLAYER_SIZE.duckW : PLAYER_SIZE.w;
  const h = p.ducking && p.grounded ? PLAYER_SIZE.duckH : PLAYER_SIZE.h;
  return { x: PLAYER_X, y: p.y - h, w, h };
}

/** Collision AABB avec une marge de tolérance (le jeu pardonne les frôlements). */
export function collides(a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }, inset = 4): boolean {
  return a.x + inset < b.x + b.w - inset && a.x + a.w - inset > b.x + inset && a.y + inset < b.y + b.h - inset && a.y + a.h - inset > b.y + inset;
}

export function makeObstacle(kind: ObstacleKind, x: number, rand: () => number): Obstacle {
  switch (kind) {
    case 'rock':
      return { kind, x, y: GROUND - 22, w: 26, h: 22, phase: 0 };
    case 'cactus':
      return { kind, x, y: GROUND - 46, w: 18, h: 46, phase: 0 };
    case 'cactus-pair':
      return { kind, x, y: GROUND - 40, w: 40, h: 40, phase: 0 };
    case 'bird': {
      // Bas : il faut sauter. Moyen : il faut se baisser. Haut : passe au-dessus.
      const levels = [GROUND - 30, GROUND - 56, GROUND - 92];
      const y = levels[Math.floor(rand() * levels.length)]! - 22;
      return { kind, x, y, w: 40, h: 22, phase: rand() * Math.PI * 2 };
    }
  }
}

function pickKind(state: RunnerState): ObstacleKind {
  const r = state.rand();
  const birdsAllowed = score(state) > 250;
  if (birdsAllowed && r < 0.25) return 'bird';
  if (r < 0.55) return 'cactus';
  if (r < 0.8) return 'rock';
  return 'cactus-pair';
}

/** Écart minimal entre obstacles : grandit avec la vitesse pour rester sautable. */
export function minGap(speed: number): number {
  return speed * 0.62 + 140;
}

export function start(state: RunnerState): RunnerState {
  if (state.phase === 'running') return state;
  if (state.phase === 'over') return { ...createState(Math.floor(state.rand() * 1e9)), phase: 'running' };
  return { ...state, phase: 'running' };
}

export function togglePause(state: RunnerState): RunnerState {
  if (state.phase === 'running') return { ...state, phase: 'paused' };
  if (state.phase === 'paused') return { ...state, phase: 'running' };
  return state;
}

/** Avance la simulation de `dt` secondes. Mute et renvoie l'état (boucle de jeu chaude). */
export function step(state: RunnerState, dt: number, input: Input): RunnerState {
  if (state.phase !== 'running') return state;
  const p = state.player;

  // Joueur
  if (input.jump && p.grounded) {
    p.vy = JUMP_VELOCITY;
    p.grounded = false;
  }
  p.ducking = input.duck;
  p.vy += (input.duck && !p.grounded ? FAST_FALL : GRAVITY) * dt;
  p.y += p.vy * dt;
  if (p.y >= GROUND) {
    p.y = GROUND;
    p.vy = 0;
    p.grounded = true;
  }

  // Monde
  state.time += dt;
  state.speed = Math.min(MAX_SPEED, state.speed + ACCEL * dt);
  const dx = state.speed * dt;
  state.distance += dx;
  for (const o of state.obstacles) {
    o.x -= o.kind === 'bird' ? dx * 1.08 : dx;
    o.phase += dt * 10;
  }
  state.obstacles = state.obstacles.filter((o) => o.x + o.w > -20);

  state.nextSpawn -= dx;
  if (state.nextSpawn <= 0) {
    state.obstacles.push(makeObstacle(pickKind(state), WORLD.width + 20, state.rand));
    state.nextSpawn = minGap(state.speed) + state.rand() * 380;
  }

  // Collisions
  const box = playerBox(p);
  if (state.obstacles.some((o) => collides(box, o))) state.phase = 'over';
  return state;
}
