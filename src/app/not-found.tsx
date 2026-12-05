import Link from 'next/link';

/** Filet de sécurité hors segment de langue (le proxy préfixe normalement toutes les routes). */
export default function GlobalNotFound() {
  return (
    <html lang="fr">
      <body className="grid min-h-dvh place-items-center bg-ink text-paper">
        <main className="container-x py-24">
          <h1 className="display text-[length:var(--step-4)]">404</h1>
          <p className="text-dim mt-4">Page introuvable · Page not found</p>
          <Link className="btn btn-primary mt-8" href="/fr">
            Accueil
          </Link>
        </main>
      </body>
    </html>
  );
}
