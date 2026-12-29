import React from 'react';
import { AlertTriangle, Trash2, Info, X } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'info';
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  confirmLabel = 'Excluir',
  cancelLabel = 'Cancelar',
  variant = 'danger',
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 pt-safe-top ds-modal-backdrop overflow-y-auto"
      onClick={onCancel}
    >
      <div
        className="relative w-full max-w-md min-w-0 ds-card overflow-hidden p-5 sm:p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3.5 min-w-0">
          <div
            className={`ds-icon-box p-3 border shrink-0 ${
              variant === 'danger'
                ? 'bg-[var(--ds-tint-coral)] text-[var(--ds-coral)] border-[var(--ds-coral)]/30'
                : variant === 'info'
                ? 'bg-[var(--ds-tint-blue)] text-[var(--ds-blue)] border-[var(--ds-blue)]/30'
                : 'bg-[var(--ds-tint-orange)] text-[var(--ds-orange)] border-[var(--ds-accent)]/30'
            }`}
          >
            {variant === 'danger' ? (
              <Trash2 className="w-5 h-5" />
            ) : variant === 'info' ? (
              <Info className="w-5 h-5" />
            ) : (
              <AlertTriangle className="w-5 h-5" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-base font-extrabold text-[var(--ds-text)] tracking-tight break-words">
              {title}
            </h3>
            <p className="text-xs text-[var(--ds-text-muted)] mt-1.5 leading-relaxed break-words">
              {message}
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="ds-btn-secondary min-h-[40px] min-w-[40px] -mt-1 -mr-1 flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Fechar confirmação"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 ds-divider-top">
          <button
            type="button"
            onClick={onCancel}
            className="ds-btn-secondary min-h-[44px] px-4 py-2 text-xs cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onCancel();
            }}
            className={`min-h-[44px] px-4 py-2 text-xs cursor-pointer flex items-center gap-1.5 ${
              variant === 'danger' ? 'ds-btn-danger' : 'ds-btn-primary'
            }`}
          >
            {variant === 'danger' ? (
              <Trash2 className="w-3.5 h-3.5 shrink-0" />
            ) : variant === 'info' ? (
              <Info className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>{confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
