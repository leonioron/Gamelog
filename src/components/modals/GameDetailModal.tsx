import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { GameStatus } from '../../types';
import { StarRating } from '../StarRating';
import { STATUS_CONFIG, StatusBadge } from '../StatusBadge';
import { UpdateCoverModal } from './UpdateCoverModal';
import {
  X,
  Heart,
  Plus,
  Minus,
  Check,
  SlidersHorizontal,
  Layers,
  Gamepad2,
  Image as ImageIcon,
  BookOpen,
  ChevronRight,
} from 'lucide-react';

export const GameDetailModal: React.FC = () => {
  const {
    activeGameModalId,
    closeGameModal,
    openGameStory,
    getGameById,
    getGameStatus,
    getGameStory,
    updateGameStatus,
    toggleFavoriteGame,
    lists,
    addGameToList,
    showToast,
  } = useStore();

  const game = activeGameModalId ? getGameById(activeGameModalId) : null;
  const status = activeGameModalId ? getGameStatus(activeGameModalId) : undefined;
  const story = activeGameModalId ? getGameStory(activeGameModalId) : undefined;

  const [selectedStatus, setSelectedStatus] = useState<GameStatus>('backlog');
  const [rating, setRating] = useState<number>(0);
  const [review, setReview] = useState<string>('');
  const [hours, setHours] = useState<number | ''>('');
  const [selectedListToAdd, setSelectedListToAdd] = useState<string>('');
  const [listAddNote, setListAddNote] = useState<string>('');
  const [imgError, setImgError] = useState(false);
  const [isUpdateCoverOpen, setIsUpdateCoverOpen] = useState(false);

  useEffect(() => {
    if (status) {
      setSelectedStatus(status.status);
      setRating(status.rating || 0);
      setReview(status.review || '');
      setHours(status.hoursPlayed || '');
    } else {
      setSelectedStatus('backlog');
      setRating(0);
      setReview('');
      setHours('');
    }
    setImgError(false);
  }, [status, activeGameModalId]);

  if (!game || !activeGameModalId) return null;

  const handleSaveStatus = () => {
    updateGameStatus(
      game.id,
      selectedStatus,
      rating,
      review,
      hours === '' ? 0 : Number(hours),
      status?.isFavorite
    );
    showToast(`Status de "${game.title}" salvo!`);
  };

  const handleAddToList = () => {
    if (!selectedListToAdd) return;
    addGameToList(selectedListToAdd, game.id, listAddNote);
    setSelectedListToAdd('');
    setListAddNote('');
  };

  const stepHours = (delta: number) => {
    const current = hours === '' ? 0 : Number(hours);
    const next = Math.max(0, Math.round((current + delta) * 10) / 10);
    setHours(next);
  };

  const allStatuses: GameStatus[] = ['playing', 'completed', 'backlog', 'wishlist', 'paused', 'dropped'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 pt-safe-top ds-modal-backdrop overflow-y-auto"
      onClick={closeGameModal}
    >
      <div
        className="relative w-full max-w-4xl min-w-0 ds-card overflow-hidden my-2 sm:my-6 max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 ds-bar border-b-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs font-extrabold text-[#D96500] truncate">
              Detalhes do Jogo
            </span>
            <span aria-hidden="true" className="text-[var(--ds-text-muted)] shrink-0">·</span>
            <span className="text-xs text-[var(--ds-text-muted)] font-mono tabular-nums shrink-0">{game.releaseYear}</span>
          </div>
          <button
            type="button"
            onClick={closeGameModal}
            className="ds-btn-secondary min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Fechar detalhes do jogo"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 min-w-0">
          {/* Hero Cover & Info */}
          <div className="flex flex-col md:flex-row gap-5 sm:gap-6 min-w-0">
            <div className="w-36 sm:w-44 shrink-0 mx-auto md:mx-0">
              <div className="aspect-[3/4] rounded-[14px] overflow-hidden border-2 border-[var(--ds-card-border)] bg-[var(--ds-surface-soft)] relative shadow-sm">
                {!imgError ? (
                  <img
                    src={game.coverUrl}
                    alt={game.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[var(--ds-surface-soft)] text-[var(--ds-text-muted)]">
                    <Gamepad2 className="w-10 h-10 text-[#D96500]/70 mb-2" />
                    <span className="text-xs font-bold text-[var(--ds-text)]">{game.title}</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => toggleFavoriteGame(game.id)}
                  className={`absolute top-2 right-2 min-h-[42px] min-w-[42px] flex items-center justify-center ds-icon-box border-2 transition-all shadow-sm cursor-pointer ${
                    status?.isFavorite
                      ? 'bg-[#C93B62] border-[#F49BB3] text-white'
                      : 'bg-[var(--ds-input-bg)]/90 border-[var(--ds-card-border)] text-[var(--ds-text-muted)] hover:text-[#C93B62]'
                  }`}
                  title={status?.isFavorite ? 'Remover dos favoritos' : 'Favoritar jogo'}
                  aria-label="Favoritar jogo"
                >
                  <Heart className={`w-4 h-4 ${status?.isFavorite ? 'fill-white' : ''}`} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsUpdateCoverOpen(true)}
                className="ds-btn-secondary min-h-[44px] w-full mt-2.5 py-2 px-3 text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ImageIcon className="w-4 h-4 text-[#1D78B8] shrink-0" />
                <span>Atualizar Imagem</span>
              </button>
            </div>

            <div className="flex-1 min-w-0 flex flex-col justify-between gap-4">
              <div className="min-w-0">
                <h2 className="text-xl sm:text-3xl font-extrabold text-[var(--ds-text)] tracking-tight break-words leading-tight">
                  {game.title}
                </h2>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ds-text-muted)] mt-2">
                  <span className="font-bold text-[var(--ds-text)]">{game.developer}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{game.releaseYear}</span>
                  <span aria-hidden="true">·</span>
                  <span>{game.genres.join(', ')}</span>
                </div>

                <div className="mt-2 text-[11px] font-mono text-[var(--ds-text-muted)] break-words">
                  Plataformas: {game.platforms.join(' · ')}
                </div>

                {game.summary && (
                  <p className="text-sm text-[var(--ds-text)] mt-3.5 leading-relaxed line-clamp-4">
                    {game.summary}
                  </p>
                )}

                {/* Dedicated Button to "Estória do Jogo" */}
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => openGameStory(game.id)}
                    className={`min-h-[48px] w-full sm:w-auto px-4 py-2.5 flex items-center justify-between sm:justify-start gap-3 text-left cursor-pointer ${
                      story ? 'ds-btn-primary' : 'ds-btn-secondary'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BookOpen
                        className={`w-4 h-4 shrink-0 ${
                          story ? 'text-white' : 'text-[#7C44B8]'
                        }`}
                      />
                      <div className="min-w-0">
                        <span className="text-xs sm:text-sm font-extrabold block leading-tight">
                          Estória do Jogo
                        </span>
                        <span
                          className={`text-[11px] font-mono tabular-nums block ${
                            story ? 'text-white/90' : 'text-[var(--ds-text-muted)]'
                          }`}
                        >
                          {story
                            ? `${story.sections.length} ${
                                story.sections.length === 1 ? 'capítulo' : 'capítulos'
                              } disponíveis`
                            : 'Adicionar resumo e capítulos'}
                        </span>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${
                        story ? 'text-white' : 'text-[var(--ds-text-muted)]'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="pt-3.5 ds-divider-top flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-[var(--ds-text-muted)]">Status atual:</span>
                  {status ? (
                    <StatusBadge status={status.status} />
                  ) : (
                    <span className="text-xs text-[var(--ds-text-muted)] italic">Não registrado</span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-[var(--ds-text-muted)]">Sua nota:</span>
                  <StarRating
                    rating={rating}
                    interactive={true}
                    onChange={(newRating) => {
                      setRating(newRating);
                      updateGameStatus(
                        game.id,
                        selectedStatus,
                        newRating,
                        review,
                        hours === '' ? 0 : Number(hours),
                        status?.isFavorite
                      );
                    }}
                    showNumeric={true}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Tracker Form */}
          <div className="ds-inset p-4 sm:p-5 space-y-4 min-w-0">
            <h3 className="text-sm font-extrabold text-[var(--ds-text)] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#1D78B8] shrink-0" />
              <span>Registrar Status & Progresso</span>
            </h3>

            <div>
              <label className="block text-xs text-[var(--ds-text-muted)] mb-2 font-bold">
                Selecione o Status:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {allStatuses.map((s) => {
                  const cfg = STATUS_CONFIG[s];
                  const Icon = cfg.icon;
                  const isSelected = selectedStatus === s;

                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedStatus(s)}
                      className={`min-h-[44px] flex items-center justify-center gap-1.5 py-2 px-2.5 text-xs transition-all cursor-pointer ${
                        isSelected ? 'ds-chip-active' : 'ds-chip'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-[#D96500]' : cfg.color}`} />
                      <span className="truncate">{cfg.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hours Stepper (- / +) and Rating */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 min-w-0">
              <div className="min-w-0">
                <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
                  Horas Jogadas:
                </label>
                <div className="flex items-center gap-1.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => stepHours(-1)}
                    className="ds-btn-secondary min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label="Diminuir horas"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    placeholder="0"
                    value={hours}
                    onChange={(e) => setHours(e.target.value === '' ? '' : Math.max(0, Number(e.target.value)))}
                    className="ds-input flex-1 min-w-0 w-0 min-h-[44px] px-3 py-2 text-xs text-center font-mono tabular-nums font-bold"
                  />
                  <button
                    type="button"
                    onClick={() => stepHours(1)}
                    className="ds-btn-secondary min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label="Aumentar horas"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="sm:col-span-2 min-w-0">
                <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
                  Avaliação (1 a 5 estrelas):
                </label>
                <div className="ds-input min-h-[44px] flex items-center justify-between gap-2 px-3.5">
                  <StarRating
                    rating={rating}
                    interactive={true}
                    onChange={setRating}
                    showNumeric={true}
                    size="md"
                  />
                  <span className="text-[11px] text-[var(--ds-text-muted)] hidden sm:inline">Toque para avaliar</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
                Sua Resenha / Comentário:
              </label>
              <textarea
                rows={3}
                placeholder="O que achou da jogabilidade, narrativa, gráficos e ritmo?"
                value={review}
                onChange={(e) => setReview(e.target.value)}
                className="ds-input w-full p-3 text-xs leading-relaxed resize-none"
              />
            </div>

            <div className="flex items-center justify-end pt-1">
              <button
                type="button"
                onClick={handleSaveStatus}
                className="ds-btn-primary min-h-[44px] w-full sm:w-auto px-5 py-2 text-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4 shrink-0" />
                <span>Salvar Status Principal</span>
              </button>
            </div>
          </div>

          {/* Add to List section */}
          <div className="ds-inset p-4 sm:p-5 space-y-3 min-w-0">
            <h3 className="text-sm font-extrabold text-[var(--ds-text)] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#7C44B8] shrink-0" />
              <span>Adicionar a uma Lista</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 min-w-0">
              <div className="sm:col-span-2 min-w-0">
                <select
                  value={selectedListToAdd}
                  onChange={(e) => setSelectedListToAdd(e.target.value)}
                  className="ds-input min-h-[44px] w-full px-3 py-2 text-xs font-medium"
                >
                  <option value="">Selecione uma lista de jogos...</option>
                  {lists.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.title} ({l.items.length} jogos)
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                disabled={!selectedListToAdd}
                onClick={handleAddToList}
                className="ds-btn-secondary min-h-[44px] w-full px-4 py-2 text-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4 text-[#7C44B8] shrink-0" />
                <span>Adicionar à Lista</span>
              </button>
            </div>

            {selectedListToAdd && (
              <input
                type="text"
                placeholder="Anotação para esta lista (opcional)"
                value={listAddNote}
                onChange={(e) => setListAddNote(e.target.value)}
                className="ds-input min-h-[44px] w-full px-3 py-2 text-xs"
              />
            )}
          </div>
        </div>
      </div>

      <UpdateCoverModal
        gameId={isUpdateCoverOpen ? game.id : null}
        onClose={() => setIsUpdateCoverOpen(false)}
      />
    </div>
  );
};
