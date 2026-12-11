import React, { useState, useEffect, useCallback } from 'react';
import { useStore } from '../../context/StoreContext';
import { GameCard } from '../GameCard';
import { StarRating } from '../StarRating';
import { StatusBadge } from '../StatusBadge';
import { ConfirmModal } from '../modals/ConfirmModal';
import { InfiniteScrollTrigger } from '../InfiniteScrollTrigger';
import { formatLocalDateDisplay } from '../../utils/date';
import {
  Plus,
  Edit2,
  Trash2,
  ChevronUp,
  ChevronDown,
  LayoutGrid,
  List as ListIcon,
  Award,
  Gamepad2,
  Globe,
  CheckSquare,
  Check,
  ArrowLeft,
  ListChecks,
} from 'lucide-react';

const BATCH_SIZE = 10;

export const ViewLists: React.FC = () => {
  const {
    lists,
    selectedListId,
    setSelectedListId,
    getListById,
    getGameById,
    getGameStatus,
    openAddGameToListModal,
    openListModal,
    removeGameFromList,
    removeGamesFromList,
    deleteList,
    deleteLists,
    reorderListGames,
    openGameModal,
    setIsImportBackloggdModalOpen,
  } = useStore();

  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const [isSelectingGames, setIsSelectingGames] = useState(false);
  const [selectedGameIds, setSelectedGameIds] = useState<string[]>([]);

  const [isSelectingLists, setIsSelectingLists] = useState(false);
  const [selectedListIds, setSelectedListIds] = useState<string[]>([]);

  const [visibleListsCount, setVisibleListsCount] = useState(BATCH_SIZE);
  const [visibleGamesCount, setVisibleGamesCount] = useState(BATCH_SIZE);

  const [confirmState, setConfirmState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    onConfirm: () => void;
  } | null>(null);

  const selectedList = selectedListId ? getListById(selectedListId) : null;

  useEffect(() => {
    setVisibleGamesCount(BATCH_SIZE);
    setIsSelectingGames(false);
    setSelectedGameIds([]);
  }, [selectedList?.id]);

  const loadMoreLists = useCallback(() => {
    setVisibleListsCount((prev) => prev + BATCH_SIZE);
  }, []);

  const loadMoreGames = useCallback(() => {
    setVisibleGamesCount((prev) => prev + BATCH_SIZE);
  }, []);

  const toggleGameSelection = (gameId: string) => {
    setSelectedGameIds((prev) =>
      prev.includes(gameId) ? prev.filter((id) => id !== gameId) : [...prev, gameId]
    );
  };

  const toggleSelectAllGames = () => {
    if (!selectedList) return;
    if (selectedGameIds.length === selectedList.items.length) {
      setSelectedGameIds([]);
    } else {
      setSelectedGameIds(selectedList.items.map((i) => i.gameId));
    }
  };

  const handleBulkRemoveGames = () => {
    if (!selectedList || selectedGameIds.length === 0) return;
    setConfirmState({
      isOpen: true,
      title: 'Remover Jogos da Lista',
      message: `Deseja realmente remover ${selectedGameIds.length} ${selectedGameIds.length === 1 ? 'jogo' : 'jogos'} desta lista? Os jogos continuarão no seu catálogo geral.`,
      confirmLabel: 'Remover da Lista',
      onConfirm: () => {
        removeGamesFromList(selectedList.id, selectedGameIds);
        setSelectedGameIds([]);
        setIsSelectingGames(false);
      },
    });
  };

  const handleDeleteCurrentList = () => {
    if (!selectedList) return;
    setConfirmState({
      isOpen: true,
      title: 'Excluir Lista',
      message: `Deseja realmente excluir a lista "${selectedList.title}"?`,
      confirmLabel: 'Excluir Lista',
      onConfirm: () => {
        deleteList(selectedList.id);
      },
    });
  };

  const toggleListSelection = (listId: string) => {
    setSelectedListIds((prev) =>
      prev.includes(listId) ? prev.filter((id) => id !== listId) : [...prev, listId]
    );
  };

  const toggleSelectAllLists = () => {
    if (selectedListIds.length === lists.length) {
      setSelectedListIds([]);
    } else {
      setSelectedListIds(lists.map((l) => l.id));
    }
  };

  const handleBulkDeleteLists = () => {
    if (selectedListIds.length === 0) return;
    setConfirmState({
      isOpen: true,
      title: 'Excluir Listas Selecionadas',
      message: `Deseja realmente excluir ${selectedListIds.length} ${selectedListIds.length === 1 ? 'lista' : 'listas'} de jogos?`,
      confirmLabel: 'Excluir Listas',
      onConfirm: () => {
        deleteLists(selectedListIds);
        setSelectedListIds([]);
        setIsSelectingLists(false);
      },
    });
  };

  const visibleLists = lists.slice(0, visibleListsCount);
  const selectedListItems = selectedList?.items || [];
  const visibleListGames = selectedListItems.slice(0, visibleGamesCount);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-5 pb-8 min-w-0">
      <div className="rounded-2xl border border-white/5 bg-[#121824] p-4 sm:p-7 min-w-0">
        {selectedList ? (
          /* Selected Game List View */
          <div className="space-y-6 min-w-0">
            {/* Back & Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-white/5 min-w-0">
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedListId(null);
                    setIsSelectingGames(false);
                  }}
                  className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 mb-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Todas as Listas</span>
                </button>

                <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                  <h2 className="text-xl sm:text-3xl font-display font-extrabold text-white tracking-tight break-words">
                    {selectedList.title}
                  </h2>
                  {selectedList.isRanked && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      <Award className="w-3.5 h-3.5" />
                      <span>Ranqueada</span>
                    </span>
                  )}
                </div>

                {selectedList.description && (
                  <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mt-1.5 leading-relaxed">
                    {selectedList.description}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-2 font-mono tabular-nums">
                  <span>{selectedList.items.length} {selectedList.items.length === 1 ? 'jogo' : 'jogos'}</span>
                  <span aria-hidden="true">·</span>
                  <span>Atualizada em {formatLocalDateDisplay(selectedList.updatedAt)}</span>
                </div>
              </div>

              {/* Compact Icon-Only Action Toolbar */}
              <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                <div className="flex items-center gap-1 p-1 bg-[#090D14] rounded-xl border border-white/10">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'grid' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                    }`}
                    title="Visualização em Pôsteres"
                    aria-label="Grade de pôsteres"
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'table' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                    }`}
                    title="Visualização em Tabela"
                    aria-label="Tabela"
                  >
                    <ListIcon className="w-4 h-4" />
                  </button>
                </div>

                {selectedList.items.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsSelectingGames(!isSelectingGames);
                      setSelectedGameIds([]);
                    }}
                    className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                      isSelectingGames
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-[#090D14] text-slate-300 hover:text-white hover:bg-white/10 border border-white/10'
                    }`}
                    title={isSelectingGames ? 'Cancelar seleção' : 'Selecionar jogos'}
                    aria-label={isSelectingGames ? 'Cancelar seleção' : 'Selecionar jogos'}
                  >
                    <CheckSquare className="w-4 h-4 shrink-0" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => openListModal(selectedList)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-300 hover:text-white bg-[#090D14] hover:bg-white/10 border border-white/10 rounded-xl transition-colors cursor-pointer"
                  title="Editar detalhes da lista"
                  aria-label="Editar lista"
                >
                  <Edit2 className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleDeleteCurrentList}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 rounded-xl transition-colors cursor-pointer border border-rose-500/20"
                  title="Excluir esta lista"
                  aria-label="Excluir lista"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => openAddGameToListModal(selectedList.id)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-sm transition-all cursor-pointer"
                  title="Adicionar jogo à lista"
                  aria-label="Adicionar jogo"
                >
                  <Plus className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>

            {/* Multi-select Bar */}
            {isSelectingGames && selectedList.items.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-xs">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={toggleSelectAllGames}
                    className="min-h-[44px] flex items-center gap-2 text-indigo-300 hover:text-white font-medium cursor-pointer"
                  >
                    <div
                      className={`w-5 h-5 rounded border flex items-center justify-center ${
                        selectedGameIds.length === selectedList.items.length
                          ? 'bg-indigo-600 border-indigo-400 text-white'
                          : 'border-white/30 bg-black/40'
                      }`}
                    >
                      {selectedGameIds.length === selectedList.items.length && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                    <span>
                      {selectedGameIds.length === selectedList.items.length
                        ? 'Desmarcar Todos'
                        : 'Selecionar Todos'}
                    </span>
                  </button>

                  <span className="text-slate-400 font-mono tabular-nums">
                    <strong className="text-white">{selectedGameIds.length}</strong>/{selectedList.items.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSelectingGames(false);
                      setSelectedGameIds([]);
                    }}
                    className="min-h-[44px] px-3 py-2 rounded-xl text-slate-300 hover:text-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={handleBulkRemoveGames}
                    disabled={selectedGameIds.length === 0}
                    className="min-h-[44px] flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 disabled:opacity-40 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="tabular-nums">Remover ({selectedGameIds.length})</span>
                  </button>
                </div>
              </div>
            )}

            {/* Games in List */}
            {selectedList.items.length === 0 ? (
              <div className="text-center py-16 px-4 bg-[#090D14] rounded-2xl border border-white/5">
                <Gamepad2 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                <h3 className="text-base font-semibold text-slate-200">
                  Esta lista ainda não possui jogos
                </h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-5">
                  Pesquise no catálogo local ou cadastre um jogo personalizado.
                </p>
                <button
                  type="button"
                  onClick={() => openAddGameToListModal(selectedList.id)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Adicionar Primeiro Jogo</span>
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                  {visibleListGames.map((item, idx) => {
                    const game = getGameById(item.gameId);
                    if (!game) return null;
                    const isSelected = selectedGameIds.includes(item.gameId);

                    return (
                      <div key={item.gameId} className="relative group/item min-w-0">
                        <GameCard
                          game={game}
                          rankIndex={selectedList.isRanked ? idx + 1 : undefined}
                          listNotes={item.notes}
                          variant="list"
                          isSelectionMode={isSelectingGames}
                          isSelected={isSelected}
                          onToggleSelect={() => toggleGameSelection(item.gameId)}
                        />

                        {!isSelectingGames && (
                          <div className="absolute top-1.5 right-1.5 opacity-100 md:opacity-0 md:group-hover/item:opacity-100 transition-opacity flex flex-col gap-1 z-20">
                            {selectedList.isRanked && idx > 0 && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  reorderListGames(selectedList.id, idx, idx - 1);
                                }}
                                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg bg-black/85 hover:bg-indigo-600 text-white shadow-md cursor-pointer"
                                title="Subir no ranking"
                              >
                                <ChevronUp className="w-4 h-4" />
                              </button>
                            )}
                            {selectedList.isRanked && idx < selectedList.items.length - 1 && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  reorderListGames(selectedList.id, idx, idx + 1);
                                }}
                                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg bg-black/85 hover:bg-indigo-600 text-white shadow-md cursor-pointer"
                                title="Descer no ranking"
                              >
                                <ChevronDown className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                                setConfirmState({
                                  isOpen: true,
                                  title: 'Remover Jogo da Lista',
                                  message: `Deseja remover "${game.title}" desta lista? O jogo continuará no seu catálogo.`,
                                  confirmLabel: 'Remover',
                                  onConfirm: () => removeGameFromList(selectedList.id, game.id),
                                });
                              }}
                              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg bg-black/85 hover:bg-rose-600 text-white shadow-lg transition-colors cursor-pointer"
                              title="Remover da lista"
                              aria-label={`Remover ${game.title} da lista`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <InfiniteScrollTrigger
                  visibleCount={visibleGamesCount}
                  totalItems={selectedListItems.length}
                  batchSize={BATCH_SIZE}
                  onLoadMore={loadMoreGames}
                  itemLabel="jogos"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="overflow-x-auto rounded-xl border border-white/5 bg-[#090D14]">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/5 bg-white/[0.02] text-slate-400 font-mono uppercase text-[10px]">
                        {isSelectingGames && (
                          <th className="py-3 px-3 w-10 text-center">
                            <input
                              type="checkbox"
                              checked={selectedGameIds.length === selectedList.items.length && selectedList.items.length > 0}
                              onChange={toggleSelectAllGames}
                              className="w-4 h-4 rounded border-white/20 bg-black/40 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                            />
                          </th>
                        )}
                        <th className="py-3 px-3 w-12 text-center">#</th>
                        <th className="py-3 px-3 w-14">Capa</th>
                        <th className="py-3 px-4 font-sans">Jogo & Estúdio</th>
                        <th className="py-3 px-4">Status & Avaliação</th>
                        <th className="py-3 px-4">Anotação</th>
                        <th className="py-3 px-3 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {visibleListGames.map((item, idx) => {
                        const game = getGameById(item.gameId);
                        if (!game) return null;
                        const status = getGameStatus(game.id);
                        const isSelected = selectedGameIds.includes(item.gameId);

                        return (
                          <tr
                            key={item.gameId}
                            onClick={() => {
                              if (isSelectingGames) {
                                toggleGameSelection(game.id);
                              } else {
                                openGameModal(game.id);
                              }
                            }}
                            className={`transition-colors cursor-pointer group ${
                              isSelected ? 'bg-indigo-950/30' : 'hover:bg-white/[0.04]'
                            }`}
                          >
                            {isSelectingGames && (
                              <td className="py-2.5 px-3 text-center" onClick={(e) => e.stopPropagation()}>
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={() => toggleGameSelection(game.id)}
                                  className="w-4 h-4 rounded border-white/20 bg-black/40 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                                />
                              </td>
                            )}

                            <td className="py-2.5 px-3 text-center font-mono tabular-nums font-bold text-slate-400">
                              {selectedList.isRanked ? (
                                <span className="text-amber-400">#{idx + 1}</span>
                              ) : (
                                <span className="text-slate-600">{idx + 1}</span>
                              )}
                            </td>

                            <td className="py-2.5 px-3">
                              <div className="w-10 h-14 rounded overflow-hidden bg-slate-900 border border-white/10 shrink-0">
                                <img
                                  src={game.coverUrl}
                                  alt={game.title}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </td>

                            <td className="py-2.5 px-4">
                              <span className="font-semibold text-white group-hover:text-indigo-400 transition-colors block">
                                {game.title}
                              </span>
                              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-0.5">
                                <span className="font-mono tabular-nums">{game.releaseYear}</span>
                                <span>·</span>
                                <span className="truncate max-w-[140px]">{game.developer}</span>
                              </div>
                            </td>

                            <td className="py-2.5 px-4">
                              <div className="space-y-1">
                                {status ? (
                                  <StatusBadge status={status.status} size="sm" />
                                ) : (
                                  <span className="text-slate-600 italic text-[11px]">Não registrado</span>
                                )}
                                {status?.rating ? (
                                  <StarRating rating={status.rating} size="sm" showNumeric={true} />
                                ) : null}
                              </div>
                            </td>

                            <td className="py-2.5 px-4">
                              {item.notes ? (
                                <span className="text-slate-300 italic text-[11px] block max-w-xs truncate">
                                  "{item.notes}"
                                </span>
                              ) : (
                                <span className="text-slate-600 text-[11px]">—</span>
                              )}
                            </td>

                            <td className="py-2.5 px-3 text-right">
                              <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                                {selectedList.isRanked && idx > 0 && (
                                  <button
                                    type="button"
                                    onClick={() => reorderListGames(selectedList.id, idx, idx - 1)}
                                    className="min-h-[36px] min-w-[36px] flex items-center justify-center hover:text-white text-slate-400 hover:bg-white/10 rounded-lg cursor-pointer"
                                  >
                                    <ChevronUp className="w-4 h-4" />
                                  </button>
                                )}
                                {selectedList.isRanked && idx < selectedList.items.length - 1 && (
                                  <button
                                    type="button"
                                    onClick={() => reorderListGames(selectedList.id, idx, idx + 1)}
                                    className="min-h-[36px] min-w-[36px] flex items-center justify-center hover:text-white text-slate-400 hover:bg-white/10 rounded-lg cursor-pointer"
                                  >
                                    <ChevronDown className="w-4 h-4" />
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    e.preventDefault();
                                    setConfirmState({
                                      isOpen: true,
                                      title: 'Remover Jogo da Lista',
                                      message: `Deseja remover "${game.title}" desta lista? O jogo continuará no seu catálogo.`,
                                      confirmLabel: 'Remover',
                                      onConfirm: () => removeGameFromList(selectedList.id, game.id),
                                    });
                                  }}
                                  className="min-h-[36px] min-w-[36px] flex items-center justify-center hover:text-rose-400 text-slate-500 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <InfiniteScrollTrigger
                  visibleCount={visibleGamesCount}
                  totalItems={selectedListItems.length}
                  batchSize={BATCH_SIZE}
                  onLoadMore={loadMoreGames}
                  itemLabel="jogos"
                />
              </div>
            )}
          </div>
        ) : (
          /* Root View: All Game Lists */
          <div className="space-y-5 min-w-0">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/5 min-w-0">
              <div className="min-w-0">
                <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-tight truncate">
                  Listas de Jogos
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-0.5 tabular-nums">
                  {lists.length} {lists.length === 1 ? 'lista cadastrada' : 'listas cadastradas'}
                </p>
              </div>

              {/* Compact Icon-Only Action Buttons */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsImportBackloggdModalOpen(true)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-indigo-400 hover:text-white bg-indigo-600/15 hover:bg-indigo-600/30 border border-indigo-500/30 rounded-xl transition-colors cursor-pointer"
                  title="Importar Backloggd"
                  aria-label="Importar Backloggd"
                >
                  <Globe className="w-4 h-4" />
                </button>

                {lists.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsSelectingLists(!isSelectingLists);
                      setSelectedListIds([]);
                    }}
                    className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                      isSelectingLists
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'text-slate-300 hover:text-white bg-[#090D14] hover:bg-white/10 border border-white/10'
                    }`}
                    title={isSelectingLists ? 'Cancelar seleção' : 'Selecionar listas'}
                    aria-label={isSelectingLists ? 'Cancelar seleção' : 'Selecionar listas'}
                  >
                    <CheckSquare className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => openListModal()}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors cursor-pointer"
                  title="Nova Lista de Jogos"
                  aria-label="Nova Lista"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {isSelectingLists && lists.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-xs">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={toggleSelectAllLists}
                    className="min-h-[44px] flex items-center gap-2 text-indigo-300 hover:text-white font-medium cursor-pointer"
                  >
                    <div
                      className={`w-5 h-5 rounded border flex items-center justify-center ${
                        selectedListIds.length === lists.length
                          ? 'bg-indigo-600 border-indigo-400 text-white'
                          : 'border-white/30 bg-black/40'
                      }`}
                    >
                      {selectedListIds.length === lists.length && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                    <span>
                      {selectedListIds.length === lists.length ? 'Desmarcar Todas' : 'Selecionar Todas'}
                    </span>
                  </button>

                  <span className="text-slate-400 font-mono tabular-nums">
                    <strong className="text-white">{selectedListIds.length}</strong>/{lists.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSelectingLists(false);
                      setSelectedListIds([]);
                    }}
                    className="min-h-[44px] px-3 py-2 rounded-xl text-slate-300 hover:text-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={handleBulkDeleteLists}
                    disabled={selectedListIds.length === 0}
                    className="min-h-[44px] flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 disabled:opacity-40 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="tabular-nums">Excluir ({selectedListIds.length})</span>
                  </button>
                </div>
              </div>
            )}

            {lists.length > 0 ? (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {visibleLists.map((list) => {
                    const isSelected = selectedListIds.includes(list.id);

                    return (
                      <div
                        key={list.id}
                        onClick={() => {
                          if (isSelectingLists) {
                            toggleListSelection(list.id);
                          } else {
                            setSelectedListId(list.id);
                          }
                        }}
                        className={`p-4 rounded-xl border transition-all cursor-pointer group space-y-2 min-w-0 ${
                          isSelected
                            ? 'bg-indigo-950/40 border-indigo-500 ring-2 ring-indigo-500'
                            : 'bg-[#090D14] hover:bg-[#161e2e] border-white/5 hover:border-white/15'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 min-w-0">
                          <div className="flex items-start gap-2.5 min-w-0 flex-1">
                            {isSelectingLists && (
                              <div
                                className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                                  isSelected ? 'bg-indigo-600 border-indigo-400 text-white' : 'border-white/30 bg-black/40'
                                }`}
                              >
                                {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                              </div>
                            )}

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                {list.isRanked && (
                                  <span className="inline-block text-[10px] font-semibold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                                    Ranking
                                  </span>
                                )}
                                <span className="text-[11px] font-mono tabular-nums text-slate-500">
                                  Atualizada em {formatLocalDateDisplay(list.updatedAt)}
                                </span>
                              </div>

                              <h4 className="text-sm sm:text-base font-semibold text-white group-hover:text-indigo-300 transition-colors truncate">
                                {list.title}
                              </h4>

                              {list.description && (
                                <p className="text-xs text-slate-400 truncate mt-0.5">
                                  {list.description}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="font-mono tabular-nums text-xs font-bold text-slate-300 bg-[#121824] px-2.5 py-1 rounded-lg border border-white/5">
                              {list.items.length} {list.items.length === 1 ? 'jogo' : 'jogos'}
                            </span>

                            {!isSelectingLists && (
                              <div
                                className="flex items-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <button
                                  type="button"
                                  onClick={() => openListModal(list)}
                                  className="min-h-[36px] min-w-[36px] flex items-center justify-center hover:text-white text-slate-400 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                                  title="Editar detalhes da lista"
                                  aria-label="Editar lista"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setConfirmState({
                                      isOpen: true,
                                      title: 'Excluir Lista',
                                      message: `Deseja realmente excluir a lista "${list.title}"?`,
                                      confirmLabel: 'Excluir Lista',
                                      onConfirm: () => deleteList(list.id),
                                    });
                                  }}
                                  className="min-h-[36px] min-w-[36px] flex items-center justify-center hover:text-rose-400 text-slate-500 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                                  title="Excluir lista"
                                  aria-label="Excluir lista"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <InfiniteScrollTrigger
                  visibleCount={visibleListsCount}
                  totalItems={lists.length}
                  batchSize={BATCH_SIZE}
                  onLoadMore={loadMoreLists}
                  itemLabel="listas"
                />
              </div>
            ) : (
              <div className="text-center py-12 px-4 bg-[#090D14] rounded-2xl border border-white/5">
                <ListChecks className="w-10 h-10 text-slate-600 mx-auto mb-2.5" />
                <p className="text-xs text-slate-400 mb-4">
                  Nenhuma lista de jogos criada ainda.
                </p>
                <button
                  type="button"
                  onClick={() => openListModal()}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Criar Primeira Lista</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {confirmState && (
        <ConfirmModal
          isOpen={confirmState.isOpen}
          title={confirmState.title}
          message={confirmState.message}
          confirmLabel={confirmState.confirmLabel || 'Excluir'}
          cancelLabel="Cancelar"
          variant="danger"
          onConfirm={confirmState.onConfirm}
          onCancel={() => setConfirmState(null)}
        />
      )}
    </div>
  );
};
