import { cx as cn } from '@/lib/utils';

/** Tracé du symbole MS (généré depuis docs/brand/LOGO.md, voir public/brand/). Lettres en couleur courante, nœud en vermillon. */
export const LETTERS =
  'M45 208L45 56A15 15 0 0 0 15 56L15 208A15 15 0 0 0 45 208ZM17.01 63.5L48.01 117.19A15 15 0 0 0 73.99 102.19L42.99 48.5A15 15 0 0 0 17.01 63.5ZM149 208L149 56A15 15 0 0 0 119 56L119 208A15 15 0 0 0 149 208ZM121.01 48.5L90.01 102.19A15 15 0 0 0 115.99 117.19L146.99 63.5A15 15 0 0 0 121.01 48.5ZM266 41L224 41A15 15 0 0 0 224 71L266 71A15 15 0 0 0 266 41ZM224 41A53 53 0 0 0 224 147L224 117A23 23 0 0 1 224 71ZM224 147L228 147A15 15 0 0 0 228 117L224 117A15 15 0 0 0 224 147ZM228 223A53 53 0 0 0 228 117L228 147A23 23 0 0 1 228 193ZM228 193L186 193A15 15 0 0 0 186 223L228 223A15 15 0 0 0 228 193Z';

export const NODE = { cx: 82, cy: 146.07, r: 19 };
export const MARK_WIDTH = 296;

export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 296 256" className={cn('h-auto', className)} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title} focusable="false">
      <path fill="currentColor" d={LETTERS} />
      <circle fill="var(--color-signal)" cx="82" cy="146.07" r="19" />
    </svg>
  );
}
