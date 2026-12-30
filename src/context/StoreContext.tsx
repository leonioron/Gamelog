import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';
import {
  Game,
  GameList,
  UserGameStatus,
  UserProfile,
  ActiveView,
  GameStatus,
  ImportMode,
  BackupPayload,
  ToastNotification,
  GameStory,
  AppTheme,
  GamesFilterState,
} from '../types';
import {
  INITIAL_GAMES,
  INITIAL_LISTS,
  INITIAL_USER_STATUSES,
  INITIAL_USER_PROFILE,
} from '../data/initialData';
import {
  INITIAL_GAME_STORIES,
  SEEDED_STORY_ENTRIES,
  findBuiltInStoryForGame,
} from '../data/initialStories';
import { storageService, STORAGE_KEYS } from '../services/storage';
import { exportTextFile, copyTextToClipboard } from '../services/fileExport';
import { syncNativeSystemBarColor } from '../services/nativeTheme';
import { getLocalDateString, getLocalTimestampFilename, getLocalTimestampISO } from '../utils/date';
import { generateGamesCsv, parseAndValidateBackupJson } from '../utils/format';

const LEGACY_FF7_REBIRTH_COVER =
  'https://images.igdb.com/igdb/image/upload/t_cover_big/co6ecc.webp';
const STEAM_FF7_REBIRTH_COVER =
  'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2909400/library_600x900_2x.jpg';

function ensureDefaultGamesSeeded(list: Game[]): Game[] {
  let hasCoverMigration = false;
  const migratedList = list.map((g) => {
    if (g.coverUrl === LEGACY_FF7_REBIRTH_COVER) {
      hasCoverMigration = true;
      return { ...g, coverUrl: STEAM_FF7_REBIRTH_COVER };
    }
    return g;
  });

  const existingIds = new Set(migratedList.map((g) => g.id));
  const existingTitles = new Set(migratedList.map((g) => g.title.trim().toLowerCase()));
  const missingGames: Game[] = [];

  for (const entry of SEEDED_STORY_ENTRIES) {
    const alreadyExists =
      existingIds.has(entry.gameId) ||
      entry.matchTitles.some((title) => existingTitles.has(title));
    if (alreadyExists) continue;

    const defaultGame = INITIAL_GAMES.find((g) => g.id === entry.gameId);
    if (defaultGame) {
      missingGames.push(defaultGame);
      existingIds.add(defaultGame.id);
      existingTitles.add(defaultGame.title.trim().toLowerCase());
    }
  }

  if (missingGames.length > 0) {
    return [...missingGames, ...migratedList];
  }
  return hasCoverMigration ? migratedList : list;
}

function ensureDefaultStoriesSeeded(
  stories: Record<string, GameStory>,
  gamesList: Game[]
): Record<string, GameStory> {
  let nextStories: Record<string, GameStory> | null = null;

  for (const entry of SEEDED_STORY_ENTRIES) {
    const matchedGame = gamesList.find(
      (g) => g.id === entry.gameId || entry.matchTitles.includes(g.title.trim().toLowerCase())
    );
    const targetId = matchedGame ? matchedGame.id : entry.gameId;
    if (stories[targetId]) continue;

    if (!nextStories) {
      nextStories = { ...stories };
    }
    nextStories[targetId] = { ...entry.story, gameId: targetId };
  }

  return nextStories || stories;
}

function ensureDefaultStatusesSeeded(
  statuses: Record<string, UserGameStatus>,
  previousGames: Game[],
  seededGames: Game[]
): Record<string, UserGameStatus> {
  if (seededGames.length <= previousGames.length) return statuses;

  const previousIds = new Set(previousGames.map((g) => g.id));
  let nextStatuses: Record<string, UserGameStatus> | null = null;

  for (const game of seededGames) {
    if (previousIds.has(game.id) || statuses[game.id]) continue;
    const defaultStatus = INITIAL_USER_STATUSES[game.id];
    if (!defaultStatus) continue;
    if (!nextStatuses) {
      nextStatuses = { ...statuses };
    }
    nextStatuses[game.id] = { ...defaultStatus };
  }

  return nextStatuses || statuses;
}

export const DEFAULT_GAMES_FILTER: GamesFilterState = {
  status: 'all',
  genre: 'all',
  platform: 'all',
  sortBy: 'rating_desc',
};

const THEME_META_COLOR: Record<AppTheme, string> = {
  cream: '#EFE7A3',
  blue: '#D5E9FF',
  colorful: '#F5E8FF',
  neon: '#0B0F0D',
};

const THEME_IS_DARK: Record<AppTheme, boolean> = {
  cream: false,
  blue: false,
  colorful: false,
  neon: true,
};

