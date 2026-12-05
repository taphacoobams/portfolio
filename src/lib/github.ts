import 'server-only';

export type GitHubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  pushed_at: string;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  homepage: string | null;
};

export type GitHubSelection = {
  createdAt: string;
  profileUrl: string;
  repos: (GitHubRepo & { group: 'data' | 'web' })[];
  languages: { name: string; count: number }[];
};

/** Dépôts publics mis en avant : projets data, puis un ou deux projets web. */
export const FEATURED_REPOS: { name: string; group: 'data' | 'web' }[] = [
  { name: 'burnoutcheck', group: 'data' },
  { name: 'dakarurbantraffic', group: 'data' },
  { name: 'frontieres_api', group: 'data' },
  { name: 'footimpact', group: 'data' },
  { name: 'portfolio', group: 'web' },
  { name: 'greenmarket', group: 'web' },
];

const API = 'https://api.github.com';

async function gh<T>(path: string): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-site' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`${API}${path}`, { headers, next: { revalidate: 21600 } });
  if (!res.ok) throw new Error(`GitHub ${res.status} on ${path}`);
  return (await res.json()) as T;
}

/** Compte les langages principaux (hors forks), du plus fréquent au moins fréquent. */
export function countLanguages(repos: Pick<GitHubRepo, 'language' | 'fork'>[]) {
  const counts = new Map<string, number>();
  for (const r of repos) if (!r.fork && r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  return [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export async function getGitHubSelection(user: string): Promise<GitHubSelection | null> {
  try {
    const profile = await gh<{ created_at: string; html_url: string }>(`/users/${user}`);
    const settled = await Promise.allSettled(FEATURED_REPOS.map((r) => gh<GitHubRepo>(`/repos/${user}/${r.name}`)));
    const repos = settled.flatMap((res, i) => (res.status === 'fulfilled' ? [{ ...res.value, group: FEATURED_REPOS[i]!.group }] : []));
    if (!repos.length) return null;
    return { createdAt: profile.created_at, profileUrl: profile.html_url, repos, languages: countLanguages(repos) };
  } catch (error) {
    console.error('[github] selection unavailable', error);
    return null;
  }
}
