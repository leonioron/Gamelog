import { Capacitor, CapacitorHttp } from '@capacitor/core';
import { Game } from '../types';
import { ParsedBackloggdData } from '../utils/backloggdParser';

interface SteamSearchItem {
  id: number;
  name: string;
  tiny_image?: string;
}

function normalizeTitle(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function pickBestSteamItem(items: SteamSearchItem[], rawQuery: string): SteamSearchItem | null {
  if (!items.length) return null;

  const filtered = items.filter(
    (item) =>
      item?.id &&
      !/soundtrack|ost\b|artbook|demo\b|dlc\b|pack\b|upgrade\b/i.test(item.name || '')
  );
  const pool = filtered.length > 0 ? filtered : items;
  const normalizedTarget = normalizeTitle(rawQuery);

  const exact = pool.find((item) => normalizeTitle(item.name) === normalizedTarget);
  if (exact) return exact;

  const startsWith = pool.find((item) => normalizeTitle(item.name).startsWith(normalizedTarget));
  if (startsWith) return startsWith;

  return pool[0] || null;
}

function getCandidateQueries(rawTitle: string): string[] {
  const cleaned = rawTitle
    .replace(/\b(remake|intergrade|director'?s cut|definitive edition|goty|edition)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  return Array.from(new Set([rawTitle.trim(), cleaned].filter((t) => t.length >= 2)));
}

async function searchSteamNative(rawTitle: string): Promise<string | undefined> {
  const candidates = getCandidateQueries(rawTitle);

  for (const term of candidates) {
    try {
      const url = `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(term)}&l=english&cc=US`;
      const response = await CapacitorHttp.get({
        url,
        headers: { Accept: 'application/json' },
        connectTimeout: 5000,
        readTimeout: 5000,
      });

      const payload =
        typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
      const items: SteamSearchItem[] = Array.isArray(payload?.items) ? payload.items : [];
      const best = pickBestSteamItem(items, rawTitle);
      if (!best?.id) continue;

      const verticalCover = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${best.id}/library_600x900_2x.jpg`;
      try {
        const check = await CapacitorHttp.request({
          method: 'HEAD',
          url: verticalCover,
          connectTimeout: 3500,
          readTimeout: 3500,
        });
        if (check.status >= 200 && check.status < 300) {
          return verticalCover;
        }
      } catch {
        return verticalCover;
      }

      return `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${best.id}/header.jpg`;
    } catch {
      // Try next candidate or fail gracefully offline
    }
  }

  return undefined;
}

async function searchSteamWeb(rawTitle: string): Promise<string | undefined> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6500);
  try {
    const res = await fetch(`/api/steam/search?q=${encodeURIComponent(rawTitle)}`, {
      signal: controller.signal,
    });
    if (!res.ok) return undefined;
    const data = await res.json();
    if (typeof data?.coverUrl === 'string' && data.coverUrl.trim()) {
      return data.coverUrl.trim();
    }
    return undefined;
  } catch {
    return undefined;
  } finally {
    clearTimeout(timeout);
  }
}

export async function findSteamCoverForGame(
  title: string,
  existingGames: Game[]
): Promise<string | undefined> {
  const normalizedTarget = normalizeTitle(title);
  if (!normalizedTarget) return undefined;

  // 1. Reuse existing local library cover immediately if matched
  const matchedExisting = existingGames.find(
    (g) => normalizeTitle(g.title) === normalizedTarget
  );
  if (matchedExisting?.coverUrl && matchedExisting.coverUrl !== '/assets/default-cover.svg') {
    return matchedExisting.coverUrl;
  }

  // 2. Online lookup via native CapacitorHttp (Android APK) or local Express proxy (Web)
  if (Capacitor.isNativePlatform()) {
    return searchSteamNative(title);
  }
  return searchSteamWeb(title);
}

export async function enrichParsedListsWithCovers(
  parsed: ParsedBackloggdData,
  existingGames: Game[],
  onProgress?: (completed: number, total: number) => void
): Promise<ParsedBackloggdData> {
  // Collect unique titles that don't already have a cover URL
  const cache = new Map<string, string | undefined>();
  const titlesToLookup: string[] = [];
  const seenNormalized = new Set<string>();

  for (const list of parsed.lists) {
    for (const game of list.games) {
      const hasValidCover =
        typeof game.coverUrl === 'string' &&
        game.coverUrl.trim().length > 0 &&
        game.coverUrl.trim() !== '/assets/default-cover.svg';
      if (hasValidCover) continue;

      const norm = normalizeTitle(game.title);
      if (!norm || seenNormalized.has(norm)) continue;
      seenNormalized.add(norm);
      titlesToLookup.push(game.title);
    }
  }

  const total = titlesToLookup.length;
  let completed = 0;
  onProgress?.(0, total);

  // Run with controlled concurrency (4 at a time)
  const concurrency = 4;
  let cursor = 0;

  const worker = async () => {
    while (cursor < titlesToLookup.length) {
      const currentIdx = cursor++;
      const title = titlesToLookup[currentIdx];
      const norm = normalizeTitle(title);
      const coverUrl = await findSteamCoverForGame(title, existingGames);
      cache.set(norm, coverUrl);
      completed++;
      onProgress?.(completed, total);
    }
  };

  if (total > 0) {
    await Promise.all(
      Array.from({ length: Math.min(concurrency, total) }, () => worker())
    );
  }

  return {
    ...parsed,
    lists: parsed.lists.map((list) => ({
      ...list,
      games: list.games.map((game) => {
        if (game.coverUrl && game.coverUrl !== '/assets/default-cover.svg') {
          return game;
        }
        const resolved = cache.get(normalizeTitle(game.title));
        return resolved ? { ...game, coverUrl: resolved } : game;
      }),
    })),
  };
}
