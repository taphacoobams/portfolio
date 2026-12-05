import { describe, expect, it } from 'vitest';
import { collides, createState, GROUND, makeObstacle, minGap, PLAYER_X, score, start, step, togglePause } from '@/components/games/runner.logic';

const idle = { jump: false, duck: false };

describe('Sahel Run', () => {
  it('ne bouge pas avant le départ', () => {
    const s = createState(1);
    step(s, 0.1, idle);
    expect(s.distance).toBe(0);
  });

  it('saute puis retombe au sol', () => {
    const s = start(createState(1));
    s.nextSpawn = 1e9;
    step(s, 0.016, { jump: true, duck: false });
    expect(s.player.grounded).toBe(false);
    for (let i = 0; i < 200; i++) step(s, 0.016, idle);
    expect(s.player.y).toBe(GROUND);
    expect(s.player.grounded).toBe(true);
  });

  it('accélère et augmente le score', () => {
    const s = start(createState(1));
    s.nextSpawn = 1e9;
    const v0 = s.speed;
    for (let i = 0; i < 300; i++) step(s, 0.016, idle);
    expect(s.speed).toBeGreaterThan(v0);
    expect(score(s)).toBeGreaterThan(0);
  });

  it('perd en heurtant un cactus au sol', () => {
    const s = start(createState(1));
    s.nextSpawn = 1e9;
    s.obstacles.push(makeObstacle('cactus', PLAYER_X + 10, () => 0));
    step(s, 0.001, idle);
    expect(s.phase).toBe('over');
  });

  it('évite un oiseau à mi-hauteur en se baissant', () => {
    const s = start(createState(1));
    s.nextSpawn = 1e9;
    const bird = makeObstacle('bird', PLAYER_X, () => 0.5); // niveau moyen
    s.obstacles.push(bird);
    step(s, 0.001, { jump: false, duck: true });
    expect(s.phase).toBe('running');
  });

  it('pause et reprise', () => {
    const s = start(createState(1));
    const p = togglePause(s);
    expect(p.phase).toBe('paused');
    expect(togglePause(p).phase).toBe('running');
  });

  it('écart minimal croissant avec la vitesse', () => {
    expect(minGap(900)).toBeGreaterThan(minGap(400));
  });

  it('collision AABB avec tolérance', () => {
    expect(collides({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 }, 0)).toBe(true);
    expect(collides({ x: 0, y: 0, w: 10, h: 10 }, { x: 8, y: 8, w: 10, h: 10 }, 4)).toBe(false);
  });
});
