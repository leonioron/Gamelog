import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { parseBackloggdHtml, parseBackloggdText, ParsedBackloggdData } from '../../utils/backloggdParser';
import {
  Globe,
  Code,
  FileText,
  X,
  ArrowRight,
  Check,
  AlertCircle,
  Loader2,
  ShieldAlert,
} from 'lucide-react';

export const ImportBackloggdModal: React.FC = () => {
  const {
    isImportBackloggdModalOpen,
    setIsImportBackloggdModalOpen,
    importParsedBackloggdData,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'url' | 'html' | 'text'>('url');
  const [url, setUrl] = useState('https://www.backloggd.com/u/Leonio_Ranulfo/lists/');
  const [isLoadingUrl, setIsLoadingUrl] = useState(false);
  const [inlineError, setInlineError] = useState<string | null>(null);
  const [isBotBlocked, setIsBotBlocked] = useState(false);

  const [rawHtml, setRawHtml] = useState('');
  const [rawText, setRawText] = useState(`Lista: Saga Resident Evil
1. Resident Evil 4 Remake - Obra-prima absoluta
2. Resident Evil 2 Remake - Clássico moderno na RPD
3. Resident Evil Village - Castelo Dimitrescu
4. Resident Evil 7 - Terror em primeira pessoa

Lista: Prioridades para Zerar
1. Baldur's Gate 3 - 50 horas de campanha
2. Alan Wake 2
3. Persona 3 Reload`);

  const [previewData, setPreviewData] = useState<ParsedBackloggdData | null>(null);
  const [importResult, setImportResult] = useState<{
    listsCreated: number;
    gamesAdded: number;
  } | null>(null);

  if (!isImportBackloggdModalOpen) return null;

  const handleFetchUrl = async () => {
    if (!url.trim()) return;
    setIsLoadingUrl(true);
    setInlineError(null);
    setIsBotBlocked(false);
    setPreviewData(null);

    const targetUrl = url.trim();
    const proxies = [
      `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`,
      `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`,
    ];

    let htmlResult: string | null = null;
    let gotBotChallenge = false;

    for (const proxyUrl of proxies) {
      try {
        const res = await fetch(proxyUrl, {
          headers: {
            Accept: 'text/html,application/xhtml+xml',
          },
        });

        if (res.ok) {
          const text = await res.text();
          if (
            text.includes("Making sure you're not a bot!") ||
            text.includes('anubis_challenge') ||
            text.includes('challenge-running')
          ) {
            gotBotChallenge = true;
          } else if (text.includes('backloggd') || text.includes('<html') || text.includes('card')) {
            htmlResult = text;
            break;
          }
        }
      } catch {
        // Tenta próximo proxy
      }
    }

    setIsLoadingUrl(false);

    if (htmlResult) {
      const parsed = parseBackloggdHtml(htmlResult);
      if (parsed.lists.length === 0) {
        setInlineError(
          'A página foi carregada, mas não foi possível identificar listas públicas estruturadas. Experimente a aba "Colar HTML".'
        );
      } else {
        setPreviewData(parsed);
      }
    } else if (gotBotChallenge) {
      setIsBotBlocked(true);
      setInlineError(
        'O Backloggd ativou a proteção anti-bot Cloudflare bloqueando requisições diretas.'
      );
    } else {
      setInlineError(
        'Não foi possível acessar a URL diretamente por CORS/rede ou modo offline. Use a aba "Colar HTML" ou "Texto Rápido".'
      );
    }
  };

  const handleProcessHtml = () => {
    setInlineError(null);
    if (!rawHtml.trim()) return;
    const parsed = parseBackloggdHtml(rawHtml);
    if (parsed.lists.length === 0) {
      setInlineError(
        'Não foram encontradas listas no código HTML fornecido. Verifique se copiou a página correta do Backloggd.'
      );
      return;
    }
    setPreviewData(parsed);
  };

  const handleProcessText = () => {
    setInlineError(null);
    if (!rawText.trim()) return;
    const parsed = parseBackloggdText(rawText);
    if (parsed.lists.length === 0) {
      setInlineError('Nenhuma lista identificada no texto informado.');
      return;
    }
    setPreviewData(parsed);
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
    }, 1800);
  };

  const switchTab = (tab: 'url' | 'html' | 'text') => {
    setActiveTab(tab);
    setPreviewData(null);
    setInlineError(null);
    setIsBotBlocked(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 pt-safe-top ds-modal-backdrop overflow-y-auto"
      onClick={() => setIsImportBackloggdModalOpen(false)}
    >
      <div
        className="relative w-full max-w-2xl min-w-0 ds-card overflow-hidden my-2 sm:my-6 max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 ds-bar border-b-2 border-[var(--ds-bar-border)] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="ds-icon-box w-9 h-9 bg-[#FFF0DB] text-[#D96500] border border-[#E7AE70] font-extrabold text-sm shrink-0">
              B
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
            onClick={() => setIsImportBackloggdModalOpen(false)}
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
            onClick={() => switchTab('url')}
            className={`min-h-[40px] px-3.5 py-1.5 font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              activeTab === 'url' ? 'ds-chip-active' : 'ds-chip'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Via URL</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab('html')}
            className={`min-h-[40px] px-3.5 py-1.5 font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              activeTab === 'html' ? 'ds-chip-active' : 'ds-chip'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Colar HTML</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab('text')}
            className={`min-h-[40px] px-3.5 py-1.5 font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all cursor-pointer ${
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
            <div className="p-3 rounded-[12px] bg-[#FDEBF0] border-2 border-[#E79AAF] text-[#C93B62] text-xs font-bold flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="min-w-0 break-words">{inlineError}</span>
            </div>
          )}

          {/* TAB 1: VIA URL */}
          {activeTab === 'url' && !previewData && (
            <div className="space-y-4 min-w-0">
              <div className="min-w-0">
                <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
                  URL do Perfil ou Lista no Backloggd:
                </label>
                <div className="flex flex-col sm:flex-row gap-2 min-w-0">
                  <input
                    type="url"
                    placeholder="https://www.backloggd.com/u/usuario/lists/"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="ds-input min-h-[44px] flex-1 min-w-0 w-full px-3.5 py-2.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleFetchUrl}
                    disabled={isLoadingUrl || !url.trim()}
                    className="ds-btn-primary min-h-[44px] px-4 py-2.5 text-xs disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 shrink-0"
                  >
                    {isLoadingUrl ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Buscando...</span>
                      </>
                    ) : (
                      <>
                        <Globe className="w-4 h-4" />
                        <span>Carregar URL</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-4 ds-inset text-xs text-[var(--ds-text)] space-y-2">
                <div className="flex items-center gap-2 font-extrabold text-[var(--ds-accent-dark)]">
                  <ShieldAlert className="w-4 h-4 text-[#D96500] shrink-0" />
                  <span>Proteção Anti-Bot & Modo Offline</span>
                </div>
                <p className="leading-relaxed text-[var(--ds-text-muted)] font-medium">
                  Caso o Backloggd bloqueie a leitura automática ou você esteja sem internet, use a aba{' '}
                  <strong className="text-[var(--ds-text)]">"Colar HTML"</strong> ou{' '}
                  <strong className="text-[var(--ds-text)]">"Texto Rápido"</strong> para importar 100% offline.
                </p>
              </div>

              {isBotBlocked && (
                <button
                  type="button"
                  onClick={() => switchTab('html')}
                  className="ds-btn-primary min-h-[44px] w-full py-2.5 px-3 text-xs cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Ir para aba "Colar HTML"</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

          {/* TAB 2: VIA HTML */}
          {activeTab === 'html' && !previewData && (
            <div className="space-y-4 min-w-0">
              <div className="p-4 ds-inset text-xs space-y-2">
                <span className="font-extrabold text-[#1D78B8] block">Passo a Passo:</span>
                <ol className="list-decimal list-inside space-y-1 text-[var(--ds-text)] font-medium">
                  <li>Abra sua página de listas no Backloggd no navegador.</li>
                  <li>Copie o código-fonte HTML da página.</li>
                  <li>Cole no campo abaixo e toque em processar.</li>
                </ol>
              </div>

              <textarea
                rows={7}
                placeholder="<!DOCTYPE html><html>... Cole aqui o código-fonte"
                value={rawHtml}
                onChange={(e) => setRawHtml(e.target.value)}
                className="ds-input w-full p-3 text-xs font-mono leading-relaxed"
              />

              <button
                type="button"
                onClick={handleProcessHtml}
                disabled={!rawHtml.trim()}
                className="ds-btn-primary min-h-[44px] w-full py-2.5 text-xs disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>Processar Listas</span>
              </button>
            </div>
          )}

          {/* TAB 3: VIA TEXT */}
          {activeTab === 'text' && !previewData && (
            <div className="space-y-4 min-w-0">
              <textarea
                rows={8}
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                className="ds-input w-full p-3 text-xs font-mono leading-relaxed"
              />

              <button
                type="button"
                onClick={handleProcessText}
                disabled={!rawText.trim()}
                className="ds-btn-primary min-h-[44px] w-full py-2.5 text-xs disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>Processar Lista de Jogos</span>
              </button>
            </div>
          )}

          {/* PREVIEW VIEW */}
          {previewData && !importResult && (
            <div className="space-y-4 min-w-0">
              <div className="flex items-center justify-between gap-2 p-3 rounded-[12px] bg-[#E3F7EF] border-2 border-[#78C7A6] text-xs text-[#16805A]">
                <div className="flex items-center gap-2 font-bold min-w-0">
                  <Check className="w-4 h-4 shrink-0" />
                  <span className="truncate">Conteúdo identificado com sucesso!</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewData(null)}
                  className="min-h-[40px] px-2.5 text-[var(--ds-text)] hover:text-[var(--ds-accent-dark)] font-bold underline shrink-0 cursor-pointer"
                >
                  Voltar
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-center">
                <div className="p-3 ds-inset">
                  <span className="text-[10px] font-mono font-bold text-[var(--ds-text-muted)] uppercase block">
                    Listas
                  </span>
                  <span className="text-xl font-extrabold font-mono tabular-nums text-[#7C44B8]">
                    {previewData.lists.length}
                  </span>
                </div>
                <div className="p-3 ds-inset">
                  <span className="text-[10px] font-mono font-bold text-[var(--ds-text-muted)] uppercase block">
                    Jogos
                  </span>
                  <span className="text-xl font-extrabold font-mono tabular-nums text-[#16805A]">
                    {previewData.lists.reduce((acc, l) => acc + l.games.length, 0)}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {previewData.lists.map((l, i) => (
                  <div key={i} className="p-3 ds-inset text-xs space-y-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-extrabold text-[var(--ds-text)] truncate">{l.title}</h4>
                      <span className="font-mono font-bold tabular-nums text-[var(--ds-text-muted)] text-[11px] shrink-0">
                        {l.games.length} jogos
                      </span>
                    </div>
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
              <div className="ds-icon-box w-14 h-14 bg-[#E3F7EF] text-[#16805A] border-2 border-[#78C7A6] mx-auto">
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
