import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { isValidHttpOrLocalUrl } from '../../utils/format';
import { Gamepad2, X, Plus, Image, AlertCircle } from 'lucide-react';

export const CustomGameModal: React.FC = () => {
  const { isCustomGameModalOpen, setIsCustomGameModalOpen, createCustomGame, openGameModal } = useStore();

  const [title, setTitle] = useState('');
  const [releaseYear, setReleaseYear] = useState(new Date().getFullYear());
  const [developer, setDeveloper] = useState('');
  const [genres, setGenres] = useState('RPG, Ação');
  const [platforms, setPlatforms] = useState('PC, PlayStation 5');
  const [coverUrl, setCoverUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  if (!isCustomGameModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!title.trim()) {
      setFormError('Informe o título do jogo.');
      return;
    }
    if (coverUrl.trim() && !isValidHttpOrLocalUrl(coverUrl)) {
      setFormError('Informe uma URL de imagem válida iniciando com http:// ou https://.');
      return;
    }

    const newGame = createCustomGame({
      title: title.trim(),
      releaseYear: Number(releaseYear) || new Date().getFullYear(),
      developer: developer.trim() || 'Estúdio Independente',
      genres: genres.split(',').map((s) => s.trim()).filter(Boolean),
      platforms: platforms.split(',').map((s) => s.trim()).filter(Boolean),
      coverUrl: coverUrl.trim(),
      summary: summary.trim(),
    });

    setTitle('');
    setDeveloper('');
    setCoverUrl('');
    setSummary('');
    setIsCustomGameModalOpen(false);
    openGameModal(newGame.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 pt-safe-top ds-modal-backdrop overflow-y-auto"
      onClick={() => setIsCustomGameModalOpen(false)}
    >
      <div
        className="relative w-full max-w-lg min-w-0 ds-card overflow-hidden my-2 sm:my-6 max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 ds-bar border-b-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Gamepad2 className="w-4 h-4 text-[#16805A] shrink-0" />
            <h2 className="text-sm font-extrabold text-[var(--ds-text)] truncate">
              Cadastrar Jogo Personalizado
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCustomGameModalOpen(false)}
            className="ds-btn-secondary min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Fechar modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 overflow-y-auto min-w-0">
          {formError && (
            <div className="p-3 rounded-[12px] bg-[#FCE8EE] border-2 border-[#C93B62] text-[#8E1F3E] text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <div>
            <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
              Título do Jogo *
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Silent Hill, Final Fantasy Tactics..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="ds-input min-h-[44px] w-full px-3.5 py-2.5 text-xs sm:text-sm"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
                Ano de Lançamento
              </label>
              <input
                type="number"
                min="1970"
                max="2035"
                value={releaseYear}
                onChange={(e) => setReleaseYear(Number(e.target.value))}
                className="ds-input min-h-[44px] w-full px-3.5 py-2.5 text-xs font-mono tabular-nums font-bold"
              />
            </div>

            <div>
              <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
                Estúdio / Desenvolvedora
              </label>
              <input
                type="text"
                placeholder="Ex: Konami, Nintendo"
                value={developer}
                onChange={(e) => setDeveloper(e.target.value)}
                className="ds-input min-h-[44px] w-full px-3.5 py-2.5 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
              URL da Capa / Poster (opcional)
            </label>
            <div className="relative">
              <Image className="w-4 h-4 text-[var(--ds-placeholder)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="url"
                placeholder="https://... (em branco usa capa offline local)"
                value={coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
                className="ds-input min-h-[44px] w-full pl-10 pr-3.5 py-2.5 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
              Gêneros (separados por vírgula)
            </label>
            <input
              type="text"
              placeholder="Ex: JRPG, Survival Horror"
              value={genres}
              onChange={(e) => setGenres(e.target.value)}
              className="ds-input min-h-[44px] w-full px-3.5 py-2.5 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
              Plataformas (separadas por vírgula)
            </label>
            <input
              type="text"
              placeholder="Ex: PC, PS5, Switch"
              value={platforms}
              onChange={(e) => setPlatforms(e.target.value)}
              className="ds-input min-h-[44px] w-full px-3.5 py-2.5 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
              Sinopse / Descrição
            </label>
            <textarea
              rows={2}
              placeholder="Breve resumo do jogo..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="ds-input w-full p-3 text-xs resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-4 ds-divider-top">
            <button
              type="button"
              onClick={() => setIsCustomGameModalOpen(false)}
              className="ds-btn-secondary min-h-[44px] px-4 py-2 text-xs cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="ds-btn-primary min-h-[44px] px-4 py-2 text-xs cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>Cadastrar e Abrir</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
