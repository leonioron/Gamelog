import React, { useState } from 'react';
import { Game, ListGameItem } from '../types';
import { Gamepad2 } from 'lucide-react';

interface ListCoverStripProps {
  items: ListGameItem[];
  getGameById: (id: string) => Game | undefined;
}

const CoverSlot: React.FC<{ game: Game }> = ({ game }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className="aspect-[3/4] rounded-[8px] overflow-hidden border border-[var(--ds-card-border)] bg-[var(--ds-surface-soft)] relative shadow-xs"
      title={game.title}
    >
      {!hasError && game.coverUrl ? (
        <img
          src={game.coverUrl}
          alt={game.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center p-1 text-[var(--ds-text-muted)]">
          <Gamepad2 className="w-4 h-4 opacity-70" />
        </div>
      )}
    </div>
  );
};

export const ListCoverStrip: React.FC<ListCoverStripProps> = ({ items, getGameById }) => {
  const previewGames = items
    .map((item) => getGameById(item.gameId))
    .filter((game): game is Game => Boolean(game))
    .slice(0, 5);

  if (previewGames.length === 0) return null;

  const emptySlotCount = Math.max(0, 5 - previewGames.length);

  return (
    <div
      className="grid grid-cols-5 gap-1.5 pt-2"
      aria-label={`Prévia das capas dos primeiros ${previewGames.length} jogos da lista`}
    >
      {previewGames.map((game) => (
        <CoverSlot key={game.id} game={game} />
      ))}
      {Array.from({ length: emptySlotCount }).map((_, idx) => (
        <div
          key={`empty-slot-${idx}`}
          aria-hidden="true"
          className="aspect-[3/4] rounded-[8px] border border-dashed border-[var(--ds-card-border)]/45 bg-[var(--ds-surface-soft)]/35"
        />
      ))}
    </div>
  );
};
