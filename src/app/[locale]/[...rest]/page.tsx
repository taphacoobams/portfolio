import { notFound } from 'next/navigation';

/** Toute URL inconnue sous /fr ou /en affiche la 404 localisée. */
export default function CatchAll() {
  notFound();
}
