import React, { useState, useEffect, useMemo } from 'react';
import {
  Game,
  GamesFilterState,
  GamesSortOption,
  GamesStatusFilter,
  UserGameStatus,
} from '../../types';
import { DEFAULT_GAMES_FILTER } from '../../context/StoreContext';
import {
  SlidersHorizontal,
  X,
  Check,
  RotateCcw,
  Play,
  Bookmark,
  CheckCircle2,
  Sparkles,
  Heart,
  PauseCircle,
  XCircle,
  Layers,
  ArrowUpDown,
} from 'lucide-react';

interface GamesFilterModalProps {
  isOpen: boolean;
  initialFilter: GamesFilterState;
  games: Game[];
  userStatuses: Record<string, UserGameStatus>;
  search: string;
  onApply: (nextFilter: GamesFilterState) => void;
  onClose: () => void;
}

const STATUS_OPTIONS: {
  value: GamesStatusFilter;
  label: string;
  icon: React.ElementType;
  iconColor: string;
}[] = [
  { value: 'all', label: 'Todos', icon: Layers, iconColor: 'text-[var(--ds-accent)]' },
  { value: 'playing', label: 'Jogando', icon: Play, iconColor: 'text-[#1D78B8]' },
  { value: 'backlog', label: 'Backlog', icon: Bookmark, iconColor: 'text-[#D96500]' },
  { value: 'completed', label: 'Zerados', icon: CheckCircle2, iconColor: 'text-[#16805A]' },
  { value: 'wishlist', label: 'Desejo', icon: Sparkles, iconColor: 'text-[#C93B62]' },
  { value: 'favorites', label: 'Favoritos', icon: Heart, iconColor: 'text-[#C93B62]' },
  { value: 'paused', label: 'Pausado', icon: PauseCircle, iconColor: 'text-[#7C44B8]' },
  { value: 'dropped', label: 'Abandonado', icon: XCircle, iconColor: 'text-[#C93B62]' },
];

const SORT_OPTIONS: { value: GamesSortOption; label: string }[] = [
  { value: 'rating_desc', label: 'Maior Nota ★' },
  { value: 'year_desc', label: 'Ano Mais Recente' },
  { value: 'year_asc', label: 'Ano Mais Antigo' },
  { value: 'title_asc', label: 'Título (A–Z)' },
];

const BASE_GENRES = [
  'RPG',
  'Survival Horror',
  'Action',
  'Metroidvania',
  'Roguelike',
  'JRPG',
  'Open World',
  'Souls-like',
  'Platformer',
  'Indie',
];

const BASE_PLATFORMS = [
  'PC',
  'PlayStation 5',
  'Nintendo Switch',
  'PS4',
  'Xbox Series X/S',
];

