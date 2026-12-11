import { GameStatus } from '../types';

export interface ParsedBackloggdData {
  lists: {
    id: string;
    title: string;
    description?: string;
    isRanked: boolean;
    games: {
      title: string;
      coverUrl?: string;
      releaseYear?: number;
      developer?: string;
      order?: number;
      notes?: string;
      rating?: number;
      status?: GameStatus;
    }[];
  }[];
  statsSummary?: {
    totalLists: number;
    totalGames: number;
  };
}

/**
 * Parses raw HTML string from Backloggd (profile, lists page, or single list page).
 */
export function parseBackloggdHtml(htmlContent: string): ParsedBackloggdData {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlContent, 'text/html');

  const parsedLists: ParsedBackloggdData['lists'] = [];

  // 1. Check if this is a Single List Page (e.g. /u/username/list/my-ranking/)
  const listTitleEl = doc.querySelector('h1.list-title, h1.page-title, h1[class*="title"], .list-header h1');
  const gameCardsInPage = doc.querySelectorAll('.game-card, .card.game-cover, [data-game-id], .list-game-item, .card');

  const gamesInCurrentList: ParsedBackloggdData['lists'][0]['games'] = [];

  gameCardsInPage.forEach((card, index) => {
    const imgEl = card.querySelector('img') as HTMLImageElement | null;
    const coverUrl = imgEl?.getAttribute('src') || imgEl?.getAttribute('data-src') || undefined;

    const title =
      imgEl?.getAttribute('alt')?.trim() ||
      card.getAttribute('title')?.trim() ||
      card.querySelector('.game-title, .card-title, h3, h4, .title')?.textContent?.trim() ||
      imgEl?.title?.trim();

    if (title && title.length > 1 && !title.toLowerCase().includes('banner') && !title.toLowerCase().includes('avatar')) {
      const noteEl = card.querySelector('.list-note, .entry-note, .note, p.text-muted');
      const notes = noteEl?.textContent?.trim() || undefined;

      const rankEl = card.querySelector('.rank-num, .order, .rank');
      let order = index + 1;
      if (rankEl && rankEl.textContent) {
        const parsedNum = parseInt(rankEl.textContent.replace('#', '').trim(), 10);
        if (!isNaN(parsedNum)) order = parsedNum;
      }

      gamesInCurrentList.push({
        title,
        coverUrl: coverUrl?.startsWith('//') ? `https:${coverUrl}` : coverUrl,
        order,
        notes,
      });
    }
  });

  if (listTitleEl || gamesInCurrentList.length > 0) {
    const listTitle = listTitleEl?.textContent?.trim() || 'Lista Importada do Backloggd';
    const listDescEl = doc.querySelector('.list-description, .list-bio, .description');
    const description = listDescEl?.textContent?.trim() || undefined;

    parsedLists.push({
      id: `list-imported-${Date.now()}`,
      title: listTitle,
      description,
      isRanked: gamesInCurrentList.some((g) => g.order !== undefined),
      games: gamesInCurrentList,
    });
  }

  // 2. Check for multiple lists on a User Lists page (/u/username/lists/)
  const listCards = doc.querySelectorAll('.list-preview, .list-card, a[href*="/list/"]');
  listCards.forEach((listCard) => {
    const titleEl = listCard.querySelector('.list-title, h3, h4, .card-title') || listCard;
    const title = titleEl.textContent?.trim();

    if (title && title.length > 2 && !parsedLists.some((l) => l.title === title)) {
      const miniImgs = listCard.querySelectorAll('img');
      const miniGames: ParsedBackloggdData['lists'][0]['games'] = [];

      miniImgs.forEach((mImg, mIdx) => {
        const mTitle = mImg.getAttribute('alt') || `Jogo ${mIdx + 1}`;
        const mSrc = mImg.getAttribute('src') || mImg.getAttribute('data-src') || undefined;
        if (mTitle && !mTitle.toLowerCase().includes('avatar')) {
          miniGames.push({
            title: mTitle,
            coverUrl: mSrc?.startsWith('//') ? `https:${mSrc}` : mSrc,
            order: mIdx + 1,
          });
        }
      });

      parsedLists.push({
        id: `list-imported-${Date.now()}-${parsedLists.length}`,
        title,
        isRanked: false,
        games: miniGames,
      });
    }
  });

  const totalGames = parsedLists.reduce((acc, l) => acc + l.games.length, 0);

  return {
    lists: parsedLists,
    statsSummary: {
      totalLists: parsedLists.length,
      totalGames,
    },
  };
}

/**
 * Parses structured plain text or markdown lists.
 * E.g.:
 * Lista: Resident Evil Ranking
 * 1. Resident Evil 4 Remake - O melhor de todos
 * 2. Resident Evil 2 Remake
 */
export function parseBackloggdText(textContent: string): ParsedBackloggdData {
  const lines = textContent.split('\n').map((l) => l.trim()).filter(Boolean);

  const lists: ParsedBackloggdData['lists'] = [];
  let currentList: ParsedBackloggdData['lists'][0] | null = null;

  for (const line of lines) {
    // Ignore legacy [Pasta: ...] lines gracefully if user pastes older format
    if (/^\[?(?:Pasta|Folder):\s*.+?\]?$/i.test(line)) {
      continue;
    }

    // Check if list line: [Lista: Titulo] or Lista: Titulo
    const listMatch = line.match(/^\[?(?:Lista|List):\s*(.+?)\]?$/i);
    if (listMatch) {
      if (currentList) lists.push(currentList);
      currentList = {
        id: `list-text-${Date.now()}-${lists.length}`,
        title: listMatch[1].trim(),
        isRanked: true,
        games: [],
      };
      continue;
    }

    if (currentList) {
      const numberedGameMatch = line.match(/^(?:#?(\d+)[\.\)]\s*)?(.+?)(?:\s*[-–—]\s*(.+))?$/);
      if (numberedGameMatch) {
        const order = numberedGameMatch[1] ? parseInt(numberedGameMatch[1], 10) : currentList.games.length + 1;
        const title = numberedGameMatch[2].trim();
        const notes = numberedGameMatch[3]?.trim();

        if (title) {
          currentList.games.push({
            title,
            order,
            notes,
          });
        }
      }
    }
  }

  if (currentList) {
    lists.push(currentList);
  }

  if (lists.length === 0 && lines.length > 0) {
    const games = lines.map((line, idx) => {
      const match = line.match(/^(?:#?(\d+)[\.\)]\s*)?(.+?)(?:\s*[-–—]\s*(.+))?$/);
      return {
        title: match ? match[2].trim() : line,
        order: idx + 1,
        notes: match?.[3]?.trim(),
      };
    });

    lists.push({
      id: `list-text-${Date.now()}`,
      title: 'Lista Importada do Backloggd',
      isRanked: true,
      games,
    });
  }

  const totalGames = lists.reduce((acc, l) => acc + l.games.length, 0);

  return {
    lists,
    statsSummary: {
      totalLists: lists.length,
      totalGames,
    },
  };
}
