import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useStore, DEFAULT_GAMES_FILTER } from '../../context/StoreContext';
import { GamesStatusFilter } from '../../types';
import { GameCard } from '../GameCard';
import { ConfirmModal } from '../modals/ConfirmModal';
import { GamesFilterModal, filterAndSortGames } from '../modals/GamesFilterModal';
import { InfiniteScrollTrigger } from '../InfiniteScrollTrigger';
import {
  Search,
  Plus,
  Gamepad2,
  CheckSquare,
  Trash2,
  Check,
  SlidersHorizontal,
  X,
} from 'lucide-react';

const BATCH_SIZE = 10;

const STATUS_LABELS: Record<GamesStatusFilter, string> = {
  all: 'Todos',
  playing: 'Jogando',
  backlog: 'Backlog',
  completed: 'Zerados',
  wishlist: 'Desejo',
  favorites: 'Favoritos',
  paused: 'Pausado',
  dropped: 'Abandonado',
};

const SORT_LABELS = {
  rating_desc: 'Maior Nota',
  year_desc: 'Ano Mais Recente',
  year_asc: 'Ano Mais Antigo',
  title_asc: 'Título (A–Z)',
};

export const ViewGames: React.FC = () => {
  const {
    games,
    userStatuses,
    gamesFilter,
    setGamesFilter,
    resetGamesFilter,
    setIsCustomGameModalOpen,
    deleteGames,
    removeGamesStatus,
    unfavoriteGames,
  } = useStore();

  const [search, setSearch] = useState('');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    onConfirm: () => void;
  } | null>(null);

  const filteredGames = useMemo(
    () => filterAndSortGames(games, userStatuses, gamesFilter, search),
    [games, userStatuses, gamesFilter, search]
  );

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (gamesFilter.status !== 'all') count++;
    if (gamesFilter.genre !== 'all') count++;
    if (gamesFilter.platform !== 'all') count++;
    if (gamesFilter.sortBy !== DEFAULT_GAMES_FILTER.sortBy) count++;
    return count;
  }, [gamesFilter]);

  const activeFilterSummary = useMemo(() => {
    const parts: string[] = [];
    if (gamesFilter.status !== 'all') parts.push(STATUS_LABELS[gamesFilter.status]);
    if (gamesFilter.genre !== 'all') parts.push(gamesFilter.genre);
    if (gamesFilter.platform !== 'all') parts.push(gamesFilter.platform);
    if (gamesFilter.sortBy !== DEFAULT_GAMES_FILTER.sortBy) {
      parts.push(SORT_LABELS[gamesFilter.sortBy]);
    }
    return parts;
  }, [gamesFilter]);

  useEffect(() => {
    setVisibleCount(BATCH_SIZE);
    setSelectedIds([]);
  }, [search, gamesFilter]);

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => prev + BATCH_SIZE);
  }, []);

  const visibleGames = filteredGames.slice(0, visibleCount);

  const toggleSelect = (gameId: string) => {
    setSelectedIds((prev) =>
      prev.includes(gameId) ? prev.filter((id) => id !== gameId) : [...prev, gameId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredGames.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredGames.map((g) => g.id));
    }
  };

  const handleBulkAction = () => {
    if (selectedIds.length === 0) return;

    if (gamesFilter.status === 'favorites') {
      setConfirmModal({
        isOpen: true,
        title: 'Remover dos Favoritos',
        message: `Deseja remover ${selectedIds.length} ${
          selectedIds.length === 1 ? 'jogo' : 'jogos'
        } dos seus favoritos?`,
        confirmLabel: 'Remover dos Favoritos',
        onConfirm: () => {
          unfavoriteGames(selectedIds);
          setSelectedIds([]);
          setIsSelectionMode(false);
        },
      });
      return;
    }

    if (gamesFilter.status !== 'all') {
      const label = STATUS_LABELS[gamesFilter.status];
      setConfirmModal({
        isOpen: true,
        title: `Remover de ${label}`,
        message: `Deseja remover o status "${label}" de ${selectedIds.length} ${
          selectedIds.length === 1 ? 'jogo' : 'jogos'
        }? Eles continuarão disponíveis na lista completa.`,
        confirmLabel: 'Remover Status',
        onConfirm: () => {
          removeGamesStatus(selectedIds);
          setSelectedIds([]);
          setIsSelectionMode(false);
        },
      });
      return;
    }

    setConfirmModal({
      isOpen: true,
      title: 'Excluir Jogos',
      message: `Deseja realmente excluir ${selectedIds.length} ${
        selectedIds.length === 1 ? 'jogo' : 'jogos'
      }? Eles serão removidos da biblioteca, listas e estórias associadas.`,
      confirmLabel: 'Excluir Jogos',
      onConfirm: () => {
        deleteGames(selectedIds);
        setSelectedIds([]);
        setIsSelectionMode(false);
      },
    });
  };

  const bulkActionLabel =
    gamesFilter.status === 'favorites' || gamesFilter.status !== 'all'
      ? `Remover (${selectedIds.length})`
      : `Excluir (${selectedIds.length})`;

  const handleClearAll = () => {
    setSearch('');
    resetGamesFilter();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 space-y-5 pb-8 min-w-0">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 ds-divider min-w-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="ds-icon-box p-2.5 bg-[#E4F6EE] border border-[#16805A]/25 text-[#16805A] shrink-0">
            <Gamepad2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ds-text)] tracking-tight truncate">
              Jogos
            </h2>
            <p className="text-xs text-[var(--ds-text-muted)] mt-0.5 font-mono tabular-nums truncate">
              <strong className="text-[var(--ds-text)]">{filteredGames.length}</strong> de{' '}
              <strong className="text-[var(--ds-text)]">{games.length}</strong>{' '}
              {games.length === 1 ? 'jogo' : 'jogos'}
              {gamesFilter.status !== 'all' && ` · ${STATUS_LABELS[gamesFilter.status]}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {filteredGames.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setIsSelectionMode(!isSelectionMode);
                setSelectedIds([]);
              }}
              className={`min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer ${
                isSelectionMode ? 'ds-chip-active' : 'ds-btn-secondary'
              }`}
              title={isSelectionMode ? 'Cancelar seleção' : 'Selecionar vários'}
              aria-label={isSelectionMode ? 'Cancelar seleção' : 'Selecionar vários'}
            >
              <CheckSquare className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsCustomGameModalOpen(true)}
            className="ds-btn-primary min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            title="Cadastrar Jogo"
            aria-label="Cadastrar Jogo"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Multi-select Action Bar */}
      {isSelectionMode && filteredGames.length > 0 && (
        <div className="ds-chip-active flex flex-wrap items-center justify-between gap-3 p-3.5 text-xs min-w-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleSelectAll}
              className="min-h-[44px] flex items-center gap-2 text-[var(--ds-text)] font-bold cursor-pointer"
            >
              <div
                className={`w-5 h-5 rounded-[6px] border-2 flex items-center justify-center ${
                  selectedIds.length === filteredGames.length
                    ? 'bg-[var(--ds-accent)] border-[var(--ds-accent-dark)] text-white'
                    : 'border-[var(--ds-card-border)] bg-[var(--ds-input-bg)]'
                }`}
              >
                {selectedIds.length === filteredGames.length && (
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                )}
              </div>
              <span>
                {selectedIds.length === filteredGames.length
                  ? 'Desmarcar Todos'
                  : 'Selecionar Todos'}
              </span>
            </button>

            <span className="text-[var(--ds-text-muted)] font-mono tabular-nums">
              <strong className="text-[var(--ds-accent-dark)]">{selectedIds.length}</strong>/
              {filteredGames.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsSelectionMode(false);
                setSelectedIds([]);
              }}
              className="ds-btn-secondary min-h-[44px] px-3 py-2 text-xs cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleBulkAction}
              disabled={selectedIds.length === 0}
              className="ds-btn-danger min-h-[44px] flex items-center gap-1.5 px-3.5 py-2 text-xs cursor-pointer"
            >
              <Trash2 className="w-4 h-4 shrink-0" />
              <span className="tabular-nums">{bulkActionLabel}</span>
            </button>
          </div>
        </div>
      )}

      {/* Search + Single Filter Modal Button */}
      <div className="ds-card p-3.5 space-y-2.5 min-w-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[var(--ds-placeholder)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar título, estúdio, gênero..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ds-input min-h-[44px] w-full pl-10 pr-9 py-2 text-xs sm:text-sm"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-[8px] text-[var(--ds-text-muted)] hover:text-[var(--ds-text)] cursor-pointer"
                aria-label="Limpar busca"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsFilterModalOpen(true)}
            className={`min-h-[44px] px-4 py-2 text-xs font-bold flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              activeFiltersCount > 0 ? 'ds-chip-active' : 'ds-btn-secondary'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4 shrink-0" />
            <span>Filtrar</span>
            {activeFiltersCount > 0 && (
              <span className="font-mono tabular-nums text-[11px] font-extrabold text-white bg-[var(--ds-accent)] px-1.5 py-0.5 rounded-[8px] leading-none">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        {/* Clean active filters summary line */}
        {(activeFilterSummary.length > 0 || search.trim()) && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 ds-divider-top text-xs">
            <div className="text-[var(--ds-text-muted)] font-medium truncate">
              {activeFilterSummary.length > 0 ? (
                <span>
                  Filtros:{' '}
                  <strong className="text-[var(--ds-text)]">
                    {activeFilterSummary.join(' · ')}
                  </strong>
                </span>
              ) : (
                <span>
                  Busca: <strong className="text-[var(--ds-text)]">"{search.trim()}"</strong>
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleClearAll}
              className="min-h-[36px] px-2 font-bold text-[var(--ds-accent)] hover:text-[var(--ds-accent-dark)] underline underline-offset-2 shrink-0 cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>

      {/* Grid */}
      {filteredGames.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {visibleGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                isSelectionMode={isSelectionMode}
                isSelected={selectedIds.includes(game.id)}
                onToggleSelect={() => toggleSelect(game.id)}
              />
            ))}
          </div>

          <InfiniteScrollTrigger
            visibleCount={visibleCount}
            totalItems={filteredGames.length}
            batchSize={BATCH_SIZE}
            onLoadMore={loadMore}
            itemLabel="jogos"
          />
        </div>
      ) : (
        <div className="ds-card text-center py-14 px-4">
          <Gamepad2 className="w-12 h-12 text-[var(--ds-text-muted)] mx-auto mb-3" />
          <h3 className="text-base font-extrabold text-[var(--ds-text)]">
            Nenhum jogo encontrado
          </h3>
          <p className="text-xs text-[var(--ds-text-muted)] max-w-sm mx-auto mt-1 mb-5">
            {activeFiltersCount > 0 || search.trim()
              ? 'Tente ajustar os filtros ou cadastre esse título manualmente.'
              : 'Você pode cadastrar seu primeiro jogo agora mesmo com capa, ano e estúdio!'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {(activeFiltersCount > 0 || search.trim()) && (
              <button
                type="button"
                onClick={handleClearAll}
                className="ds-btn-secondary min-h-[44px] px-4 py-2 text-xs cursor-pointer"
              >
                Limpar Filtros
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsCustomGameModalOpen(true)}
              className="ds-btn-primary min-h-[44px] px-5 py-2 text-xs cursor-pointer"
            >
              + Cadastrar Jogo
            </button>
          </div>
        </div>
      )}

      {/* Filter Modal */}
      <GamesFilterModal
        isOpen={isFilterModalOpen}
        initialFilter={gamesFilter}
        games={games}
        userStatuses={userStatuses}
        search={search}
        onApply={setGamesFilter}
        onClose={() => setIsFilterModalOpen(false)}
      />

      {/* Bulk Confirm Modal */}
      {confirmModal && (
        <ConfirmModal
          isOpen={confirmModal.isOpen}
          title={confirmModal.title}
          message={confirmModal.message}
          confirmLabel={confirmModal.confirmLabel || 'Confirmar'}
          cancelLabel="Cancelar"
          variant="danger"
          onConfirm={confirmModal.onConfirm}
          onCancel={() => setConfirmModal(null)}
        />
      )}
    </div>
  );
};