export function filterAndSortGames(
  games: Game[],
  userStatuses: Record<string, UserGameStatus>,
  filter: GamesFilterState,
  search: string
): Game[] {
  const q = search.trim().toLowerCase();

  const filtered = games.filter((g) => {
    const st = userStatuses[g.id];

    if (filter.status === 'favorites') {
      if (!st?.isFavorite) return false;
    } else if (filter.status !== 'all') {
      if (st?.status !== filter.status) return false;
    }

    if (q) {
      const matchesTitle = g.title.toLowerCase().includes(q);
      const matchesDev = g.developer.toLowerCase().includes(q);
      const matchesGenre = g.genres.some((gen) => gen.toLowerCase().includes(q));
      const matchesPlatform = g.platforms.some((plat) => plat.toLowerCase().includes(q));
      if (!matchesTitle && !matchesDev && !matchesGenre && !matchesPlatform) return false;
    }

    if (filter.genre !== 'all') {
      if (!g.genres.some((gen) => gen.toLowerCase().includes(filter.genre.toLowerCase()))) {
        return false;
      }
    }

    if (filter.platform !== 'all') {
      if (!g.platforms.some((plat) => plat.toLowerCase().includes(filter.platform.toLowerCase()))) {
        return false;
      }
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    const stA = userStatuses[a.id];
    const stB = userStatuses[b.id];

    if (filter.sortBy === 'rating_desc') {
      const ratingA = stA?.rating || 0;
      const ratingB = stB?.rating || 0;
      if (ratingB !== ratingA) return ratingB - ratingA;
      return b.releaseYear - a.releaseYear;
    }
    if (filter.sortBy === 'year_desc') return b.releaseYear - a.releaseYear;
    if (filter.sortBy === 'year_asc') return a.releaseYear - b.releaseYear;
    if (filter.sortBy === 'title_asc') return a.title.localeCompare(b.title);
    return 0;
  });
}

export const GamesFilterModal: React.FC<GamesFilterModalProps> = ({
  isOpen,
  initialFilter,
  games,
  userStatuses,
  search,
  onApply,
  onClose,
}) => {
  const [draft, setDraft] = useState<GamesFilterState>(initialFilter);

  useEffect(() => {
    if (isOpen) {
      setDraft(initialFilter);
    }
  }, [isOpen, initialFilter]);

  const genresList = useMemo(() => {
    const set = new Set<string>(BASE_GENRES);
    games.forEach((g) => g.genres.forEach((gen) => gen.trim() && set.add(gen.trim())));
    return ['all', ...Array.from(set)];
  }, [games]);

  const platformsList = useMemo(() => {
    const set = new Set<string>(BASE_PLATFORMS);
    games.forEach((g) => g.platforms.forEach((p) => p.trim() && set.add(p.trim())));
    return ['all', ...Array.from(set)];
  }, [games]);

  const previewCount = useMemo(
    () => filterAndSortGames(games, userStatuses, draft, search).length,
    [games, userStatuses, draft, search]
  );

  if (!isOpen) return null;

  const hasDraftFilters =
    draft.status !== 'all' ||
    draft.genre !== 'all' ||
    draft.platform !== 'all' ||
    draft.sortBy !== DEFAULT_GAMES_FILTER.sortBy;

  const handleReset = () => {
    setDraft(DEFAULT_GAMES_FILTER);
  };

  const handleApply = () => {
    onApply(draft);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 pt-safe-top pb-safe-bottom ds-modal-backdrop overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl min-w-0 ds-card overflow-hidden my-2 sm:my-6 max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 ds-bar border-b-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="ds-icon-box w-8 h-8 flex items-center justify-center bg-[var(--ds-accent-soft)] text-[var(--ds-accent)] border border-[var(--ds-chip-active-border)]/40 shrink-0">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <h2 className="text-sm sm:text-base font-extrabold text-[var(--ds-text)] truncate">
              Filtrar Jogos
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-[12px] text-[var(--ds-text-muted)] hover:text-[var(--ds-text)] hover:bg-[var(--ds-hover-tint)] transition-colors cursor-pointer shrink-0"
            aria-label="Fechar filtros"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-5 overflow-y-auto min-w-0">
          {/* Status / Coleção */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold text-[var(--ds-text)]">
              Status & Coleção
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {STATUS_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const isSelected = draft.status === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setDraft((prev) => ({ ...prev, status: opt.value }))}
                    className={`min-h-[44px] px-3 py-2 text-xs flex items-center justify-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                      isSelected ? 'ds-chip-active' : 'ds-chip'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected ? 'text-[var(--ds-accent)]' : opt.iconColor
                      }`}
                    />
                    <span className="truncate">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ordenação */}
          <div className="space-y-2.5 pt-4 ds-divider-top">
            <h3 className="text-xs font-extrabold text-[var(--ds-text)] flex items-center gap-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-[var(--ds-accent)]" />
              <span>Ordenar por</span>
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {SORT_OPTIONS.map((opt) => {
                const isSelected = draft.sortBy === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setDraft((prev) => ({ ...prev, sortBy: opt.value }))}
                    className={`min-h-[42px] px-3 py-2 text-xs text-center whitespace-nowrap transition-all cursor-pointer ${
                      isSelected ? 'ds-chip-active' : 'ds-chip'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gênero */}
          <div className="space-y-2.5 pt-4 ds-divider-top">
            <h3 className="text-xs font-extrabold text-[var(--ds-text)]">
              Gênero
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {genresList.map((genre) => {
                const isSelected = draft.genre === genre;
                return (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => setDraft((prev) => ({ ...prev, genre }))}
                    className={`min-h-[38px] px-3 py-1.5 text-xs whitespace-nowrap transition-all cursor-pointer ${
                      isSelected ? 'ds-chip-active' : 'ds-chip'
                    }`}
                  >
                    {genre === 'all' ? 'Todos' : genre}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Plataforma */}
          <div className="space-y-2.5 pt-4 ds-divider-top">
            <h3 className="text-xs font-extrabold text-[var(--ds-text)]">
              Plataforma
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {platformsList.map((platform) => {
                const isSelected = draft.platform === platform;
                return (
                  <button
                    key={platform}
                    type="button"
                    onClick={() => setDraft((prev) => ({ ...prev, platform }))}
                    className={`min-h-[38px] px-3 py-1.5 text-xs whitespace-nowrap transition-all cursor-pointer ${
                      isSelected ? 'ds-chip-active' : 'ds-chip'
                    }`}
                  >
                    {platform === 'all' ? 'Todas' : platform}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-2.5 px-4 sm:px-6 py-3.5 ds-bar border-t-2 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            disabled={!hasDraftFilters}
            className="ds-btn-secondary min-h-[44px] px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Limpar</span>
          </button>

          <button
            type="button"
            onClick={handleApply}
            className="ds-btn-primary min-h-[44px] flex-1 sm:flex-initial px-5 py-2 text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Check className="w-4 h-4 shrink-0" />
            <span className="tabular-nums">
              Ver {previewCount} {previewCount === 1 ? 'jogo' : 'jogos'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
