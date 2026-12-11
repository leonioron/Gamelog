import React from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-20 md:bottom-6 right-4 left-4 sm:left-auto sm:w-96 z-[110] flex flex-col gap-2 pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isInfo = toast.type === 'info';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto ds-card flex items-center gap-3 px-4 py-3 text-xs font-bold transition-all ${
              isError
                ? '!border-[#C93B62]'
                : isInfo
                ? '!border-[#1D78B8]'
                : '!border-[#16805A]'
            }`}
          >
            {isError ? (
              <AlertCircle className="w-4 h-4 text-[#C93B62] shrink-0" />
            ) : isInfo ? (
              <Info className="w-4 h-4 text-[#1D78B8] shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#16805A] shrink-0" />
            )}

            <span className="flex-1 min-w-0 leading-snug break-words text-[var(--ds-text)]">{toast.message}</span>

            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="min-h-[40px] min-w-[40px] -my-2 -mr-2 flex items-center justify-center text-[var(--ds-text-muted)] hover:text-[var(--ds-text)] rounded-[10px] shrink-0 cursor-pointer"
              aria-label="Fechar aviso"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
