import React from 'react';
import { useStore } from '../context/StoreContext';
import { Home, ListChecks, Gamepad2, Settings } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const { activeView, setActiveView, setSelectedListId, theme } = useStore();

  const isColorful = theme === 'colorful';

  const tabs: {
    id: string;
    label: string;
    icon: React.ElementType;
    isActive: boolean;
    colorfulIcon: string;
    onSelect: () => void;
  }[] = [
    {
      id: 'overview',
      label: 'Início',
      icon: Home,
      isActive: activeView === 'overview',
      colorfulIcon: 'text-[#EC4899]',
      onSelect: () => {
        setActiveView('overview');
        setSelectedListId(null);
      },
    },
    {
      id: 'lists',
      label: 'Listas',
      icon: ListChecks,
      isActive: activeView === 'lists',
      colorfulIcon: 'text-[#8B5CF6]',
      onSelect: () => {
        setActiveView('lists');
        setSelectedListId(null);
      },
    },
    {
      id: 'games',
      label: 'Jogos',
      icon: Gamepad2,
      isActive: activeView === 'games',
      colorfulIcon: 'text-[#0EA5E9]',
      onSelect: () => {
        setActiveView('games');
        setSelectedListId(null);
      },
    },
    {
      id: 'settings',
      label: 'Ajustes',
      icon: Settings,
      isActive: activeView === 'settings',
      colorfulIcon: 'text-[#10B981]',
      onSelect: () => {
        setActiveView('settings');
        setSelectedListId(null);
      },
    },
  ];

  return (
    <nav
      aria-label="Navegação principal mobile"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden ds-bar border-t-2 pb-safe-bottom"
    >
      <div className="grid grid-cols-4 h-16 px-1.5 gap-1 items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={tab.onSelect}
              aria-label={tab.id === 'settings' ? 'Configurações' : tab.label}
              className={`min-h-[48px] min-w-[44px] flex flex-col items-center justify-center gap-0.5 py-1 transition-all cursor-pointer ${
                tab.isActive
                  ? 'ds-chip-active'
                  : 'rounded-[12px] text-[var(--ds-text-muted)] hover:text-[var(--ds-text)]'
              }`}
            >
              <Icon
                className={`w-5 h-5 ${
                  tab.isActive
                    ? isColorful
                      ? tab.colorfulIcon
                      : 'text-[var(--ds-accent)]'
                    : isColorful
                    ? tab.colorfulIcon
                    : ''
                }`}
              />
              <span className="text-[11px] font-bold leading-none tracking-tight">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
