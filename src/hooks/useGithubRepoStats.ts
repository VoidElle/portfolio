import { useEffect, useState } from 'react';

import portfolio, { type Project } from '../data/portfolio';
import { GITHUB_USERNAME } from '../data/stats';

export interface RepoStats {
    stars: number;
    forks: number;
}

type StatsMap = Map<string, RepoStats>;

interface GithubRepo {
    full_name: string;
    stargazers_count: number;
    forks_count: number;
}

const toStats = (repo: GithubRepo): RepoStats => ({ stars: repo.stargazers_count, forks: repo.forks_count });

/** "owner/repo" in lower case, from the project's source or link, if either points at a GitHub repo. */
export function getRepo(project: Project): string | undefined {
    for (const url of [project.source, project.link]) {
        const match = url?.match(/github\.com\/([^/]+\/[^/#?]+)/i);
        if (match) return match[1].replace(/\.git$/, '').toLowerCase();
    }
    return undefined;
}

async function fetchJson<T>(url: string): Promise<T> {
    const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}

// One fetch per page load, shared by every grid (home and /projects).
// shortcut: unauthenticated GitHub API, 60 requests per hour per visitor IP; move to a build-time snapshot if that ever bites.
let pending: Promise<StatsMap> | null = null;

function loadStats(): Promise<StatsMap> {
    pending ??= (async () => {
        const map: StatsMap = new Map();
        const own = await fetchJson<GithubRepo[]>(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`);
        own.forEach((repo) => map.set(repo.full_name.toLowerCase(), toStats(repo)));

        // Repos under other owners (e.g. Sossoldi) need a call each.
        const others = [...new Set(portfolio.map(getRepo))].filter((r): r is string => !!r && !map.has(r));
        const results = await Promise.allSettled(others.map((r) => fetchJson<GithubRepo>(`https://api.github.com/repos/${r}`)));
        results.forEach((r) => { if (r.status === 'fulfilled') map.set(r.value.full_name.toLowerCase(), toStats(r.value)); });
        return map;
    })().catch(() => {
        pending = null; // let a later mount retry
        return new Map();
    });
    return pending;
}

export function useGithubRepoStats(): StatsMap {
    const [stats, setStats] = useState<StatsMap>(new Map());

    useEffect(() => {
        let cancelled = false;
        loadStats().then((map) => { if (!cancelled) setStats(map); });
        return () => { cancelled = true; };
    }, []);

    return stats;
}
