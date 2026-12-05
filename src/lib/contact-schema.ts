import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'name').max(80, 'name'),
  email: z.string().trim().max(160, 'email').pipe(z.email('email')),
  subject: z.string().trim().min(2, 'subject').max(120, 'subject'),
  message: z.string().trim().min(10, 'message').max(4000, 'message'),
  /** Champ piège : doit rester vide. */
  website: z.string().max(0).optional().default(''),
  /** Horodatage (ms) de l'affichage du formulaire. */
  startedAt: z.number().int().positive(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactField = 'name' | 'email' | 'subject' | 'message';

export const MIN_FILL_MS = 3000;

/** Échappement HTML (utile si le contenu est réinjecté dans un gabarit). */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);
}
