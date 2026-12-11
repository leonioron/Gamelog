import React, { useState } from 'react';
import { Game } from '../types';
import { useStore } from '../context/StoreContext';
import { STATUS_CONFIG } from './StatusBadge';
import { Gamepad2, Heart, Check, BookOpen } from 'lucide-react';

interface GameCardProps {
  game: Game;
  rankIndex?: number;
  listNotes?: string;
  showActions?: boolean;
  variant?: 'default' | 'list';
  isSelectionMode?: boolean;
  isSelected?: boolean;
  onToggleSelect?: () => void;
}

export const GameCard: React.FC<GameCardProps> = ({
  game,
  rankIndex,
  isSelectionMode = false,
  isSelected = false,
  onToggleSelect,
}) => {
  const { openGameModal, getGameStatus, getGameStory } = useStore();
  const [imgError, setImgError] = useState(false);
  const status = getGameStatus(game.id);
  const story = getGameStory(game.id);

  const statusConfig = status?.status ? STATUS_CONFIG[status.status] : null;

  const handleClick = () => {
    if (isSelectionMode && onToggleSelect) {
      onToggleSelect();
    } else {
      openGameModal(game.id);
    }
  };

  return (
    <div
      className={`group relative flex flex-col h-full min-w-0 overflow-hidden cursor-pointer ${
        isSelected
          ? 'ds-chip-active rounded-[18px] ring-2 ring-[var(--ds-accent)]'
          : 'ds-card-interactive'
      }`}
      onClick={handleClick}
    >
      {/* Poster Image Container (4:5 ratio to balance 2-line footer) */}
      <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-[var(--ds-surface-soft)]">
        {!imgError ? (
          <img
            src={game.coverUrl}
            alt={game.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[var(--ds-surface-soft)] text-[var(--ds-text-muted)]">
            <Gamepad2 className="w-9 h-9 text-[#D96500]/70 mb-2" />
            <span className="text-xs font-bold text-[var(--ds-text)] line-clamp-3">{game.title}</span>
            <span className="text-[10px] text-[var(--ds-text-muted)] mt-1 font-mono tabular-nums">{game.releaseYear}</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20 opacity-75 group-hover:opacity-55 transition-opacity" />

        {/* Multi-select checkbox */}
        {isSelectionMode && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onToggleSelect) onToggleSelect();
            }}
            className="absolute top-1 left-1 z-20 min-h-[44px] min-w-[44px] flex items-start justify-start p-1.5 cursor-pointer"
            aria-label={isSelected ? `Desmarcar ${game.title}` : `Selecionar ${game.title}`}
          >
            <div
              className={`w-6 h-6 rounded-[8px] flex items-center justify-center border-2 shadow-md transition-all ${
                isSelected
                  ? 'bg-[var(--ds-accent)] border-[#FFC988] text-white scale-105'
                  : 'bg-[var(--ds-input-bg)]/90 border-[var(--ds-card-border)] text-transparent'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
          </button>
        )}

        {/* Rank Badge */}
        {rankIndex !== undefined && !isSelectionMode && (
          <div className="absolute top-2 left-2 z-10 px-2 py-0.5 ds-icon-box bg-[var(--ds-input-bg)]/95 border border-[var(--ds-card-border)] text-[#D96500] font-mono tabular-nums text-xs font-extrabold shadow-sm">
            #{rankIndex}
          </div>
        )}

        {/* Favorite Heart */}
        {status?.isFavorite && (
          <div className="absolute top-2 right-2 z-10 p-1.5 ds-icon-box bg-[var(--ds-input-bg)]/95 border border-[#C93B62]/40 text-[#C93B62] shadow-sm">
            <Heart className="w-3.5 h-3.5 fill-[#C93B62] text-[#C93B62]" />
          </div>
        )}

        {/* Current Status */}
        {statusConfig && (
          <div className="absolute bottom-2 left-2 z-10 flex items-center gap-1.5 px-2 py-0.5 ds-icon-box bg-[var(--ds-input-bg)]/95 border border-[var(--ds-card-border)] text-[11px] font-bold shadow-sm">
            <statusConfig.icon className={`w-3 h-3 shrink-0 ${statusConfig.color}`} />
            <span className="text-[var(--ds-text)]">{statusConfig.label}</span>
          </div>
        )}
      </div>

      {/* Card Info Section: Title (up to 2 lines) and Year */}
      <div className="px-2.5 py-2.5 flex-1 flex flex-col justify-between gap-1.5 min-w-0">
        <h3
          className="text-xs sm:text-sm font-extrabold leading-snug text-[var(--ds-text)] group-hover:text-[var(--ds-accent)] transition-colors line-clamp-2 min-h-[2.0625rem] sm:min-h-[2.45rem] break-words"
          title={game.title}
        >
          {game.title}
        </h3>
        <div className="flex items-center justify-between gap-1.5">
          <span className="text-[11px] text-[var(--ds-text-muted)] font-mono tabular-nums">
            {game.releaseYear}
          </span>
          {story && (
            <span
              className="inline-flex items-center gap-1 text-[10px] font-bold text-[#7C44B8] shrink-0"
              title="Possui estória completa cadastrada"
            >
              <BookOpen className="w-3 h-3 shrink-0" />
              <span>Estória</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
