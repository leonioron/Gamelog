import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { Image, X, Check, RefreshCw, AlertCircle } from 'lucide-react';

interface UpdateCoverModalProps {
  gameId: string | null;
  onClose: () => void;
}

export const UpdateCoverModal: React.FC<UpdateCoverModalProps> = ({ gameId, onClose }) => {
  const { getGameById, updateGameCover } = useStore();
  const game = gameId ? getGameById(gameId) : null;

  const [newUrl, setNewUrl] = useState('');
  const [testImgError, setTestImgError] = useState(false);

  useEffect(() => {
    if (game) {
      setNewUrl(game.coverUrl);
      setTestImgError(false);
    }
  }, [game, gameId]);

  if (!gameId || !game) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl.trim()) return;

    updateGameCover(game.id, newUrl.trim());
    onClose();
  };

  const currentPreviewUrl = newUrl.trim() || game.coverUrl;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start sm:items-center justify-center p-3 sm:p-4 pt-safe-top ds-modal-backdrop overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md min-w-0 ds-card overflow-hidden my-2 sm:my-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 ds-bar border-b-2 border-[var(--ds-bar-border)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="ds-icon-box w-8 h-8 bg-[var(--ds-tint-blue)] text-[var(--ds-blue)] border border-[var(--ds-blue)]/30 flex items-center justify-center">
              <RefreshCw className="w-4 h-4 shrink-0" />
            </span>
            <h2 className="text-sm font-extrabold text-[var(--ds-text)] truncate">
              Atualizar Imagem da Capa
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-[12px] text-[var(--ds-text-muted)] hover:text-[var(--ds-text)] hover:bg-[var(--ds-hover-tint)] transition-colors cursor-pointer shrink-0"
            aria-label="Fechar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-4 sm:p-6 space-y-4 min-w-0">
          <div>
            <span className="text-xs text-[var(--ds-text-muted)] block font-bold">Jogo:</span>
            <h3 className="text-base font-extrabold text-[var(--ds-text)] truncate">
              {game.title}
            </h3>
          </div>

          <div className="flex justify-center py-2">
            <div className="w-32 aspect-[3/4] rounded-[14px] overflow-hidden shadow-md border-2 border-[var(--ds-card-border)] bg-[var(--ds-surface-soft)] relative">
              <img
                src={currentPreviewUrl}
                alt="Prévia da capa"
                referrerPolicy="no-referrer"
                onError={() => setTestImgError(true)}
                onLoad={() => setTestImgError(false)}
                className="w-full h-full object-cover"
              />
              {testImgError && (
                <div className="absolute inset-0 bg-[var(--ds-surface-soft)]/95 flex flex-col items-center justify-center p-2 text-center text-[10px] font-bold text-[#C93B62]">
                  <AlertCircle className="w-5 h-5 mb-1" />
                  <span>Erro ao carregar imagem</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
              URL da Nova Capa *
            </label>
            <div className="relative">
              <Image className="w-4 h-4 text-[var(--ds-text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                placeholder="https://... ou /assets/default-cover.svg"
                value={newUrl}
                onChange={(e) => {
                  setNewUrl(e.target.value);
                  setTestImgError(false);
                }}
                className="ds-input min-h-[44px] w-full pl-9 pr-3.5 py-2.5 text-xs font-mono"
                autoFocus
              />
            </div>
          </div>

          <div className="ds-divider-top flex items-center justify-end gap-2.5 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="ds-btn-secondary min-h-[44px] px-4 py-2 text-xs cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!newUrl.trim() || newUrl.trim() === game.coverUrl}
              className="ds-btn-primary min-h-[44px] px-4 py-2 text-xs disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
            >
              <Check className="w-4 h-4 shrink-0" />
              <span>Salvar Nova Capa</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
