'use client';

import { useSyncExternalStore } from 'react';

const PREFIX = 'ms-portfolio:best:';

export function readBest(game: string): number | null {
  try {
    const raw = window.localStorage.getItem(PREFIX + game);
    if (raw == null) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

/** Enregistre si meilleur. `lowerIsBetter` pour les chronos. Renvoie true si record. */
export function saveBest(game: string, score: number, lowerIsBetter = false): boolean {
  const prev = readBest(game);
  const better = prev == null || (lowerIsBetter ? score < prev : score > prev);
  if (better) {
    try {
      window.localStorage.setItem(PREFIX + game, String(score));
      window.dispatchEvent(new Event('ms-best-change'));
    } catch {
      /* stockage indisponible (navigation privée) : on ignore */
    }
  }
  return better;
}

const EVENT = 'ms-best-change';

function subscribe(cb: () => void) {
  window.addEventListener('storage', cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener('storage', cb);
    window.removeEventListener(EVENT, cb);
  };
}

/** Record local, réactif (useSyncExternalStore), null côté serveur. */
export function useBest(game: string): number | null {
  return useSyncExternalStore(subscribe, () => readBest(game), () => null);
}

