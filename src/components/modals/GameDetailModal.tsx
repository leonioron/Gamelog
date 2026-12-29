import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { GameStatus } from '../../types';
import { StarRating } from '../StarRating';
import { STATUS_CONFIG, StatusBadge } from '../StatusBadge';
import { UpdateCoverModal } from './UpdateCoverModal';
import {
  ArrowLeft,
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
    activeStoryGameId,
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

  useEffect(() => {
    if (!activeGameModalId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isUpdateCoverOpen && !activeStoryGameId) {
        closeGameModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeGameModalId, isUpdateCoverOpen, activeStoryGameId, closeGameModal]);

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
      className="fixed inset-0 z-50 flex flex-col ds-canvas pt-safe-top pb-safe-bottom overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalhes de ${game.title}`}
    >
      {/* Fixed Top Bar */}
      <header className="ds-bar border-b-2 shrink-0 z-20">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-2.5 min-w-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={closeGameModal}
              className="ds-btn-secondary min-h-[44px] min-w-[44px] px-2.5 sm:px-3.5 flex items-center justify-center gap-1.5 text-xs shrink-0 cursor-pointer"
              aria-label="Voltar para a lista de jogos"
              title="Voltar"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline whitespace-nowrap">Voltar</span>
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--ds-accent)]">
                <span className="truncate">Detalhes do Jogo</span>
                <span aria-hidden="true" className="text-[var(--ds-text-muted)] shrink-0">·</span>
                <span className="font-mono tabular-nums text-[var(--ds-text-muted)] shrink-0">
                  {game.releaseYear}
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-extrabold text-[var(--ds-text)] truncate leading-tight">
                {game.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleFavoriteGame(game.id)}
            className={`min-h-[44px] min-w-[44px] px-2.5 sm:px-3 flex items-center justify-center gap-1.5 text-xs shrink-0 cursor-pointer transition-all ${
              status?.isFavorite
                ? 'ds-icon-box bg-[#C93B62] border-2 border-[#F49BB3] text-white font-bold shadow-sm'
                : 'ds-btn-secondary'
            }`}
            title={status?.isFavorite ? 'Remover dos favoritos' : 'Favoritar jogo'}
            aria-label={status?.isFavorite ? 'Remover dos favoritos' : 'Favoritar jogo'}
          >
            <Heart
              className={`w-4 h-4 shrink-0 ${
                status?.isFavorite ? 'fill-white text-white' : 'text-[#C93B62]'
              }`}
            />
            <span className="hidden sm:inline whitespace-nowrap">
              {status?.isFavorite ? 'Favorito' : 'Favoritar'}
            </span>
          </button>
        </div>
      </header>

      {/* Scrollable Full-Screen Body */}
      <div className="flex-1 overflow-y-auto min-w-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 sm:py-6 space-y-5 min-w-0">
          {/* Card 1: Hero Cover & Info */}
          <section className="ds-card p-4 sm:p-6 min-w-0">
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
                      <Gamepad2 className="w-10 h-10 text-[var(--ds-accent)]/70 mb-2" />
                      <span className="text-xs font-bold text-[var(--ds-text)]">{game.title}</span>
                    </div>
                  )}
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
                  <h1 className="text-xl sm:text-3xl font-extrabold text-[var(--ds-text)] tracking-tight break-words leading-tight">
                    {game.title}
                  </h1>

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
                    <p className="text-sm text-[var(--ds-text)] mt-3.5 leading-relaxed">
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
                            story ? 'text-[var(--ds-primary-text)]' : 'text-[var(--ds-purple)]'
                          }`}
                        />
                        <div className="min-w-0">
                          <span className="text-xs sm:text-sm font-extrabold block leading-tight">
                            Estória do Jogo
                          </span>
                          <span
                            className={`text-[11px] font-mono tabular-nums block ${
                              story ? 'text-[var(--ds-primary-text)] opacity-85' : 'text-[var(--ds-text-muted)]'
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
                          story ? 'text-[var(--ds-primary-text)]' : 'text-[var(--ds-text-muted)]'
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
          </section>

          {/* Card 2: Interactive Tracker Form */}
          <section className="ds-card p-4 sm:p-6 space-y-4 min-w-0">
            <h3 className="text-sm font-extrabold text-[var(--ds-text)] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[var(--ds-accent)] shrink-0" />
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
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-[var(--ds-accent)]' : cfg.color
                        }`}
                      />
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
                  <span className="text-[11px] text-[var(--ds-text-muted)] hidden sm:inline">
                    Toque para avaliar
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
                Sua Resenha / Comentário:
              </label>
              <textarea
                rows={4}
                placeholder="O que achou da jogabilidade, narrativa, gráficos e ritmo?"
                value={review}
                onChange={(e) => setReview(e.target.value)}
                className="ds-input w-full p-3 text-xs leading-relaxed resize-none"
              />
            </div>
          </section>

          {/* Card 3: Add to List section */}
          <section className="ds-card p-4 sm:p-6 space-y-3 min-w-0">
            <h3 className="text-sm font-extrabold text-[var(--ds-text)] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[var(--ds-accent)] shrink-0" />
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
                <Plus className="w-4 h-4 text-[var(--ds-accent)] shrink-0" />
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
          </section>
        </div>
      </div>

      {/* Fixed Bottom Action Bar */}
      <footer className="ds-bar border-t-2 shrink-0 z-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleSaveStatus}
            className="ds-btn-primary min-h-[46px] w-full sm:w-auto px-6 py-2.5 text-xs sm:text-sm cursor-pointer flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4 shrink-0" />
            <span>Salvar Alterações</span>
          </button>
        </div>
      </footer>

      <UpdateCoverModal
        gameId={isUpdateCoverOpen ? game.id : null}
        onClose={() => setIsUpdateCoverOpen(false)}
      />
    </div>
  );
};
