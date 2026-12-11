import React, { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import { Search, X, Plus, Check } from 'lucide-react';

export const AddGameToListModal: React.FC = () => {
  const {
    addGameToListModalListId,
    closeAddGameToListModal,
    getListById,
    games,
    addGameToList,
    setIsCustomGameModalOpen,
  } = useStore();

  const [search, setSearch] = useState('');
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [note, setNote] = useState('');

  const targetList = addGameToListModalListId ? getListById(addGameToListModalListId) : null;

  const filteredGames = useMemo(() => {
    if (!search.trim()) return games.slice(0, 16);
    const q = search.toLowerCase();
    return games
      .filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.developer.toLowerCase().includes(q) ||
          g.genres.some((genre) => genre.toLowerCase().includes(q))
      )
      .slice(0, 24);
  }, [games, search]);

  if (!addGameToListModalListId || !targetList) return null;

  const existingGameIds = new Set(targetList.items.map((i) => i.gameId));

  const handleAddGame = (gameId: string) => {
    addGameToList(targetList.id, gameId, note);
    setSelectedGameId(null);
    setNote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 pt-safe-top ds-modal-backdrop overflow-y-auto"
      onClick={closeAddGameToListModal}
    >
      <div
        className="relative w-full max-w-2xl min-w-0 ds-card overflow-hidden my-2 sm:my-6 max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 ds-bar border-b-2 shrink-0">
          <div className="min-w-0 flex-1 pr-2">
            <h2 className="text-sm sm:text-base font-extrabold text-[var(--ds-text)] truncate">
              Adicionar Jogos à Lista
            </h2>
            <p className="text-xs text-[#D96500] font-bold truncate">
              Lista: {targetList.title}
            </p>
          </div>
          <button
            type="button"
            onClick={closeAddGameToListModal}
            className="ds-btn-secondary min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Fechar modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search bar */}
        <div className="p-4 ds-divider bg-[#F7F3E2] shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--ds-placeholder)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar título, estúdio ou gênero..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ds-input min-h-[44px] w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm"
              autoFocus
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 mt-2.5 text-xs text-[var(--ds-text-muted)]">
            <span className="tabular-nums font-mono font-bold">{filteredGames.length} jogos encontrados</span>
            <button
              type="button"
              onClick={() => {
                closeAddGameToListModal();
                setIsCustomGameModalOpen(true);
              }}
              className="min-h-[40px] flex items-center text-[#D96500] hover:text-[var(--ds-accent-dark)] font-bold underline underline-offset-2 cursor-pointer"
            >
              Cadastrar jogo personalizado
            </button>
          </div>
        </div>

        {/* Note input */}
        {selectedGameId && (
          <div className="p-3 bg-[var(--ds-accent-soft)] ds-divider flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
            <input
              type="text"
              placeholder="Anotação na lista (opcional)..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="ds-input min-h-[44px] flex-1 min-w-0 w-full px-3 py-2 text-xs"
            />
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleAddGame(selectedGameId)}
                className="ds-btn-primary min-h-[44px] flex-1 sm:flex-initial px-4 py-2 text-xs cursor-pointer"
              >
                Confirmar
              </button>
              <button
                type="button"
                onClick={() => setSelectedGameId(null)}
                className="ds-btn-secondary min-h-[44px] px-3 py-2 text-xs cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        {/* Results */}
        <div className="p-4 overflow-y-auto space-y-2 flex-1 min-w-0">
          {filteredGames.map((game) => {
            const isAlreadyInList = existingGameIds.has(game.id);

            return (
              <div
                key={game.id}
                className={`p-2.5 ds-inset flex items-center justify-between gap-3 transition-colors min-w-0 ${
                  isAlreadyInList ? 'opacity-65' : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-10 h-14 rounded-[8px] overflow-hidden bg-[var(--ds-surface-soft)] shrink-0 border border-[var(--ds-card-border)]">
                    <img
                      src={game.coverUrl}
                      alt={game.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-extrabold text-[var(--ds-text)] truncate">{game.title}</h4>
                    <div className="flex items-center gap-2 text-xs text-[var(--ds-text-muted)] mt-0.5">
                      <span className="font-mono tabular-nums">{game.releaseYear}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{game.developer}</span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  {isAlreadyInList ? (
                    <span className="inline-flex items-center gap-1 text-xs text-[#16805A] font-bold px-2.5 py-1.5 rounded-[10px] bg-[#E4F6EE] border border-[#16805A]/25">
                      <Check className="w-3.5 h-3.5" />
                      <span>Na lista</span>
                    </span>
                  ) : selectedGameId === game.id ? (
                    <span className="text-xs font-extrabold text-[#D96500]">Com nota...</span>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedGameId(game.id)}
                        className="ds-btn-secondary min-h-[42px] px-2.5 py-1.5 text-xs cursor-pointer hidden sm:inline-flex items-center"
                      >
                        Com nota
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAddGame(game.id)}
                        className="ds-btn-primary min-h-[42px] flex items-center gap-1 px-3 py-1.5 text-xs cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Adicionar</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 ds-bar border-t-2 flex justify-end shrink-0">
          <button
            type="button"
            onClick={closeAddGameToListModal}
            className="ds-btn-secondary min-h-[44px] px-5 py-2 text-xs cursor-pointer"
          >
            Concluir
          </button>
        </div>
      </div>
    </div>
  );
};
