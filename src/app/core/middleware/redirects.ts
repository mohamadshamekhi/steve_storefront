import { NextRequest, NextResponse } from 'next/server';

/**
 * Redirects managed in the backend (`/redirect`, e.g. when two pages are merged by the
 * growth panel). The whole map is fetched from the public `/redirect/storefront/all`
 * endpoint and kept in memory for a minute, so a normal page view never waits on it.
 * Any API failure just means "no redirect" — the site must never break because of it.
 */
type Entry = { to: string; code: number };

const TTL_MS = 60_000;
let cache: { at: number; map: Map<string, Entry> } | null = null;
let inflight: Promise<Map<string, Entry>> | null = null;

function normalize(path: string): string {
    let p = path;
    try {
        p = decodeURIComponent(p);
    } catch {
        /* keep raw */
    }
    if (p.length > 1) p = p.replace(/\/+$/, '');
    return p || '/';
}

async function load(): Promise<Map<string, Entry>> {
    const apiBase = process.env.NEXT_PUBLIC_API_URL;
    const map = new Map<string, Entry>();
    if (!apiBase) return map;
    try {
        const res = await fetch(`${apiBase}/redirect/storefront/all`, { signal: AbortSignal.timeout(2500) });
        if (!res.ok) return cache?.map ?? map;
        const body = (await res.json()) as { data?: { from_path: string; to_path: string; status_code: number }[] };
        for (const r of body.data ?? []) {
            if (r.from_path && r.to_path) map.set(normalize(r.from_path), { to: r.to_path, code: r.status_code === 302 ? 302 : 301 });
        }
        return map;
    } catch {
        return cache?.map ?? map;
    }
}

async function redirectMap(): Promise<Map<string, Entry>> {
    if (cache && Date.now() - cache.at < TTL_MS) return cache.map;
    inflight ??= load().then((map) => {
        cache = { at: Date.now(), map };
        inflight = null;
        return map;
    });
    // Serve the stale map while refreshing; only the very first request waits.
    return cache ? cache.map : inflight;
}

export async function managedRedirect(request: NextRequest): Promise<NextResponse | null> {
    if (request.method !== 'GET' && request.method !== 'HEAD') return null;
    const map = await redirectMap();
    if (!map.size) return null;
    const hit = map.get(normalize(request.nextUrl.pathname));
    if (!hit) return null;
    const url = request.nextUrl.clone();
    url.pathname = hit.to;
    return NextResponse.redirect(url, hit.code);
}
