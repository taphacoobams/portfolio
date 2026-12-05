import { expect, test, type Page } from '@playwright/test';

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/api\.github\.com|Failed to load resource/.test(m.text())) errors.push(m.text());
  });
  return errors;
}

test.beforeEach(async ({ page }) => {
  // Pas d'intro pendant les tests.
  await page.addInitScript(() => sessionStorage.setItem('ms-intro-seen', '1'));
});

test('la racine redirige vers /fr et la page se charge sans erreur', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/');
  await expect(page).toHaveURL(/\/fr$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Moustapha');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await page.mouse.wheel(0, 4000);
  await page.waitForTimeout(500);
  expect(errors).toEqual([]);
});

test('aucun débordement horizontal', async ({ page }) => {
  for (const path of ['/fr', '/en', '/en/projects', '/fr/projects/burnoutcheck', '/fr/projects/socabeg', '/fr/projects/matchvision']) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, path).toBeLessThanOrEqual(1);
  }
});

test('changement de langue conserve la page', async ({ page, isMobile }) => {
  await page.goto('/fr/projects/burnoutcheck');
  const switcher = page.getByRole('button', { name: 'English version' });
  if (isMobile) {
    await page.getByRole('button', { name: 'Menu' }).click();
    await page.locator('#mobile-menu').getByRole('button', { name: 'English version' }).click();
  } else await switcher.click();
  await expect(page).toHaveURL(/\/en\/projects\/burnoutcheck$/);
  await expect(page.getByText('Model comparison')).toBeVisible();
});

test('filtres de projets', async ({ page }) => {
  await page.goto('/fr/projects');
  await page.getByRole('button', { name: 'Projets clients' }).click();
  await expect(page.getByRole('button', { name: 'Projets clients' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('heading', { name: 'BurnoutCheck' })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'SOCABEG' })).toBeVisible();
  await page.getByRole('button', { name: 'Data Science' }).click();
  await expect(page.getByRole('heading', { name: 'BurnoutCheck' })).toBeVisible();
});

test('formulaire de contact : validation', async ({ page }) => {
  await page.goto('/fr#contact');
  await page.getByRole('button', { name: 'Envoyer le message' }).click();
  await expect(page.getByText('Indiquez votre nom')).toBeVisible();
  await expect(page.getByText('Indiquez une adresse email valide.')).toBeVisible();
  await expect(page.getByLabel('Nom')).toHaveAttribute('aria-invalid', 'true');
});

test('formulaire de contact : sans EmailJS configuré, propose l’email direct', async ({ page }) => {
  await page.goto('/fr#contact');
  await page.waitForTimeout(3200);
  await page.getByLabel('Nom').fill('Awa Diop');
  await page.getByLabel('Email').fill('awa@example.com');
  await page.getByLabel('Sujet').fill('Alternance');
  await page.getByLabel('Message').fill('Bonjour, parlons de data et d’IA.');
  await page.getByRole('button', { name: 'Envoyer le message' }).click();
  await expect(page.getByRole('alert').filter({ hasText: /moustaphasamb719@gmail\.com|bien parti/ })).toBeVisible();
});

test('le jeu se lance, le score monte, puis on perd', async ({ page }) => {
  await page.goto('/fr#games');
  await page.getByRole('button', { name: 'Lancer le jeu' }).click();
  const canvas = page.getByRole('img', { name: /Sahel Run/ });
  await expect(canvas).toBeVisible();
  await page.getByRole('button', { name: 'Commencer' }).click();
  await page.waitForTimeout(1500);
  const score = page.getByText(/^Score/);
  await expect(score).not.toHaveText(/Score 0$/);
  await expect(page.getByText('Partie terminée')).toBeVisible({ timeout: 20_000 });
});

test('404 localisée', async ({ page }) => {
  const res = await page.goto('/en/does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('Page not found')).toBeVisible();
});

test('SEO : sitemap, robots, metadata', async ({ request, page }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('https://taphacoobams.vercel.app/en/projects/burnoutcheck');
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap');
  await page.goto('/en');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://taphacoobams.vercel.app/en');
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
});

test('section passions et projets football / musique', async ({ page, isMobile }) => {
  await page.goto('/fr');
  if (isMobile) {
    await page.getByRole('button', { name: 'Menu' }).click();
    await page.locator('#mobile-menu').getByRole('link', { name: 'Passions' }).click();
  } else await page.getByRole('navigation').getByRole('link', { name: 'Passions' }).click();
  await expect(page).toHaveURL(/#passions$/);
  const section = page.locator('#passions');
  for (const title of ['Football et sport', 'Musique', 'Films et séries', 'Technologie et innovation', 'Découverte et apprentissage']) {
    await expect(section.getByRole('heading', { name: title })).toBeVisible();
  }
  await page.goto('/fr/projects');
  for (const [title, repo] of [
    ['Football Intelligence', 'football-intelligence'],
    ['MatchVision', 'matchvision'],
    ['ScoutAI', 'scoutai'],
    ['SoundPulse', 'soundpulse'],
    ['MusicMatch AI', 'musicmatch-ai'],
  ] as const) {
    const card = page.locator('article').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
    await expect(card).toBeVisible();
    await expect(card.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', `https://github.com/taphacoobams/${repo}`);
    await expect(card.getByText(/En développement|En cours|En préparation|À venir|Bientôt/)).toHaveCount(0);
  }
});
