import React from 'react';
import { useStore } from '../../context/StoreContext';
import { formatLocalDateDisplay } from '../../utils/date';
import { ListCoverStrip } from '../ListCoverStrip';
import {
  Play,
  Heart,
  ChevronRight,
  ListChecks,
  CheckCircle2,
  Bookmark,
} from 'lucide-react';

export const ViewOverview: React.FC = () => {
  const {
    userStatuses,
    lists,
    getGameById,
    setActiveView,
    setSelectedListId,
    openGamesWithFilter,
  } = useStore();

  const statusesList = Object.values(userStatuses);
  const playingCount = statusesList.filter((s) => s.status === 'playing').length;
  const completedCount = statusesList.filter((s) => s.status === 'completed').length;
  const backlogCount = statusesList.filter((s) => s.status === 'backlog').length;
  const favoritesCount = statusesList.filter((s) => s.isFavorite).length;

  const recentLists = lists.slice(0, 2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-8 space-y-7 min-w-0">
      {/* Quick KPI Summary Cards: Jogando, Zerados, Backlog, Favoritos */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5 min-w-0">
        <button
          type="button"
          onClick={() => openGamesWithFilter({ status: 'playing' })}
          className="ds-card-interactive min-h-[44px] p-4 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-bold text-[var(--ds-text-muted)]">
            <span>Jogando</span>
            <span className="ds-icon-box p-1.5 bg-[var(--ds-tint-blue)] text-[var(--ds-blue)]">
              <Play className="w-4 h-4" />
            </span>
          </div>
          <span className="text-2xl font-bold font-mono tabular-nums text-[var(--ds-text)] mt-1.5 block">
            {playingCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => openGamesWithFilter({ status: 'completed' })}
          className="ds-card-interactive min-h-[44px] p-4 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-bold text-[var(--ds-text-muted)]">
            <span>Zerados</span>
            <span className="ds-icon-box p-1.5 bg-[var(--ds-tint-mint)] text-[var(--ds-mint)]">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <span className="text-2xl font-bold font-mono tabular-nums text-[var(--ds-text)] mt-1.5 block">
            {completedCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => openGamesWithFilter({ status: 'backlog' })}
          className="ds-card-interactive min-h-[44px] p-4 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-bold text-[var(--ds-text-muted)]">
            <span>Backlog</span>
            <span className="ds-icon-box p-1.5 bg-[var(--ds-tint-orange)] text-[var(--ds-orange)]">
              <Bookmark className="w-4 h-4" />
            </span>
          </div>
          <span className="text-2xl font-bold font-mono tabular-nums text-[var(--ds-text)] mt-1.5 block">
            {backlogCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => openGamesWithFilter({ status: 'favorites' })}
          className="ds-card-interactive min-h-[44px] p-4 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-bold text-[var(--ds-text-muted)]">
            <span>Favoritos</span>
            <span className="ds-icon-box p-1.5 bg-[var(--ds-tint-coral)] text-[var(--ds-coral)]">
              <Heart className="w-4 h-4" />
            </span>
          </div>
          <span className="text-2xl font-bold font-mono tabular-nums text-[var(--ds-text)] mt-1.5 block">
            {favoritesCount}
          </span>
        </button>
      </section>

      {/* Listas de Jogos (últimas 2) */}
      <section className="space-y-4 min-w-0">
        <div className="flex items-center justify-between gap-2 pb-3 ds-divider">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="ds-section-icon p-2 shrink-0">
              <ListChecks className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-extrabold text-[var(--ds-text)] tracking-tight truncate">
                Listas de Jogos
              </h2>
              <p className="text-xs text-[var(--ds-text-muted)] truncate">
                Coleções temáticas e rankings recentes
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedListId(null);
              setActiveView('lists');
            }}
            className="ds-btn-secondary min-h-[42px] px-3 text-xs flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <span className="tabular-nums">Explorar ({lists.length})</span>
            <ChevronRight className="w-4 h-4 text-[var(--ds-accent)]" />
          </button>
        </div>

        {recentLists.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {recentLists.map((list) => (
              <div
                key={list.id}
                onClick={() => {
                  setSelectedListId(list.id);
                  setActiveView('lists');
                }}
                className="ds-card-interactive p-4 sm:p-5 cursor-pointer group flex flex-col justify-between min-w-0"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--ds-text-muted)] mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {list.isRanked && (
                        <span className="text-[11px] font-bold text-[var(--ds-accent)] shrink-0">
                          Ranking ·
                        </span>
                      )}
                      <span className="font-mono text-[11px] tabular-nums text-[var(--ds-text-muted)] truncate">
                        {formatLocalDateDisplay(list.updatedAt)}
                      </span>
                    </div>
                    <span className="tabular-nums font-mono text-xs font-bold text-[var(--ds-purple)] shrink-0">
                      {list.items.length} {list.items.length === 1 ? 'jogo' : 'jogos'}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[var(--ds-text)] group-hover:text-[var(--ds-accent)] transition-colors truncate">
                    {list.title}
                  </h3>

                  <ListCoverStrip items={list.items} getGameById={getGameById} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="ds-card p-6 text-center text-xs text-[var(--ds-text-muted)]">
            Nenhuma lista criada ainda.
          </div>
        )}
      </section>
    </div>
  );
};
