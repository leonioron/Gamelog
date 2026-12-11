import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../../context/StoreContext';
import { GameStory, StorySection } from '../../types';
import { FFXV_GAME_ID } from '../../data/initialStories';
import { formatLocalDateDisplay } from '../../utils/date';
import { ConfirmModal } from './ConfirmModal';
import {
  ArrowLeft,
  BookOpen,
  Edit3,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Save,
  Eye,
  EyeOff,
  FileText,
  RotateCcw,
  AlertTriangle,
  Gamepad2,
  Bookmark,
  Check,
  X,
} from 'lucide-react';

interface EditableChapterDraft {
  id: string;
  number: string;
  title: string;
  hasSpoiler: boolean;
  bodyText: string;
  // Preserve rich structured fields if editing a pre-structured chapter
  originalSection?: StorySection;
}

function sectionToDraft(sec: StorySection, index: number): EditableChapterDraft {
  return {
    id: sec.id,
    number: sec.number || String(index + 1),
    title: sec.title,
    hasSpoiler: Boolean(sec.hasSpoiler),
    bodyText: (sec.paragraphs || []).join('\n\n'),
    originalSection: sec,
  };
}

function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export const GameStoryModal: React.FC = () => {
  const {
    activeStoryGameId,
    closeGameStory,
    getGameById,
    getGameStory,
    saveGameStory,
    deleteGameStory,
    resetGameStoryToDefault,
  } = useStore();

  const game = activeStoryGameId ? getGameById(activeStoryGameId) : null;
  const story = activeStoryGameId ? getGameStory(activeStoryGameId) : undefined;

  const [isEditing, setIsEditing] = useState(false);
  const [hideSpoilers, setHideSpoilers] = useState(false);
  const [revealedSpoilerIds, setRevealedSpoilerIds] = useState<Record<string, boolean>>({});
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<'delete' | 'restore' | null>(null);

  // Editor state
  const [draftTitle, setDraftTitle] = useState('');
  const [draftSubtitle, setDraftSubtitle] = useState('');
  const [draftIntro, setDraftIntro] = useState('');
  const [draftChapters, setDraftChapters] = useState<EditableChapterDraft[]>([]);
  const [errorMsg, setErrorMsg] = useState('');

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setIsEditing(false);
    setHideSpoilers(false);
    setRevealedSpoilerIds({});
    setErrorMsg('');
    if (story?.sections?.[0]) {
      setActiveSectionId(story.sections[0].id);
    } else {
      setActiveSectionId(null);
    }
  }, [activeStoryGameId, story?.updatedAt]);

  if (!activeStoryGameId || !game) return null;

  const isFfxv =
    game.id === FFXV_GAME_ID || game.title.trim().toLowerCase() === 'final fantasy xv';

  const startEditing = () => {
    if (story) {
      setDraftTitle(story.title);
      setDraftSubtitle(story.subtitle || '');
      setDraftIntro((story.intro || []).join('\n\n'));
      setDraftChapters(story.sections.map((s, idx) => sectionToDraft(s, idx)));
    } else {
      setDraftTitle(`${game.title} — A história completa`);
      setDraftSubtitle('Resumo narrativo, personagens e momentos marcantes');
      setDraftIntro(game.summary || '');
      setDraftChapters([
        {
          id: `sec-${Date.now()}`,
          number: '1',
          title: 'Prólogo & Início da Jornada',
          hasSpoiler: false,
          bodyText: '',
        },
      ]);
    }
    setErrorMsg('');
    setIsEditing(true);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddChapter = () => {
    const nextNum = String(draftChapters.length + 1);
    setDraftChapters((prev) => [
      ...prev,
      {
        id: `sec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        number: nextNum,
        title: `Capítulo ${nextNum}`,
        hasSpoiler: false,
        bodyText: '',
      },
    ]);
  };

  const handleUpdateChapter = (id: string, patch: Partial<EditableChapterDraft>) => {
    setDraftChapters((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const handleRemoveChapter = (id: string) => {
    setDraftChapters((prev) =>
      prev.filter((c) => c.id !== id).map((c, idx) => ({ ...c, number: String(idx + 1) }))
    );
  };

  const handleMoveChapter = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draftChapters.length) return;
    setDraftChapters((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next.map((c, idx) => ({ ...c, number: String(idx + 1) }));
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim()) {
      setErrorMsg('Informe um título para a estória.');
      return;
    }

    const cleanedChapters: StorySection[] = draftChapters
      .filter((c) => c.title.trim())
      .map((c, idx) => {
        const paragraphs = splitParagraphs(c.bodyText);
        const base = c.originalSection;
        return {
          ...(base || {}),
          id: c.id,
          number: String(idx + 1),
          title: c.title.trim(),
          hasSpoiler: c.hasSpoiler,
          paragraphs: paragraphs.length > 0 ? paragraphs : undefined,
        };
      });

    if (cleanedChapters.length === 0) {
      setErrorMsg('Adicione pelo menos um capítulo com título.');
      return;
    }

    const payload: Omit<GameStory, 'updatedAt'> = {
      gameId: game.id,
      title: draftTitle.trim(),
      subtitle: draftSubtitle.trim() || undefined,
      intro: splitParagraphs(draftIntro),
      sourcePdfUrl: story?.sourcePdfUrl,
      sections: cleanedChapters,
    };

    saveGameStory(payload);
    setIsEditing(false);
    setActiveSectionId(cleanedChapters[0]?.id || null);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const el = document.getElementById(`story-section-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleRevealSpoiler = (sectionId: string) => {
    setRevealedSpoilerIds((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const hasAnySpoiler = Boolean(story?.sections.some((s) => s.hasSpoiler));

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col ds-canvas pt-safe-top overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`Estória de ${game.title}`}
    >
      {/* Fixed Top Bar */}
      <header className="ds-bar border-b-2 shrink-0 z-20">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={isEditing ? () => setIsEditing(false) : closeGameStory}
              className="ds-btn-secondary min-h-[44px] min-w-[44px] px-2.5 sm:px-3.5 flex items-center justify-center gap-1.5 text-xs shrink-0 cursor-pointer"
              aria-label={isEditing ? 'Cancelar edição' : 'Voltar aos detalhes do jogo'}
              title={isEditing ? 'Cancelar edição' : 'Voltar ao jogo'}
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline whitespace-nowrap">
                {isEditing ? 'Cancelar' : 'Voltar'}
              </span>
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#7C44B8]">
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Estória do Jogo</span>
              </div>
              <h2 className="text-sm sm:text-base font-extrabold text-[var(--ds-text)] truncate leading-tight">
                {game.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {!isEditing && story && hasAnySpoiler && (
              <button
                type="button"
                onClick={() => setHideSpoilers((prev) => !prev)}
                className={`min-h-[44px] min-w-[44px] px-2.5 sm:px-3 flex items-center justify-center gap-1.5 text-xs cursor-pointer shrink-0 ${
                  hideSpoilers ? 'ds-chip-active' : 'ds-btn-secondary'
                }`}
                title={hideSpoilers ? 'Mostrar spoilers' : 'Ocultar spoilers'}
                aria-label={hideSpoilers ? 'Mostrar spoilers' : 'Ocultar spoilers'}
              >
                {hideSpoilers ? (
                  <Eye className="w-4 h-4 text-[#D96500] shrink-0" />
                ) : (
                  <EyeOff className="w-4 h-4 text-[var(--ds-text-muted)] shrink-0" />
                )}
                <span className="hidden md:inline whitespace-nowrap">
                  {hideSpoilers ? 'Mostrar spoilers' : 'Ocultar spoilers'}
                </span>
              </button>
            )}

            {!isEditing && story?.sourcePdfUrl && (
              <a
                href={story.sourcePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-btn-secondary min-h-[44px] min-w-[44px] px-2.5 sm:px-3 flex items-center justify-center gap-1.5 text-xs shrink-0"
                title="Abrir PDF original"
                aria-label="Abrir PDF original"
              >
                <FileText className="w-4 h-4 text-[#C93B62] shrink-0" />
                <span className="hidden sm:inline whitespace-nowrap">PDF</span>
              </a>
            )}

            {!isEditing ? (
              <button
                type="button"
                onClick={startEditing}
                className="ds-btn-primary min-h-[44px] min-w-[44px] px-3 sm:px-4 flex items-center justify-center gap-1.5 text-xs shrink-0 cursor-pointer"
                title={story ? 'Editar estória' : 'Criar estória'}
                aria-label={story ? 'Editar estória' : 'Criar estória'}
              >
                {story ? (
                  <Edit3 className="w-4 h-4 shrink-0" />
                ) : (
                  <Plus className="w-4 h-4 shrink-0" />
                )}
                <span className="hidden sm:inline whitespace-nowrap">
                  {story ? 'Editar' : 'Criar Estória'}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={closeGameStory}
                className="ds-btn-secondary min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Fechar leitor de estória"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Horizontal Chapter Quick-Jump Bar (Reader Mode) */}
        {!isEditing && story && story.sections.length > 1 && (
          <div className="border-t border-[var(--ds-inset-border)]/60 bg-[#EAE29F]/70">
            <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              {story.sections.map((sec, idx) => {
                const isCurrent = activeSectionId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                      isCurrent ? 'ds-chip-active' : 'ds-chip'
                    }`}
                  >
                    <span className="font-mono tabular-nums font-bold opacity-80">
                      {sec.number || idx + 1}.
                    </span>
                    <span className="max-w-[160px] truncate">{sec.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Scrollable Body */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto px-3 sm:px-6 py-5 pb-12"
      >
        <div className="max-w-4xl mx-auto space-y-5 min-w-0">
          {isEditing ? (
            /* ================= EDITOR MODE ================= */
            <form onSubmit={handleSave} className="space-y-5">
              <div className="ds-card p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 ds-divider">
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[var(--ds-text)]">
                      {story ? 'Editar Estória do Jogo' : 'Criar Estória do Jogo'}
                    </h3>
                    <p className="text-xs text-[var(--ds-text-muted)] mt-0.5">
                      Organize em capítulos. Separe parágrafos com uma linha em branco.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {isFfxv && (
                      <button
                        type="button"
                        onClick={() => setConfirmAction('restore')}
                        className="ds-btn-secondary min-h-[40px] px-3 text-xs flex items-center gap-1.5 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-[#1D78B8]" />
                        <span>Restaurar PDF</span>
                      </button>
                    )}
                    {story && (
                      <button
                        type="button"
                        onClick={() => setConfirmAction('delete')}
                        className="ds-btn-danger min-h-[40px] px-3 text-xs flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Excluir</span>
                      </button>
                    )}
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-[12px] bg-[#FCE8EE] border-2 border-[#C93B62] text-[#8E1F3E] text-xs font-bold flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-[var(--ds-text)] mb-1.5">
                      Título da Estória *
                    </label>
                    <input
                      type="text"
                      required
                      value={draftTitle}
                      onChange={(e) => setDraftTitle(e.target.value)}
                      placeholder="Ex: Final Fantasy XV — A história completa"
                      className="ds-input min-h-[44px] w-full px-3.5 py-2 text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[var(--ds-text)] mb-1.5">
                      Subtítulo (opcional)
                    </label>
                    <input
                      type="text"
                      value={draftSubtitle}
                      onChange={(e) => setDraftSubtitle(e.target.value)}
                      placeholder="Ex: Resumo de capítulos, personagens e final"
                      className="ds-input min-h-[44px] w-full px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--ds-text)] mb-1.5">
                    Introdução / Sinopse Geral
                  </label>
                  <textarea
                    rows={4}
                    value={draftIntro}
                    onChange={(e) => setDraftIntro(e.target.value)}
                    placeholder="Escreva a introdução da história deste jogo..."
                    className="ds-input w-full px-3.5 py-2.5 text-sm leading-relaxed resize-y"
                  />
                </div>
              </div>

              {/* Chapters List */}
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-extrabold text-[var(--ds-text)] flex items-center gap-2">
                    <Bookmark className="w-4 h-4 text-[#D96500]" />
                    <span>Capítulos ({draftChapters.length})</span>
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddChapter}
                    className="ds-btn-secondary min-h-[42px] px-3.5 text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-[#16805A]" />
                    <span>Adicionar Capítulo</span>
                  </button>
                </div>

                {draftChapters.map((chapter, idx) => {
                  const hasStructuredExtras = Boolean(
                    chapter.originalSection?.cards?.length ||
                      chapter.originalSection?.subsections?.length ||
                      chapter.originalSection?.orderedItems?.length
                  );
                  return (
                    <div key={chapter.id} className="ds-card p-4 sm:p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2 pb-2.5 ds-divider">
                        <span className="font-mono tabular-nums text-xs font-bold text-[#D96500]">
                          Capítulo #{idx + 1}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveChapter(idx, -1)}
                            className="ds-btn-secondary min-h-[38px] min-w-[38px] flex items-center justify-center cursor-pointer"
                            title="Mover para cima"
                            aria-label="Mover capítulo para cima"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === draftChapters.length - 1}
                            onClick={() => handleMoveChapter(idx, 1)}
                            className="ds-btn-secondary min-h-[38px] min-w-[38px] flex items-center justify-center cursor-pointer"
                            title="Mover para baixo"
                            aria-label="Mover capítulo para baixo"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={draftChapters.length <= 1}
                            onClick={() => handleRemoveChapter(chapter.id)}
                            className="ds-btn-secondary min-h-[38px] min-w-[38px] flex items-center justify-center text-[#C93B62] cursor-pointer"
                            title="Remover capítulo"
                            aria-label="Remover capítulo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                        <input
                          type="text"
                          required
                          value={chapter.title}
                          onChange={(e) => handleUpdateChapter(chapter.id, { title: e.target.value })}
                          placeholder="Título do capítulo"
                          className="ds-input min-h-[44px] flex-1 w-full px-3.5 py-2 text-sm font-bold"
                        />
                        <label className="min-h-[44px] px-3 ds-inset flex items-center gap-2 text-xs font-bold text-[var(--ds-text)] cursor-pointer shrink-0 select-none">
                          <input
                            type="checkbox"
                            checked={chapter.hasSpoiler}
                            onChange={(e) =>
                              handleUpdateChapter(chapter.id, { hasSpoiler: e.target.checked })
                            }
                            className="w-4 h-4 accent-[#D96500] rounded"
                          />
                          <span>Contém spoiler</span>
                        </label>
                      </div>

                      <textarea
                        rows={5}
                        value={chapter.bodyText}
                        onChange={(e) => handleUpdateChapter(chapter.id, { bodyText: e.target.value })}
                        placeholder="Escreva o conteúdo deste capítulo... Separe parágrafos com uma linha em branco."
                        className="ds-input w-full px-3.5 py-2.5 text-sm leading-relaxed resize-y"
                      />

                      {hasStructuredExtras && (
                        <p className="text-[11px] text-[var(--ds-text-muted)] ds-inset px-3 py-2">
                          Este capítulo também possui cartões estruturados (personagens, subcapítulos ou lista numerada) que serão preservados ao salvar.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Sticky Save Bar */}
              <div className="ds-card p-3.5 sm:p-4 flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="ds-btn-secondary min-h-[44px] px-5 text-xs cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="ds-btn-primary min-h-[44px] px-6 text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4 shrink-0" />
                  <span>Salvar Estória</span>
                </button>
              </div>
            </form>
          ) : story ? (
            /* ================= READER MODE ================= */
            <>
              {/* Story Editorial Hero */}
              <article className="ds-card p-5 sm:p-7 space-y-4">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
                  <div className="w-20 sm:w-24 aspect-[3/4] rounded-[12px] overflow-hidden border-2 border-[var(--ds-card-border)] bg-[var(--ds-surface-soft)] shrink-0 shadow-sm">
                    <img
                      src={game.coverUrl}
                      alt={game.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ds-text-muted)]">
                      <span className="font-bold text-[#7C44B8]">Estória Completa</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {story.sections.length}{' '}
                        {story.sections.length === 1 ? 'capítulo' : 'capítulos'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        Atualizado em {formatLocalDateDisplay(story.updatedAt)}
                      </span>
                    </div>

                    <h1 className="text-xl sm:text-3xl font-extrabold text-[var(--ds-text)] tracking-tight leading-snug">
                      {story.title}
                    </h1>

                    {story.subtitle && (
                      <p className="text-sm text-[var(--ds-text-muted)] font-medium leading-relaxed">
                        {story.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                {story.intro && story.intro.length > 0 && (
                  <div className="pt-4 ds-divider-top space-y-3">
                    {story.intro.map((para, i) => (
                      <p
                        key={i}
                        className="text-sm sm:text-[15px] text-[var(--ds-text)] leading-[1.7]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                )}
              </article>

              {/* Story Sections */}
              {story.sections.map((section, idx) => {
                const isSpoilerMasked =
                  hideSpoilers && section.hasSpoiler && !revealedSpoilerIds[section.id];

                return (
                  <section
                    key={section.id}
                    id={`story-section-${section.id}`}
                    className="ds-card p-5 sm:p-7 space-y-4 scroll-mt-32"
                  >
                    {/* Section Title Header */}
                    <div className="flex flex-wrap items-start justify-between gap-2 pb-3 ds-divider">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="ds-icon-box min-w-[32px] h-8 px-2 bg-[#FFF1DC] border border-[var(--ds-accent)]/40 text-[#D96500] font-mono tabular-nums text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {section.number || idx + 1}
                        </span>
                        <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ds-text)] leading-snug">
                          {section.title}
                        </h2>
                      </div>

                      {section.hasSpoiler && (
                        <span className="text-[11px] font-bold text-[#C93B62] flex items-center gap-1 shrink-0 mt-1">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          <span>Spoiler</span>
                        </span>
                      )}
                    </div>

                    {isSpoilerMasked ? (
                      <div className="ds-inset p-5 text-center space-y-3">
                        <p className="text-xs sm:text-sm font-medium text-[var(--ds-text)]">
                          Este capítulo contém spoilers importantes da história.
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleRevealSpoiler(section.id)}
                          className="ds-btn-secondary min-h-[44px] px-4 text-xs inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-4 h-4 text-[#D96500]" />
                          <span>Revelar este capítulo</span>
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* Opening Paragraphs */}
                        {section.paragraphs && section.paragraphs.length > 0 && (
                          <div className="space-y-3">
                            {section.paragraphs.map((para, pIdx) => (
                              <p
                                key={pIdx}
                                className="text-sm sm:text-[15px] text-[var(--ds-text)] leading-[1.7]"
                              >
                                {para}
                              </p>
                            ))}
                          </div>
                        )}

                        {/* Structured Cards (Protagonists, DLCs, External Works) */}
                        {section.cards && section.cards.length > 0 && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                            {section.cards.map((card, cIdx) => (
                              <div
                                key={cIdx}
                                className="ds-inset p-4 space-y-2 flex flex-col justify-between"
                              >
                                <div className="space-y-2">
                                  <div className="pb-2 ds-divider">
                                    <h3 className="text-sm sm:text-[15px] font-extrabold text-[var(--ds-text)]">
                                      {card.title}
                                    </h3>
                                    {card.subtitle && (
                                      <p className="text-xs font-bold text-[#D96500] mt-0.5">
                                        {card.subtitle}
                                      </p>
                                    )}
                                    {card.meta && (
                                      <p className="text-[11px] font-mono tabular-nums text-[var(--ds-text-muted)] mt-0.5">
                                        {card.meta}
                                      </p>
                                    )}
                                  </div>

                                  {card.paragraphs.map((p, i) => (
                                    <p
                                      key={i}
                                      className="text-xs sm:text-[13.5px] text-[var(--ds-text)] leading-[1.65]"
                                    >
                                      {p}
                                    </p>
                                  ))}
                                </div>

                                {(card.highlightText || card.footerNote) && (
                                  <div className="pt-2.5 mt-1 ds-divider-top space-y-1.5">
                                    {card.highlightText && (
                                      <p className="text-xs text-[var(--ds-text)] leading-relaxed">
                                        {card.highlightLabel && (
                                          <strong className="text-[#16805A] mr-1">
                                            {card.highlightLabel}:
                                          </strong>
                                        )}
                                        {card.highlightText}
                                      </p>
                                    )}
                                    {card.footerNote && (
                                      <p className="text-[11px] font-bold text-[var(--ds-text-muted)] leading-snug">
                                        {card.footerNote}
                                      </p>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Subsections */}
                        {section.subsections && section.subsections.length > 0 && (
                          <div className="space-y-4 pt-1">
                            {section.subsections.map((sub, sIdx) => (
                              <div
                                key={sIdx}
                                className={sIdx > 0 ? 'pt-4 ds-divider-top space-y-2.5' : 'space-y-2.5'}
                              >
                                <h3 className="text-[15px] sm:text-base font-extrabold text-[#1D78B8]">
                                  {sub.title}
                                </h3>
                                {sub.paragraphs.map((p, pIdx) => (
                                  <p
                                    key={pIdx}
                                    className="text-sm sm:text-[15px] text-[var(--ds-text)] leading-[1.7]"
                                  >
                                    {p}
                                  </p>
                                ))}
                                {sub.emphasis && (
                                  <p className="ds-inset px-4 py-2.5 text-sm sm:text-[15px] font-extrabold text-[var(--ds-accent-dark)]">
                                    {sub.emphasis}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Ordered Steps (Recommended Order) */}
                        {section.orderedItems && section.orderedItems.length > 0 && (
                          <ol className="space-y-2.5 pt-1">
                            {section.orderedItems.map((item) => (
                              <li
                                key={item.step}
                                className="ds-inset p-3.5 sm:p-4 flex items-start gap-3"
                              >
                                <span className="ds-icon-box w-8 h-8 bg-[#FF9933] text-white font-mono tabular-nums text-xs font-extrabold flex items-center justify-center shrink-0 border-b-2 border-[var(--ds-accent-dark)]">
                                  {item.step}
                                </span>
                                <div className="min-w-0 flex-1 space-y-0.5">
                                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                    <h4 className="text-sm sm:text-[15px] font-extrabold text-[var(--ds-text)]">
                                      {item.title}
                                    </h4>
                                    {item.subtitle && (
                                      <span className="text-xs font-medium text-[var(--ds-text-muted)]">
                                        · {item.subtitle}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs sm:text-sm text-[var(--ds-text)] leading-relaxed">
                                    {item.description}
                                  </p>
                                </div>
                              </li>
                            ))}
                          </ol>
                        )}

                        {/* Callout Box */}
                        {section.callout && (
                          <div className="ds-chip-active p-4 space-y-1">
                            {section.callout.label && (
                              <span className="text-xs font-extrabold text-[var(--ds-accent-dark)] block">
                                {section.callout.label}
                              </span>
                            )}
                            <p className="text-sm text-[var(--ds-text)] font-medium leading-relaxed">
                              {section.callout.text}
                            </p>
                          </div>
                        )}

                        {/* Closing Paragraphs */}
                        {section.closingParagraphs && section.closingParagraphs.length > 0 && (
                          <div className="space-y-3 pt-1">
                            {section.closingParagraphs.map((para, cIdx) => (
                              <p
                                key={cIdx}
                                className="text-sm sm:text-[15px] text-[var(--ds-text)] leading-[1.7]"
                              >
                                {para}
                              </p>
                            ))}
                          </div>
                        )}

                        {/* References */}
                        {section.references && section.references.length > 0 && (
                          <div className="pt-4 ds-divider-top space-y-2">
                            <h4 className="text-xs font-extrabold text-[var(--ds-text-muted)]">
                              Fontes oficiais para aprofundar
                            </h4>
                            <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--ds-text)]">
                              {section.references.map((ref, rIdx) => (
                                <li key={rIdx} className="flex items-start gap-2">
                                  <Check className="w-3.5 h-3.5 text-[#16805A] shrink-0 mt-1" />
                                  <span>{ref}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </section>
                );
              })}
            </>
          ) : (
            /* ================= EMPTY STATE ================= */
            <div className="ds-card p-8 sm:p-12 text-center space-y-4">
              <div className="ds-icon-box w-14 h-14 mx-auto bg-[#FFF1DC] border-2 border-[var(--ds-accent)]/40 flex items-center justify-center text-[#D96500]">
                <Gamepad2 className="w-7 h-7" />
              </div>
              <div className="space-y-1.5 max-w-md mx-auto">
                <h3 className="text-lg font-extrabold text-[var(--ds-text)]">
                  Nenhuma estória cadastrada ainda
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ds-text-muted)] leading-relaxed">
                  Registre o resumo completo, capítulos, personagens e anotações de{' '}
                  <strong className="text-[var(--ds-text)]">{game.title}</strong> para consultar offline
                  sempre que quiser.
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={startEditing}
                  className="ds-btn-primary min-h-[44px] px-6 text-xs inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4 shrink-0" />
                  <span>Escrever Estória do Jogo</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Dialogs */}
      <ConfirmModal
        isOpen={confirmAction === 'delete'}
        title="Excluir estória deste jogo?"
        message={`A estória registrada para "${game.title}" será removida do aplicativo.`}
        confirmLabel="Excluir Estória"
        onCancel={() => setConfirmAction(null)}
        onConfirm={() => {
          deleteGameStory(game.id);
          setConfirmAction(null);
          setIsEditing(false);
        }}
      />

      <ConfirmModal
        isOpen={confirmAction === 'restore'}
        title="Restaurar guia original de Final Fantasy XV?"
        message="Suas edições locais na estória de Final Fantasy XV serão substituídas pelo conteúdo completo original do PDF."
        confirmLabel="Restaurar Guia"
        variant="info"
        onCancel={() => setConfirmAction(null)}
        onConfirm={() => {
          resetGameStoryToDefault(game.id);
          setConfirmAction(null);
          setIsEditing(false);
        }}
      />
    </div>
  );
};
