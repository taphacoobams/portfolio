import { describe, expect, it } from 'vitest';
import en from '../../messages/en.json';
import fr from '../../messages/fr.json';
import { contactSchema } from '@/lib/contact-schema';
import { certifications, experiences, education, profile } from '@/content/profile';
import { passions } from '@/content/passions';
import { getProject, projects } from '@/content/projects';

function keys(obj: unknown, prefix = ''): string[] {
  if (obj && typeof obj === 'object' && !Array.isArray(obj)) return Object.entries(obj).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
  return [prefix];
}

describe('i18n', () => {
  it('fr et en ont exactement les mêmes clés', () => {
    expect(keys(en).sort()).toEqual(keys(fr).sort());
  });
  it('aucune valeur vide', () => {
    const empty = (o: unknown): boolean => (typeof o === 'string' ? o.trim() === '' : Object.values(o as object).some(empty));
    expect(empty(fr)).toBe(false);
    expect(empty(en)).toBe(false);
  });
});

describe('contenu', () => {
  it('slugs uniques', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });
  it('chaque projet a ses textes dans les deux langues', () => {
    for (const p of projects) {
      expect(p.summary.fr && p.summary.en, p.slug).toBeTruthy();
      expect(p.role.fr && p.role.en, p.slug).toBeTruthy();
    }
  });
  it('un lien vers un dépôt privé pointe uniquement vers mon compte GitHub', () => {
    for (const p of projects) if (p.repoPrivate && p.repo) expect(p.repo, p.slug).toMatch(/^https:\/\/github\.com\/taphacoobams\/[\w.-]+$/);
  });
  it('projets football, sport et musique : dépôt réel, aucun statut ni résultat inventé', () => {
    const expected = ['football-intelligence', 'matchvision', 'scoutai', 'soundpulse', 'musicmatch-ai'];
    for (const slug of expected) {
      const p = getProject(slug);
      expect(p, slug).toBeDefined();
      expect(p!.repo).toBe(`https://github.com/taphacoobams/${slug}`);
      expect(p!.repoPrivate).toBe(true);
      expect(p!.status).toBeUndefined();
      expect(p!.results ?? []).toHaveLength(0);
      expect(p!.demo).toBeUndefined();
      expect(p!.image).toBeUndefined();
    }
  });
  it('chaque résultat chiffré a une source', () => {
    for (const p of projects) for (const r of p.results ?? []) expect(r.source, p.slug).not.toBe('');
  });
  it('dates du CV respectées', () => {
    expect(experiences.find((e) => e.id === 'cap4lab')?.period.fr).toBe('Octobre 2023 – Septembre 2025');
    expect(experiences.find((e) => e.id === 'socabeg')?.period.fr).toBe('Avril 2026 – Juillet 2026');
    expect(education.map((e) => e.degree)).toEqual(['Master Intelligence Artificielle et Big Data', 'Master Full Lifecycle API Management', 'Bachelor DevOps CDA Full Stack']);
  });
});

describe('formulaire de contact', () => {
  const base = { name: 'Awa', email: 'awa@example.com', subject: 'Alternance', message: 'Bonjour, parlons data.', website: '', startedAt: 1 };
  it('accepte un message valide', () => expect(contactSchema.safeParse(base).success).toBe(true));
  it('refuse un email invalide', () => expect(contactSchema.safeParse({ ...base, email: 'nope' }).success).toBe(false));
  it('refuse un message trop court', () => expect(contactSchema.safeParse({ ...base, message: 'court' }).success).toBe(false));
  it('refuse le champ piège rempli', () => expect(contactSchema.safeParse({ ...base, website: 'http://spam' }).success).toBe(false));
});

describe('langues, soft skills, centres d’intérêt, certifications', () => {
  it('reprend exactement le CV', () => {
    expect(profile.languages.map((l) => `${l.name.fr} ${l.level}`)).toEqual(['Français C2', 'Anglais B2']);
    expect(profile.softSkills.map((s) => s.fr)).toEqual(['Curiosité', 'Esprit d’équipe', 'Autonomie']);
    expect(profile.interests).toHaveLength(5);
  });
  it('chaque niveau de langue a un libellé traduit', () => {
    for (const l of profile.languages) {
      expect((fr.beyond.levels as Record<string, string>)[l.level]).toBeTruthy();
      expect((en.beyond.levels as Record<string, string>)[l.level]).toBeTruthy();
    }
  });
  it('les certifications sont complètes et datées', () => {
    for (const c of certifications) {
      expect(c.name && c.issuer).toBeTruthy();
      expect(c.date).toMatch(/^\d{4}-\d{2}$/);
      if (c.url) expect(c.url).toMatch(/^https:\/\//);
    }
  });
});

describe('passions', () => {
  it('cinq catégories, textes dans les deux langues', () => {
    expect(passions.map((p) => p.id)).toEqual(['football', 'music', 'film', 'tech', 'learning']);
    for (const p of passions) {
      expect(p.title.fr && p.title.en, p.id).toBeTruthy();
      for (const i of p.items) expect(i.fr && i.en, p.id).toBeTruthy();
    }
  });
  it('les projets liés existent', () => {
    for (const p of passions) for (const slug of p.projects ?? []) expect(getProject(slug), slug).toBeDefined();
  });
});
