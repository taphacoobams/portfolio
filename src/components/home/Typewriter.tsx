'use client';

import { useEffect, useState } from 'react';

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1600;
const GAP_MS = 350;

/**
 * Intitulés qui s'écrivent, s'effacent, puis laissent place au suivant.
 * Rendu serveur : le premier intitulé complet (visible sans JavaScript).
 * Mouvement réduit : l'intitulé change sans effet de frappe.
 */
export function Typewriter({ words, className }: { words: string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? '');
  const [deleting, setDeleting] = useState(true);

  useEffect(() => {
    if (!words.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const word = words[index % words.length]!;
    let timer: number;

    if (reduce) {
      timer = window.setTimeout(() => {
        const next = (index + 1) % words.length;
        setIndex(next);
        setText(words[next]!);
      }, 2600);
    } else if (!deleting && text.length < word.length) {
      timer = window.setTimeout(() => setText(word.slice(0, text.length + 1)), TYPE_MS);
    } else if (!deleting) {
      timer = window.setTimeout(() => setDeleting(true), HOLD_MS);
    } else if (text.length > 0) {
      timer = window.setTimeout(() => setText(word.slice(0, text.length - 1)), text.length === word.length ? HOLD_MS : DELETE_MS);
    } else {
      timer = window.setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      }, GAP_MS);
    }
    return () => window.clearTimeout(timer);
  }, [words, index, text, deleting]);

  return (
    <span className={className}>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden>
        {text}
        <span className="caret ml-0.5 inline-block w-[0.08em] translate-y-[0.1em] bg-signal" style={{ height: '1em' }} />
      </span>
    </span>
  );
}