const THEME_LABELS: Record<AppTheme, string> = {
  cream: 'Creme Retrô',
  blue: 'Azul Celeste',
  colorful: 'Arco-Íris Pop',
  neon: 'Preto Neon',
};

function sanitizeTheme(value: unknown): AppTheme {
  return value === 'blue' || value === 'colorful' || value === 'neon' || value === 'cream'
    ? value
    : 'neon';
}

function applyThemeToDocument(theme: AppTheme) {
  const barColor = THEME_META_COLOR[theme];
  const isDark = THEME_IS_DARK[theme];
  syncNativeSystemBarColor(barColor, isDark);
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', barColor);
  }
}

interface StoreContextType {
  games: Game[];
  lists: GameList[];
  userStatuses: Record<string, UserGameStatus>;
  userProfile: UserProfile;
  gameStories: Record<string, GameStory>;
  theme: AppTheme;
  activeView: ActiveView;
  selectedListId: string | null;
  searchTerm: string;
  statusFilter: GameStatus | 'all';
  gamesFilter: GamesFilterState;

  // Toast feedback
  toasts: ToastNotification[];
  showToast: (message: string, type?: ToastNotification['type']) => void;
  dismissToast: (id: string) => void;

  // Modals
  activeGameModalId: string | null;
  activeStoryGameId: string | null;
  addGameToListModalListId: string | null;
  listModalData: { isOpen: boolean; list?: GameList };
  isCustomGameModalOpen: boolean;
  isBackupModalOpen: boolean;
  isEditProfileModalOpen: boolean;
  isImportBackloggdModalOpen: boolean;

  // View & Theme state setters
  setTheme: (theme: AppTheme) => void;
  setActiveView: (view: ActiveView) => void;
  setSelectedListId: (id: string | null) => void;
  setSearchTerm: (term: string) => void;
  setStatusFilter: (filter: GameStatus | 'all') => void;
  setGamesFilter: (filter: GamesFilterState) => void;
  resetGamesFilter: () => void;
  openGamesWithFilter: (partial: Partial<GamesFilterState>) => void;

  // Modal open/close actions
  openGameModal: (gameId: string) => void;
  closeGameModal: () => void;
  openGameStory: (gameId: string) => void;
  closeGameStory: () => void;
  openAddGameToListModal: (listId: string) => void;
  closeAddGameToListModal: () => void;
  openListModal: (list?: GameList) => void;
  closeListModal: () => void;
  setIsCustomGameModalOpen: (isOpen: boolean) => void;
  setIsBackupModalOpen: (isOpen: boolean) => void;
  setIsEditProfileModalOpen: (isOpen: boolean) => void;
  setIsImportBackloggdModalOpen: (isOpen: boolean) => void;
  importParsedBackloggdData: (data: any) => { listsCreated: number; gamesAdded: number };

  // Story CRUD
  saveGameStory: (story: Omit<GameStory, 'updatedAt'>) => void;
  deleteGameStory: (gameId: string) => void;
  resetGameStoryToDefault: (gameId: string) => void;

  // List CRUD
  createList: (title: string, description?: string, isRanked?: boolean) => GameList;
  updateList: (id: string, updates: Partial<GameList>) => void;
  deleteList: (id: string) => void;
  deleteLists: (ids: string[]) => void;
  addGameToList: (listId: string, gameId: string, notes?: string) => void;
  removeGameFromList: (listId: string, gameId: string) => void;
  removeGamesFromList: (listId: string, gameIds: string[]) => void;
  reorderListGames: (listId: string, fromIndex: number, toIndex: number) => void;

  // Status & Rating Actions
  updateGameStatus: (
    gameId: string,
    status: GameStatus,
    rating?: number,
    review?: string,
    hours?: number,
    isFavorite?: boolean
  ) => void;
  removeGamesStatus: (gameIds: string[]) => void;
  unfavoriteGames: (gameIds: string[]) => void;
  toggleFavoriteGame: (gameId: string) => void;

  // Custom Game & Game Management
  createCustomGame: (game: Omit<Game, 'id'>) => Game;
  updateGameCover: (gameId: string, coverUrl: string) => void;
  updateGame: (gameId: string, updates: Partial<Game>) => void;
  deleteGame: (gameId: string) => void;
  deleteGames: (gameIds: string[]) => void;

  // Profile
  updateUserProfile: (updates: Partial<UserProfile>) => void;

  // Import / Export
  buildBackupJson: () => string;
  exportData: () => Promise<{ success: boolean; filename?: string; message?: string }>;
  exportCsv: () => Promise<{ success: boolean; filename?: string; message?: string }>;
  copyBackupToClipboard: () => Promise<boolean>;
  importData: (jsonString: string, mode?: ImportMode) => { success: boolean; message: string };
  resetToDefaults: () => void;
  lastLoadedBackupName: string | null;
  serverBackupAvailable: boolean;

