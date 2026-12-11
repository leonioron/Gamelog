import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Loader2, ChevronDown } from 'lucide-react';

interface InfiniteScrollTriggerProps {
  visibleCount: number;
  totalItems: number;
  batchSize?: number;
  onLoadMore: () => void;
  itemLabel?: string;
}

export const InfiniteScrollTrigger: React.FC<InfiniteScrollTriggerProps> = ({
  visibleCount,
  totalItems,
  batchSize = 10,
  onLoadMore,
  itemLabel = 'itens',
}) => {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isLoadingRef = useRef(false);
  const [isLoading, setIsLoading] = useState(false);

  const displayedCount = Math.min(visibleCount, totalItems);
  const hasMore = displayedCount < totalItems;

  const triggerLoadMore = useCallback(() => {
    if (!hasMore || isLoadingRef.current) return;
    isLoadingRef.current = true;
    setIsLoading(true);

    timerRef.current = setTimeout(() => {
      onLoadMore();
      isLoadingRef.current = false;
      setIsLoading(false);
      timerRef.current = null;
    }, 320);
  }, [hasMore, onLoadMore]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      isLoadingRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!hasMore) return;
    const node = sentinelRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          triggerLoadMore();
        }
      },
      {
        rootMargin: '140px 0px',
        threshold: 0.05,
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, triggerLoadMore, displayedCount]);

  if (totalItems <= batchSize) return null;

  return (
    <div
      ref={sentinelRef}
      className="flex flex-col items-center justify-center gap-2.5 pt-4 pb-2 border-t border-white/5"
    >
      {hasMore ? (
        isLoading ? (
          <div
            role="status"
            aria-live="polite"
            className="min-h-[44px] inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-300"
          >
            <Loader2 className="w-4 h-4 animate-spin text-indigo-400 shrink-0" />
            <span>Carregando mais {itemLabel}...</span>
            <span className="inline-flex items-center gap-1 ml-0.5" aria-hidden="true">
              <span className="w-1 h-1 rounded-full bg-indigo-400 animate-bounce [animation-delay:-0.2s]" />
              <span className="w-1 h-1 rounded-full bg-indigo-400 animate-bounce [animation-delay:-0.1s]" />
              <span className="w-1 h-1 rounded-full bg-indigo-400 animate-bounce" />
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={triggerLoadMore}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#090D14] hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronDown className="w-4 h-4 text-indigo-400 shrink-0" />
            <span className="tabular-nums">
              Carregar mais ({displayedCount} de {totalItems})
            </span>
          </button>
        )
      ) : (
        <span className="text-[11px] font-mono tabular-nums text-slate-500 py-1">
          Todos os {totalItems} {itemLabel} exibidos
        </span>
      )}
    </div>
  );
};
