import React from 'react';
import { useStore } from '../context/StoreContext';
import { ActiveView } from '../types';
import { AppBrandIcon } from './AppBrandIcon';
import packageJson from '../../package.json';

export const Navbar: React.FC = () => {
  const {
    theme,
    activeView,
    setActiveView,
    setSelectedListId,
  } = useStore();

  const navLinks: { view: ActiveView; label: string }[] = [
    { view: 'overview', label: 'Início' },
    { view: 'lists', label: 'Listas' },
    { view: 'games', label: 'Jogos' },
    { view: 'settings', label: 'Configurações' },
  ];

  const handleNavClick = (view: ActiveView) => {
    setActiveView(view);
    if (view !== 'lists') {
      setSelectedListId(null);
    }
  };

  return (
    <header className="sticky top-0 z-40 ds-bar border-b-2 pt-safe-top transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 min-w-0">
        {/* Brand wordmark + app version from package.json */}
        <button
          type="button"
          onClick={() => handleNavClick('overview')}
          className="min-h-[44px] flex items-center gap-2.5 group cursor-pointer focus:outline-none whitespace-nowrap shrink-0 pr-2"
        >
          <AppBrandIcon
            theme={theme}
            className="w-8 h-8 ds-icon-box border border-[var(--ds-card-border)] shadow-sm shrink-0"
          />
          <span className="text-lg md:text-xl font-display font-extrabold tracking-tight text-[var(--ds-text)] group-hover:text-[var(--ds-accent)] transition-colors">
            Gamelog
          </span>
          <span className="text-[11px] font-mono tabular-nums font-bold text-[var(--ds-text-muted)] ds-inset px-2 py-0.5 rounded-[10px]">
            v{packageJson.version}
          </span>
        </button>

        {/* Desktop single-line navigation links */}
        <nav className="hidden md:flex items-center gap-1.5 min-w-0 overflow-x-auto scrollbar-none">
          {navLinks.map((item) => {
            const isActive = activeView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNavClick(item.view)}
                className={`min-h-[42px] px-3.5 py-1.5 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'ds-chip-active'
                    : 'rounded-[12px] font-bold text-[var(--ds-text-muted)] hover:text-[var(--ds-text)] hover:bg-[var(--ds-hover-tint)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