  // Helpers
  getGameById: (id: string) => Game | undefined;
  getGameStatus: (gameId: string) => UserGameStatus | undefined;
  getListById: (id: string) => GameList | undefined;
  getGameStory: (gameId: string) => GameStory | undefined;
}

const StoreContext = createContext<StoreContextType | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Fast synchronous hydration from localStorage fallback
  const [games, setGames] = useState<Game[]>(() =>
    ensureDefaultGamesSeeded(storageService.getSync(STORAGE_KEYS.GAMES, INITIAL_GAMES))
  );
  const [lists, setLists] = useState<GameList[]>(() => storageService.getSync(STORAGE_KEYS.LISTS, INITIAL_LISTS));
  const [userStatuses, setUserStatuses] = useState<Record<string, UserGameStatus>>(() => {
    const rawGames = storageService.getSync(STORAGE_KEYS.GAMES, INITIAL_GAMES);
    const syncGames = ensureDefaultGamesSeeded(rawGames);
    return ensureDefaultStatusesSeeded(
      storageService.getSync(STORAGE_KEYS.STATUSES, INITIAL_USER_STATUSES),
      rawGames,
      syncGames
    );
  });
  const [userProfile, setUserProfile] = useState<UserProfile>(() =>
    storageService.getSync(STORAGE_KEYS.PROFILE, INITIAL_USER_PROFILE)
  );
  const [gameStories, setGameStories] = useState<Record<string, GameStory>>(() => {
    const syncGames = ensureDefaultGamesSeeded(storageService.getSync(STORAGE_KEYS.GAMES, INITIAL_GAMES));
    return ensureDefaultStoriesSeeded(
      storageService.getSync(STORAGE_KEYS.STORIES, INITIAL_GAME_STORIES),
      syncGames
    );
  });
  const [theme, setThemeState] = useState<AppTheme>(() => {
    const initial = sanitizeTheme(storageService.getSync<AppTheme>(STORAGE_KEYS.THEME, 'neon'));
    applyThemeToDocument(initial);
    return initial;
  });
  const [isHydrated, setIsHydrated] = useState(false);

  // UI state
  const [activeView, setActiveView] = useState<ActiveView>('overview');
  const [selectedListId, setSelectedListId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<GameStatus | 'all'>('all');
  const [gamesFilter, setGamesFilter] = useState<GamesFilterState>(DEFAULT_GAMES_FILTER);

  // Toast state
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // Modals state
  const [activeGameModalId, setActiveGameModalId] = useState<string | null>(null);
  const [activeStoryGameId, setActiveStoryGameId] = useState<string | null>(null);
  const [addGameToListModalListId, setAddGameToListModalListId] = useState<string | null>(null);
  const [listModalData, setListModalData] = useState<{ isOpen: boolean; list?: GameList }>({ isOpen: false });
  const [isCustomGameModalOpen, setIsCustomGameModalOpen] = useState(false);
  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);
  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
  const [isImportBackloggdModalOpen, setIsImportBackloggdModalOpen] = useState(false);

  const [lastLoadedBackupName, setLastLoadedBackupName] = useState<string | null>(null);
  const [serverBackupAvailable, setServerBackupAvailable] = useState<boolean>(false);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastNotification['type'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, type, message }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  // Primary IndexedDB hydration + optional local Express /backup auto-import on Web
  useEffect(() => {
    let isMounted = true;

    async function hydrateOfflineAndServer() {
      try {
        const [idbGames, idbLists, idbStatuses, idbProfile, idbStories, idbTheme] = await Promise.all([
          storageService.load(STORAGE_KEYS.GAMES, INITIAL_GAMES),
          storageService.load(STORAGE_KEYS.LISTS, INITIAL_LISTS),
          storageService.load(STORAGE_KEYS.STATUSES, INITIAL_USER_STATUSES),
          storageService.load(STORAGE_KEYS.PROFILE, INITIAL_USER_PROFILE),
          storageService.load(STORAGE_KEYS.STORIES, INITIAL_GAME_STORIES),
          storageService.load<AppTheme>(STORAGE_KEYS.THEME, 'neon'),
        ]);

        const seededGames = ensureDefaultGamesSeeded(idbGames);
        const seededStatuses = ensureDefaultStatusesSeeded(idbStatuses, idbGames, seededGames);
        const seededStories = ensureDefaultStoriesSeeded(idbStories, seededGames);
        const validTheme = sanitizeTheme(idbTheme);

        if (isMounted) {
          setGames(seededGames);
          setLists(idbLists);
          setUserStatuses(seededStatuses);
          setUserProfile(idbProfile);
          setGameStories(seededStories);
          setThemeState(validTheme);
          applyThemeToDocument(validTheme);
        }

        // Only query /api/backups/latest when running on Web (not inside offline Android APK)
        if (!Capacitor.isNativePlatform()) {
          try {
            const res = await fetch('/api/backups/latest');
            if (res.ok) {
              const result = await res.json();
              if (isMounted && result.success && result.backup && result.backup.data) {
                const { filename, data } = result.backup;
                setServerBackupAvailable(true);
                setLastLoadedBackupName(filename);

                const rawBackupGames = Array.isArray(data.games) ? data.games : idbGames;
                const nextGames = Array.isArray(data.games)
                  ? ensureDefaultGamesSeeded(data.games)
                  : seededGames;
                if (Array.isArray(data.games)) setGames(nextGames);
                if (Array.isArray(data.lists)) setLists(data.lists);
                if (data.userStatuses && typeof data.userStatuses === 'object') {
                  setUserStatuses(ensureDefaultStatusesSeeded(data.userStatuses, rawBackupGames, nextGames));
                }
                if (data.userProfile && typeof data.userProfile === 'object') setUserProfile(data.userProfile);
                if (data.gameStories && typeof data.gameStories === 'object') {
                  setGameStories(ensureDefaultStoriesSeeded(data.gameStories, nextGames));
                } else {
                  setGameStories((prev) => ensureDefaultStoriesSeeded(prev, nextGames));
                }
              }
            }
          } catch {
            // Pure offline / static mode: IndexedDB + localStorage continue seamlessly
          }
        }
      } finally {
        if (isMounted) setIsHydrated(true);
      }
    }

    hydrateOfflineAndServer();

    return () => {
      isMounted = false;
    };
  }, []);

  // Sync state to IndexedDB (primary) + localStorage (fallback/sync) after hydration
  useEffect(() => {
    if (!isHydrated) return;
    storageService.save(STORAGE_KEYS.GAMES, games);
  }, [games, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    storageService.save(STORAGE_KEYS.LISTS, lists);
  }, [lists, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    storageService.save(STORAGE_KEYS.STATUSES, userStatuses);
  }, [userStatuses, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    storageService.save(STORAGE_KEYS.PROFILE, userProfile);
  }, [userProfile, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    storageService.save(STORAGE_KEYS.STORIES, gameStories);
  }, [gameStories, isHydrated]);

  useEffect(() => {
    applyThemeToDocument(theme);
    if (!isHydrated) return;
    storageService.save(STORAGE_KEYS.THEME, theme);
  }, [theme, isHydrated]);

  const setTheme = (nextTheme: AppTheme) => {
    const valid = sanitizeTheme(nextTheme);
    setThemeState(valid);
    applyThemeToDocument(valid);
    storageService.save(STORAGE_KEYS.THEME, valid);
    showToast(`Tema "${THEME_LABELS[valid]}" aplicado!`, 'info');
  };

  const resetGamesFilter = () => setGamesFilter(DEFAULT_GAMES_FILTER);

  const openGamesWithFilter = (partial: Partial<GamesFilterState>) => {
    setGamesFilter({
      ...DEFAULT_GAMES_FILTER,
      ...partial,
    });
    setSelectedListId(null);
    setActiveView('games');
  };

  // Modal handlers
  const openGameModal = (gameId: string) => setActiveGameModalId(gameId);
  const closeGameModal = () => setActiveGameModalId(null);

  const openGameStory = (gameId: string) => setActiveStoryGameId(gameId);
  const closeGameStory = () => setActiveStoryGameId(null);

  const openAddGameToListModal = (listId: string) => setAddGameToListModalListId(listId);
  const closeAddGameToListModal = () => setAddGameToListModalListId(null);

  const openListModal = (list?: GameList) => setListModalData({ isOpen: true, list });
  const closeListModal = () => setListModalData({ isOpen: false });

  // Story CRUD
  const saveGameStory = (storyData: Omit<GameStory, 'updatedAt'>) => {
    const today = getLocalDateString();
    const nextStory: GameStory = {
      ...storyData,
      updatedAt: today,
    };
    setGameStories((prev) => ({
      ...prev,
      [storyData.gameId]: nextStory,
    }));
    showToast('Estória do jogo salva!');
  };

  const deleteGameStory = (gameId: string) => {
    setGameStories((prev) => {
      const next = { ...prev };
      delete next[gameId];
      return next;
    });
    showToast('Estória removida.');
  };

  const resetGameStoryToDefault = (gameId: string) => {
    const game = games.find((g) => g.id === gameId);
    const builtInStory = findBuiltInStoryForGame(game || { id: gameId, title: '' });
    if (!builtInStory) return;
    setGameStories((prev) => ({
      ...prev,
      [gameId]: { ...builtInStory, gameId },
    }));
    showToast(`Guia original de ${game?.title || builtInStory.title} restaurado.`);
  };

  // List operations
  const createList = (
    title: string,
    description?: string,
    isRanked: boolean = false
  ): GameList => {
    const today = getLocalDateString();
    const newList: GameList = {
      id: `list-${Date.now()}`,
      title: title.trim(),
      description: description?.trim(),
      isRanked,
      items: [],
      createdAt: today,
      updatedAt: today,
    };
    setLists((prev) => [newList, ...prev]);
    showToast(`Lista "${newList.title}" criada.`);
    return newList;
  };

  const updateList = (id: string, updates: Partial<GameList>) => {
    const today = getLocalDateString();
    setLists((prev) => prev.map((l) => (l.id === id ? { ...l, ...updates, updatedAt: today } : l)));
    showToast('Lista atualizada.');
  };

  const deleteList = (id: string) => {
    deleteLists([id]);
  };

  const deleteLists = (ids: string[]) => {
    const idSet = new Set(ids);
    setLists((prev) => prev.filter((l) => !idSet.has(l.id)));
    if (selectedListId && idSet.has(selectedListId)) setSelectedListId(null);
    showToast(ids.length === 1 ? 'Lista excluída.' : `${ids.length} listas excluídas.`);
  };

  const addGameToList = (listId: string, gameId: string, notes?: string) => {
    const today = getLocalDateString();
    setLists((prev) =>
      prev.map((l) => {
        if (l.id !== listId) return l;
        if (l.items.some((item) => item.gameId === gameId)) return l;

        const newItems = [
          ...l.items,
          {
            gameId,
            order: l.items.length + 1,
            notes: notes?.trim(),
            addedAt: today,
          },
        ];
        return { ...l, items: newItems, updatedAt: today };
      })
    );
    showToast('Jogo adicionado à lista.');
  };

  const removeGameFromList = (listId: string, gameId: string) => {
    removeGamesFromList(listId, [gameId]);
  };

  const removeGamesFromList = (listId: string, gameIds: string[]) => {
    const gameIdSet = new Set(gameIds);
    const today = getLocalDateString();
    setLists((prev) =>
      prev.map((l) => {
        if (l.id !== listId) return l;
        const filtered = l.items.filter((item) => !gameIdSet.has(item.gameId));
        const reordered = filtered.map((item, idx) => ({ ...item, order: idx + 1 }));
        return { ...l, items: reordered, updatedAt: today };
      })
    );
    showToast(gameIds.length === 1 ? 'Jogo removido da lista.' : `${gameIds.length} jogos removidos da lista.`);
  };

  const reorderListGames = (listId: string, fromIndex: number, toIndex: number) => {
    const today = getLocalDateString();
    setLists((prev) =>
      prev.map((l) => {
        if (l.id !== listId) return l;
        const itemsCopy = [...l.items];
        if (fromIndex < 0 || fromIndex >= itemsCopy.length || toIndex < 0 || toIndex >= itemsCopy.length) {
          return l;
        }
        const [moved] = itemsCopy.splice(fromIndex, 1);
        itemsCopy.splice(toIndex, 0, moved);
        const reordered = itemsCopy.map((item, idx) => ({ ...item, order: idx + 1 }));
        return { ...l, items: reordered, updatedAt: today };
      })
    );
  };

  // Game status
  const updateGameStatus = (
    gameId: string,
    status: GameStatus,
    rating?: number,
    review?: string,
    hours?: number,
    isFavorite?: boolean
  ) => {
    const today = getLocalDateString();
    setUserStatuses((prev) => {
      const existing = prev[gameId] || {
        gameId,
        status,
        rating: 0,
        isFavorite: false,
        updatedAt: today,
      };

      const updated: UserGameStatus = {
        ...existing,
        status,
        rating: rating !== undefined ? rating : existing.rating,
        review: review !== undefined ? review : existing.review,
        hoursPlayed: hours !== undefined ? hours : existing.hoursPlayed,
        isFavorite: isFavorite !== undefined ? isFavorite : existing.isFavorite,
        completedAt: status === 'completed' && !existing.completedAt ? today : existing.completedAt,
        updatedAt: today,
      };

      return {
        ...prev,
        [gameId]: updated,
      };
    });
  };

  const toggleFavoriteGame = (gameId: string) => {
    const today = getLocalDateString();
    setUserStatuses((prev) => {
      const existing = prev[gameId] || {
        gameId,
        status: 'backlog',
        rating: 0,
        isFavorite: false,
        updatedAt: today,
      };
      return {
        ...prev,
        [gameId]: {
          ...existing,
          isFavorite: !existing.isFavorite,
          updatedAt: today,
        },
      };
    });
  };

  // Custom Game creation
  const createCustomGame = (gameData: Omit<Game, 'id'>): Game => {
    const newGame: Game = {
      ...gameData,
      id: `custom-game-${Date.now()}`,
      title: gameData.title.trim(),
      coverUrl: gameData.coverUrl.trim() || '/assets/default-cover.svg',
    };
    setGames((prev) => [newGame, ...prev]);
    showToast(`Jogo "${newGame.title}" cadastrado.`);
    return newGame;
  };

  const updateGameCover = (gameId: string, coverUrl: string) => {
    setGames((prev) => prev.map((g) => (g.id === gameId ? { ...g, coverUrl: coverUrl.trim() } : g)));
    showToast('Capa do jogo atualizada.');
  };

  const updateGame = (gameId: string, updates: Partial<Game>) => {
    setGames((prev) => prev.map((g) => (g.id === gameId ? { ...g, ...updates } : g)));
  };

  const deleteGame = (gameId: string) => {
    deleteGames([gameId]);
  };

  const deleteGames = (gameIds: string[]) => {
    const gameIdSet = new Set(gameIds);
    const today = getLocalDateString();

    setGames((prev) => prev.filter((g) => !gameIdSet.has(g.id)));
    setLists((prev) =>
      prev.map((l) => {
        const hasGame = l.items.some((i) => gameIdSet.has(i.gameId));
        if (!hasGame) return l;
        const filtered = l.items.filter((item) => !gameIdSet.has(item.gameId));
        const reordered = filtered.map((item, idx) => ({ ...item, order: idx + 1 }));
        return { ...l, items: reordered, updatedAt: today };
      })
    );
    setUserStatuses((prev) => {
      const next = { ...prev };
      gameIds.forEach((id) => delete next[id]);
      return next;
    });
    setGameStories((prev) => {
      const next = { ...prev };
      gameIds.forEach((id) => delete next[id]);
      return next;
    });

    if (activeGameModalId && gameIdSet.has(activeGameModalId)) {
      setActiveGameModalId(null);
    }
    if (activeStoryGameId && gameIdSet.has(activeStoryGameId)) {
      setActiveStoryGameId(null);
    }
    showToast(gameIds.length === 1 ? 'Jogo excluído.' : `${gameIds.length} jogos excluídos.`);
  };

  const removeGamesStatus = (gameIds: string[]) => {
    setUserStatuses((prev) => {
      const next = { ...prev };
      gameIds.forEach((id) => delete next[id]);
      return next;
    });
    showToast(gameIds.length === 1 ? 'Status removido.' : `${gameIds.length} status removidos.`);
  };

  const unfavoriteGames = (gameIds: string[]) => {
    const today = getLocalDateString();
    setUserStatuses((prev) => {
      const next = { ...prev };
      gameIds.forEach((id) => {
        if (next[id]) {
          next[id] = {
            ...next[id],
            isFavorite: false,
            updatedAt: today,
          };
        }
      });
      return next;
    });
    showToast(
      gameIds.length === 1
        ? 'Jogo removido dos favoritos.'
        : `${gameIds.length} jogos removidos dos favoritos.`
    );
  };

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...updates }));
    showToast('Perfil atualizado.');
  };

  // Backup & Portability
  const buildBackupPayload = (): BackupPayload => ({
    version: 3,
    app: 'Gamelog',
    exportedAt: getLocalTimestampISO(),
    games,
    lists,
    userStatuses,
    userProfile,
    gameStories,
  });

  const buildBackupJson = (): string => JSON.stringify(buildBackupPayload(), null, 2);

  const exportData = async (): Promise<{ success: boolean; filename?: string; message?: string }> => {
    const backup = buildBackupPayload();
    const jsonContent = JSON.stringify(backup, null, 2);
    let serverSavedFilename: string | undefined;

    // 1. Optional Web full-stack /backup directory save
    if (!Capacitor.isNativePlatform()) {
      try {
        const response = await fetch('/api/backups/export', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: jsonContent,
        });
        if (response.ok) {
          const resData = await response.json();
          if (resData.success) {
            serverSavedFilename = resData.filename;
            setLastLoadedBackupName(resData.filename);
            setServerBackupAvailable(true);
          }
        }
      } catch {
        // Offline / static mode
      }
    }

    const filename = serverSavedFilename || getLocalTimestampFilename('gamelog-backup', 'json');
    const result = await exportTextFile({
      filename,
      content: jsonContent,
      mimeType: 'application/json;charset=utf-8',
      shareTitle: 'Backup Gamelog (JSON)',
      shareText: 'Backup completo da biblioteca de jogos do Gamelog.',
    });

    const msg = serverSavedFilename
      ? `Backup salvo em backup/${serverSavedFilename} e exportado!`
      : result.message;

    showToast(msg);
    return {
      success: true,
      filename,
      message: msg,
    };
  };

  const exportCsv = async (): Promise<{ success: boolean; filename?: string; message?: string }> => {
    const csvContent = generateGamesCsv(games, userStatuses);
    const filename = getLocalTimestampFilename('gamelog-relatorio', 'csv');
    const result = await exportTextFile({
      filename,
      content: csvContent,
      mimeType: 'text/csv;charset=utf-8',
      shareTitle: 'Relatório Gamelog (CSV)',
      shareText: 'Relatório de jogos, status e notas exportado do Gamelog.',
    });

    showToast(result.message);
    return {
      success: true,
      filename,
      message: result.message,
    };
  };

  const copyBackupToClipboard = async (): Promise<boolean> => {
    const ok = await copyTextToClipboard(buildBackupJson());
    if (ok) {
      showToast('Backup JSON copiado para a área de transferência!');
    } else {
      showToast('Não foi possível copiar automaticamente. Use o campo de texto.', 'error');
    }
    return ok;
  };

  const importData = (jsonString: string, mode: ImportMode = 'replace'): { success: boolean; message: string } => {
    const check = parseAndValidateBackupJson(jsonString);
    if (!check.valid || !check.data) {
      return { success: false, message: check.error || 'JSON inválido.' };
    }

    const data = check.data;

    if (mode === 'replace') {
      if (Array.isArray(data.games)) setGames(data.games);
      if (Array.isArray(data.lists)) setLists(data.lists);
      if (data.userStatuses && typeof data.userStatuses === 'object') setUserStatuses(data.userStatuses);
      if (data.userProfile && typeof data.userProfile === 'object') setUserProfile(data.userProfile);
      if (data.gameStories && typeof data.gameStories === 'object') setGameStories(data.gameStories);

      showToast('Dados substituídos pelo backup com sucesso!');
      return { success: true, message: 'Todos os dados foram substituídos pelo backup!' };
    }

    // Mode: 'merge' — mescla sem apagar registros existentes
    let addedGames = 0;
    let addedLists = 0;

    if (Array.isArray(data.games)) {
      setGames((prev) => {
        const existingIds = new Set(prev.map((g) => g.id));
        const existingTitles = new Set(prev.map((g) => g.title.trim().toLowerCase()));
        const toAdd = data.games!.filter(
          (g) => g?.id && g?.title && !existingIds.has(g.id) && !existingTitles.has(g.title.trim().toLowerCase())
        );
        addedGames = toAdd.length;
        return [...toAdd, ...prev];
      });
    }

    if (Array.isArray(data.lists)) {
      setLists((prev) => {
        const existingIds = new Set(prev.map((l) => l.id));
        const toAdd = data.lists!.filter((l) => l?.id && l?.title && !existingIds.has(l.id));
        addedLists = toAdd.length;
        return [...toAdd, ...prev];
      });
    }

    if (data.userStatuses && typeof data.userStatuses === 'object') {
      setUserStatuses((prev) => ({
        ...data.userStatuses,
        ...prev, // Mantém status já editados localmente em caso de conflito
      }));
    }

    if (data.gameStories && typeof data.gameStories === 'object') {
      setGameStories((prev) => ({
        ...data.gameStories,
        ...prev, // Mantém estórias já editadas localmente
      }));
    }

    const summaryMsg = `Mesclado: +${addedGames} jogos, +${addedLists} listas.`;
    showToast(summaryMsg);
    return { success: true, message: summaryMsg };
  };

  const importParsedBackloggdData = (data: any) => {
    let listsCreated = 0;
    let gamesAdded = 0;

    const today = getLocalDateString();

    // Process Lists & Games
    const newLists: GameList[] = [];
    const newGamesToRegister: Game[] = [];
    const coverUpgrades = new Map<string, string>();
    const gameTitleMap = new Map<string, Game>();
    games.forEach((g) => gameTitleMap.set(g.title.toLowerCase(), g));

    if (data.lists && Array.isArray(data.lists)) {
      for (const l of data.lists) {
        const listItems: GameList['items'] = [];

        if (l.games && Array.isArray(l.games)) {
          for (let idx = 0; idx < l.games.length; idx++) {
            const gItem = l.games[idx];
            const gameKey = gItem.title.trim().toLowerCase();
            const matchedGame = gameTitleMap.get(gameKey);
            const incomingCover =
              typeof gItem.coverUrl === 'string' &&
              gItem.coverUrl.trim() !== '' &&
              gItem.coverUrl.trim() !== '/assets/default-cover.svg'
                ? gItem.coverUrl.trim()
                : undefined;
            let matchedGameId = matchedGame?.id;

            if (!matchedGameId) {
              const newGame: Game = {
                id: `game-imported-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 6)}`,
                title: gItem.title.trim(),
                coverUrl: incomingCover || '/assets/default-cover.svg',
                releaseYear: gItem.releaseYear || new Date().getFullYear(),
                developer: gItem.developer || 'Estúdio',
                genres: ['Importado'],
                platforms: ['Multiplataforma'],
              };
              newGamesToRegister.push(newGame);
              matchedGameId = newGame.id;
              gameTitleMap.set(gameKey, newGame);
            } else if (
              incomingCover &&
              (!matchedGame?.coverUrl || matchedGame.coverUrl === '/assets/default-cover.svg')
            ) {
              coverUpgrades.set(matchedGameId, incomingCover);
            }

            listItems.push({
              gameId: matchedGameId,
              order: gItem.order || idx + 1,
              notes: gItem.notes,
              addedAt: today,
            });
            gamesAdded++;
          }
        }

        const createdList: GameList = {
          id: `list-${Date.now()}-${listsCreated}`,
          title: l.title.trim(),
          description: l.description?.trim(),
          isRanked: l.isRanked || false,
          items: listItems,
          createdAt: today,
          updatedAt: today,
        };

        newLists.push(createdList);
        listsCreated++;
      }
    }

    if (newGamesToRegister.length > 0 || coverUpgrades.size > 0) {
      setGames((prev) => {
        const updatedPrev =
          coverUpgrades.size > 0
            ? prev.map((g) => {
                const upgraded = coverUpgrades.get(g.id);
                return upgraded ? { ...g, coverUrl: upgraded } : g;
              })
            : prev;
        return [...newGamesToRegister, ...updatedPrev];
      });
    }
    if (newLists.length > 0) {
      setLists((prev) => [...newLists, ...prev]);
      setSelectedListId(newLists[0].id);
      setActiveView('lists');
    }

    showToast(`Importado: ${listsCreated} listas e ${gamesAdded} jogos.`);
    return { listsCreated, gamesAdded };
  };

  const resetToDefaults = () => {
    setGames(INITIAL_GAMES);
    setLists(INITIAL_LISTS);
    setUserStatuses(INITIAL_USER_STATUSES);
    setUserProfile(INITIAL_USER_PROFILE);
    setGameStories(INITIAL_GAME_STORIES);
    setSelectedListId(null);
    setActiveStoryGameId(null);
    showToast('Dados padrão restaurados.');
  };

  // Helper selectors
  const getGameById = (id: string) => games.find((g) => g.id === id);
  const getGameStatus = (gameId: string) => userStatuses[gameId];
  const getListById = (id: string) => lists.find((l) => l.id === id);
  const getGameStory = (gameId: string) => gameStories[gameId];

  return (
    <StoreContext.Provider
      value={{
        games,
        lists,
        userStatuses,
        userProfile,
        gameStories,
        theme,
        activeView,
        selectedListId,
        searchTerm,
        statusFilter,
        gamesFilter,
        toasts,
        showToast,
        dismissToast,
        activeGameModalId,
        activeStoryGameId,
        addGameToListModalListId,
        listModalData,
        isCustomGameModalOpen,
        isBackupModalOpen,
        isEditProfileModalOpen,
        isImportBackloggdModalOpen,

        setTheme,
        setActiveView,
        setSelectedListId,
        setSearchTerm,
        setStatusFilter,
        setGamesFilter,
        resetGamesFilter,
        openGamesWithFilter,

        openGameModal,
        closeGameModal,
        openGameStory,
        closeGameStory,
        openAddGameToListModal,
        closeAddGameToListModal,
        openListModal,
        closeListModal,
        setIsCustomGameModalOpen,
        setIsBackupModalOpen,
        setIsEditProfileModalOpen,
        setIsImportBackloggdModalOpen,
        importParsedBackloggdData,

        saveGameStory,
        deleteGameStory,
        resetGameStoryToDefault,

        createList,
        updateList,
        deleteList,
        deleteLists,
        addGameToList,
        removeGameFromList,
        removeGamesFromList,
        reorderListGames,

        updateGameStatus,
        removeGamesStatus,
        unfavoriteGames,
        toggleFavoriteGame,

        createCustomGame,
        updateGameCover,
        updateGame,
        deleteGame,
        deleteGames,
        updateUserProfile,

        buildBackupJson,
        exportData,
        exportCsv,
        copyBackupToClipboard,
        importData,
        resetToDefaults,
        lastLoadedBackupName,
        serverBackupAvailable,

        getGameById,
        getGameStatus,
        getListById,
        getGameStory,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
