import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { Layers, X, Trash2, Award } from 'lucide-react';
import { ConfirmModal } from './ConfirmModal';

export const ListModal: React.FC = () => {
  const {
    listModalData,
    closeListModal,
    createList,
    updateList,
    deleteList,
    setSelectedListId,
    setActiveView,
  } = useStore();
  const { isOpen, list } = listModalData;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isRanked, setIsRanked] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  useEffect(() => {
    setIsConfirmingDelete(false);
    if (list) {
      setTitle(list.title);
      setDescription(list.description || '');
      setIsRanked(list.isRanked || false);
    } else {
      setTitle('');
      setDescription('');
      setIsRanked(false);
    }
  }, [list, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (list) {
      updateList(list.id, {
        title: title.trim(),
        description: description.trim(),
        isRanked,
      });
    } else {
      const created = createList(
        title.trim(),
        description.trim(),
        isRanked
      );
      setSelectedListId(created.id);
      setActiveView('lists');
    }
    closeListModal();
  };

  const handleConfirmDelete = () => {
    if (list) {
      deleteList(list.id);
      setIsConfirmingDelete(false);
      closeListModal();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 pt-safe-top ds-modal-backdrop overflow-y-auto"
      onClick={closeListModal}
    >
      <div
        className="relative w-full max-w-md min-w-0 ds-card overflow-hidden my-2 sm:my-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 ds-bar border-b-2">
          <div className="flex items-center gap-2 min-w-0">
            <Layers className="w-4 h-4 text-[#7C44B8] shrink-0" />
            <h2 className="text-sm font-extrabold text-[var(--ds-text)] truncate">
              {list ? 'Editar Lista de Jogos' : 'Criar Nova Lista de Jogos'}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeListModal}
            className="ds-btn-secondary min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Fechar modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 min-w-0">
          <div>
            <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
              Título da Lista *
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Saga Resident Evil, GOTY por Ano..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="ds-input min-h-[44px] w-full px-3.5 py-2.5 text-xs sm:text-sm"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs text-[var(--ds-text-muted)] mb-1.5 font-bold">
              Descrição da Lista (opcional)
            </label>
            <textarea
              rows={2}
              placeholder="Ex: Ordem de preferência dos jogos..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="ds-input w-full p-3 text-xs resize-none"
            />
          </div>

          <label className="ds-inset min-h-[44px] flex items-center justify-between gap-3 p-3 cursor-pointer">
            <div className="flex items-center gap-2.5 min-w-0">
              <Award className="w-4 h-4 text-[#D96500] shrink-0" />
              <div className="min-w-0">
                <span className="block text-xs font-extrabold text-[var(--ds-text)]">
                  Lista Ranqueada / Ordenada
                </span>
                <span className="block text-[11px] text-[var(--ds-text-muted)]">
                  Exibe numeração (#1, #2, #3...) e permite ordenar.
                </span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={isRanked}
              onChange={(e) => setIsRanked(e.target.checked)}
              className="w-5 h-5 accent-[#D96500] cursor-pointer shrink-0"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-4 ds-divider-top">
            {list ? (
              <button
                type="button"
                onClick={() => setIsConfirmingDelete(true)}
                className="ds-btn-secondary min-h-[44px] flex items-center gap-1.5 px-3 py-2 text-xs text-[#C93B62] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5 shrink-0" />
                <span>Excluir</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={closeListModal}
                className="ds-btn-secondary min-h-[44px] px-3.5 py-2 text-xs cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={!title.trim()}
                className="ds-btn-primary min-h-[44px] px-4 py-2 text-xs cursor-pointer"
              >
                {list ? 'Salvar Alterações' : 'Criar Lista'}
              </button>
            </div>
          </div>
        </form>
      </div>

      <ConfirmModal
        isOpen={isConfirmingDelete}
        title="Excluir Lista"
        message={`Deseja realmente excluir a lista "${list?.title}"? Esta ação removerá a lista e sua ordenação de jogos.`}
        confirmLabel="Excluir Lista"
        cancelLabel="Cancelar"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsConfirmingDelete(false)}
      />
    </div>
  );
};
