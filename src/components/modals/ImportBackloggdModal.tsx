import React, { useRef, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  parseBackloggdHtml,
  parseBackloggdText,
  ParsedBackloggdData,
} from '../../utils/backloggdParser';
import { enrichParsedListsWithCovers } from '../../services/gameCoverSearch';
import {
  FileDown,
  Code,
  FileText,
  X,
  Check,
  AlertCircle,
  Loader2,
  Gamepad2,
} from 'lucide-react';

const TEXT_PLACEHOLDER = `Lista: Saga Resident Evil
1. Resident Evil 4 Remake - Obra-prima absoluta
2. Resident Evil 2 Remake - Clássico moderno na RPD
3. Resident Evil Village - Castelo Dimitrescu
4. Resident Evil 7 - Terror em primeira pessoa

Lista: Prioridades para Zerar
1. Baldur's Gate 3 - 50 horas de campanha
2. Alan Wake 2
3. Persona 3 Reload`;

const PreviewCoverThumb: React.FC<{ title: string; coverUrl?: string }> = ({
  title,
  coverUrl,
}) => {
  const [hasError, setHasError] = useState(false);
  const validCover =
    coverUrl && coverUrl.trim() !== '' && coverUrl.trim() !== '/assets/default-cover.svg' && !hasError;

  return (
    <div
      className="relative w-8 h-11 rounded-[6px] overflow-hidden border border-[var(--ds-inset-border)] bg-[var(--ds-surface)] shrink-0 flex items-center justify-center"
      title={title}
    >
      {validCover ? (
        <img
          src={coverUrl}
          alt={title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <Gamepad2 className="w-3.5 h-3.5 text-[var(--ds-text-muted)] opacity-55" />
      )}
    </div>
  );
};

export const ImportBackloggdModal: React.FC = () => {
  const {
    games,
    isImportBackloggdModalOpen,
    setIsImportBackloggdModalOpen,
    importParsedBackloggdData,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'html' | 'text'>('html');
  const [inlineError, setInlineError] = useState<string | null>(null);

  const [rawHtml, setRawHtml] = useState('');
  const [rawText, setRawText] = useState('');

  const [isFetchingCovers, setIsFetchingCovers] = useState(false);
  const [coverProgress, setCoverProgress] = useState({ completed: 0, total: 0 });
  const requestIdRef = useRef(0);

  const [previewData, setPreviewData] = useState<ParsedBackloggdData | null>(null);
  const [importResult, setImportResult] = useState<{
    listsCreated: number;
    gamesAdded: number;
  } | null>(null);

  if (!isImportBackloggdModalOpen) return null;

  const closeModal = () => {
    requestIdRef.current += 1;
    setIsFetchingCovers(false);
    setIsImportBackloggdModalOpen(false);
  };

  const enrichAndPreview = async (parsed: ParsedBackloggdData) => {
    const currentRequestId = ++requestIdRef.current;
    setIsFetchingCovers(true);
    setCoverProgress({ completed: 0, total: 0 });

    try {
      const enriched = await enrichParsedListsWithCovers(
        parsed,
        games,
        (completed, total) => {
          if (requestIdRef.current === currentRequestId) {
            setCoverProgress({ completed, total });
          }
        }
      );

      if (requestIdRef.current === currentRequestId) {
        setPreviewData(enriched);
      }
    } catch {
      if (requestIdRef.current === currentRequestId) {
        setPreviewData(parsed);
      }
    } finally {
      if (requestIdRef.current === currentRequestId) {
        setIsFetchingCovers(false);
      }
    }
  };

  const handleProcessHtml = async () => {
    if (isFetchingCovers) return;
    setInlineError(null);
    if (!rawHtml.trim()) return;
    const parsed = parseBackloggdHtml(rawHtml);
    if (parsed.lists.length === 0) {
      setInlineError(
        'Não foram encontradas listas no código HTML fornecido. Verifique se copiou a página correta do Backloggd.'
      );
      return;
    }
    await enrichAndPreview(parsed);
  };

  const handleProcessText = async () => {
    if (isFetchingCovers) return;
    setInlineError(null);
    if (!rawText.trim()) return;
    const parsed = parseBackloggdText(rawText);
    if (parsed.lists.length === 0) {
      setInlineError('Nenhuma lista identificada no texto informado.');
      return;
    }
    await enrichAndPreview(parsed);
  };

  const handleConfirmImport = () => {
    if (!previewData) return;
    const result = importParsedBackloggdData(previewData);
    setImportResult(result);
    setTimeout(() => {
      setIsImportBackloggdModalOpen(false);
      setPreviewData(null);
      setImportResult(null);
      setInlineError(null);
      setRawHtml('');
      setRawText('');
    }, 1800);
  };

  const switchTab = (tab: 'html' | 'text') => {
    if (isFetchingCovers) return;
    setActiveTab(tab);
    setPreviewData(null);
    setInlineError(null);
  };

  const totalPreviewGames = previewData
    ? previewData.lists.reduce((acc, l) => acc + l.games.length, 0)
    : 0;
  const totalPreviewCovers = previewData
    ? previewData.lists.reduce(
        (acc, l) =>
          acc +
          l.games.filter(
            (g) => g.coverUrl && g.coverUrl.trim() !== '' && g.coverUrl !== '/assets/default-cover.svg'
          ).length,
        0
      )
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 pt-safe-top ds-modal-backdrop overflow-y-auto"
      onClick={closeModal}
    >
      <div
        className="relative w-full max-w-2xl min-w-0 ds-card overflow-hidden my-2 sm:my-6 max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 ds-bar border-b-2 border-[var(--ds-bar-border)] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="ds-section-icon w-9 h-9 flex items-center justify-center shrink-0">
              <FileDown className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-extrabold text-[var(--ds-text)] truncate">
                Importador do Backloggd
              </h2>
              <p className="text-[11px] sm:text-xs text-[var(--ds-text-muted)] font-medium truncate">
                Importe Listas e Jogos
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeModal}
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-[12px] text-[var(--ds-text-muted)] hover:text-[var(--ds-text)] hover:bg-[var(--ds-hover-tint)] transition-colors cursor-pointer shrink-0"
            aria-label="Fechar importador"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none bg-[var(--ds-surface-soft)] border-b-2 border-[var(--ds-inset-border)] px-3 sm:px-6 py-2.5 text-xs shrink-0">
          <button
            type="button"
            disabled={isFetchingCovers}
            onClick={() => switchTab('html')}
            className={`min-h-[40px] px-3.5 py-1.5 font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all cursor-pointer disabled:opacity-50 ${
              activeTab === 'html' ? 'ds-chip-active' : 'ds-chip'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Colar HTML</span>
          </button>

          <button
            type="button"
            disabled={isFetchingCovers}
            onClick={() => switchTab('text')}
            className={`min-h-[40px] px-3.5 py-1.5 font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all cursor-pointer disabled:opacity-50 ${
              activeTab === 'text' ? 'ds-chip-active' : 'ds-chip'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Texto Rápido</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1 min-w-0">
          {inlineError && (
            <div className="p-3 rounded-[12px] bg-[var(--ds-tint-coral)] border-2 border-[var(--ds-coral)]/40 text-[var(--ds-coral)] text-xs font-bold flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="min-w-0 break-words">{inlineError}</span>
            </div>
          )}

          {/* TAB 1: VIA HTML */}
          {activeTab === 'html' && !previewData && (
            <div className="space-y-4 min-w-0">
              <div className="p-4 ds-inset text-xs space-y-2">
                <span className="font-extrabold text-[var(--ds-blue)] block">Passo a Passo:</span>
                <ol className="list-decimal list-inside space-y-1 text-[var(--ds-text)] font-medium">
                  <li>Abra sua página de listas no Backloggd no navegador.</li>
                  <li>Copie o código-fonte HTML da página.</li>
                  <li>Cole no campo abaixo e toque em processar.</li>
                </ol>
              </div>

              <textarea
                rows={7}
                disabled={isFetchingCovers}
                placeholder="<!DOCTYPE html><html>... Cole aqui o código-fonte"
                value={rawHtml}
                onChange={(e) => setRawHtml(e.target.value)}
                className="ds-input w-full p-3 text-xs font-mono leading-relaxed disabled:opacity-60"
              />

              <button
                type="button"
                onClick={handleProcessHtml}
                disabled={!rawHtml.trim() || isFetchingCovers}
                className="ds-btn-primary min-h-[44px] w-full py-2.5 text-xs disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
              >
                {isFetchingCovers ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>
                      Buscando capas...
                      {coverProgress.total > 0
                        ? ` (${coverProgress.completed}/${coverProgress.total})`
                        : ''}
                    </span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Processar Listas</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* TAB 2: VIA TEXT */}
          {activeTab === 'text' && !previewData && (
            <div className="space-y-4 min-w-0">
              <textarea
                rows={9}
                disabled={isFetchingCovers}
                placeholder={TEXT_PLACEHOLDER}
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                className="ds-input w-full p-3 text-xs font-mono leading-relaxed disabled:opacity-60"
              />

              <button
                type="button"
                onClick={handleProcessText}
                disabled={!rawText.trim() || isFetchingCovers}
                className="ds-btn-primary min-h-[44px] w-full py-2.5 text-xs disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
              >
                {isFetchingCovers ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>
                      Buscando capas...
                      {coverProgress.total > 0
                        ? ` (${coverProgress.completed}/${coverProgress.total})`
                        : ''}
                    </span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Processar Lista de Jogos</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* PREVIEW VIEW */}
          {previewData && !importResult && (
            <div className="space-y-4 min-w-0">
              <div className="flex items-center justify-between gap-2 p-3 rounded-[12px] bg-[var(--ds-tint-mint)] border-2 border-[var(--ds-mint)]/40 text-xs text-[var(--ds-mint)]">
                <div className="flex items-center gap-2 font-bold min-w-0">
                  <Check className="w-4 h-4 shrink-0" />
                  <span className="truncate">Conteúdo identificado com sucesso!</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewData(null)}
                  className="min-h-[40px] px-2.5 text-[var(--ds-text)] hover:text-[var(--ds-accent)] font-bold underline shrink-0 cursor-pointer"
                >
                  Voltar
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="p-3 ds-inset">
                  <span className="text-[10px] font-mono font-bold text-[var(--ds-text-muted)] uppercase block">
                    Listas
                  </span>
                  <span className="text-xl font-extrabold font-mono tabular-nums text-[var(--ds-purple)]">
                    {previewData.lists.length}
                  </span>
                </div>
                <div className="p-3 ds-inset">
                  <span className="text-[10px] font-mono font-bold text-[var(--ds-text-muted)] uppercase block">
                    Jogos
                  </span>
                  <span className="text-xl font-extrabold font-mono tabular-nums text-[var(--ds-mint)]">
                    {totalPreviewGames}
                  </span>
                </div>
                <div className="p-3 ds-inset">
                  <span className="text-[10px] font-mono font-bold text-[var(--ds-text-muted)] uppercase block">
                    Capas
                  </span>
                  <span className="text-xl font-extrabold font-mono tabular-nums text-[var(--ds-blue)]">
                    {totalPreviewCovers}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {previewData.lists.map((l, i) => (
                  <div key={i} className="p-3 ds-inset text-xs space-y-2 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-extrabold text-[var(--ds-text)] truncate">{l.title}</h4>
                      <span className="font-mono font-bold tabular-nums text-[var(--ds-text-muted)] text-[11px] shrink-0">
                        {l.games.length} jogos
                      </span>
                    </div>
                    {l.games.length > 0 && (
                      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
                        {l.games.slice(0, 6).map((g, gIdx) => (
                          <PreviewCoverThumb
                            key={`${i}-${gIdx}-${g.title}`}
                            title={g.title}
                            coverUrl={g.coverUrl}
                          />
                        ))}
                        {l.games.length > 6 && (
                          <div className="w-8 h-11 rounded-[6px] border border-dashed border-[var(--ds-inset-border)] bg-[var(--ds-surface-soft)] shrink-0 flex items-center justify-center text-[10px] font-mono font-bold text-[var(--ds-text-muted)]">
                            +{l.games.length - 6}
                          </div>
                        )}
                      </div>
                    )}
                    <p className="text-[11px] text-[var(--ds-text-muted)] font-medium truncate">
                      {l.games.map((g) => g.title).join(', ')}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleConfirmImport}
                className="ds-btn-primary min-h-[44px] w-full py-3 text-xs cursor-pointer flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4 shrink-0" />
                <span>Confirmar e Adicionar à Coleção</span>
              </button>
            </div>
          )}

          {/* SUCCESS RESULT */}
          {importResult && (
            <div className="text-center py-8 space-y-3">
              <div className="ds-icon-box w-14 h-14 bg-[var(--ds-tint-mint)] text-[var(--ds-mint)] border-2 border-[var(--ds-mint)]/40 mx-auto flex items-center justify-center">
                <Check className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-extrabold text-[var(--ds-text)]">
                Importação Concluída!
              </h3>
              <p className="text-xs text-[var(--ds-text-muted)] font-mono font-bold tabular-nums">
                {importResult.listsCreated} listas · {importResult.gamesAdded} jogos.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
