import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ToastContainer } from './components/ToastContainer';
import { ViewOverview } from './components/views/ViewOverview';
import { ViewLists } from './components/views/ViewLists';
import { ViewGames } from './components/views/ViewGames';
import { ViewSettings } from './components/views/ViewSettings';

// Modals
import { GameDetailModal } from './components/modals/GameDetailModal';
import { GameStoryModal } from './components/modals/GameStoryModal';
import { AddGameToListModal } from './components/modals/AddGameToListModal';
import { ListModal } from './components/modals/ListModal';
import { CustomGameModal } from './components/modals/CustomGameModal';
import { BackupModal } from './components/modals/BackupModal';
import { EditProfileModal } from './components/modals/EditProfileModal';
import { ImportBackloggdModal } from './components/modals/ImportBackloggdModal';

const MainApp: React.FC = () => {
  const { activeView, userProfile } = useStore();

  return (
    <div className="min-h-screen ds-canvas flex flex-col font-sans selection:bg-[var(--ds-selection-bg)] selection:text-white overflow-x-clip">
      {/* Sticky Top Bar Navigation flush at the top */}
      <Navbar />

      {/* Main View Router */}
      <main className="flex-1 min-w-0 pb-mobile-nav">
        {activeView === 'overview' && <ViewOverview />}
        {activeView === 'lists' && <ViewLists />}
        {activeView === 'games' && <ViewGames />}
        {activeView === 'settings' && <ViewSettings />}
      </main>

      {/* Desktop Footer */}
      <footer className="hidden md:block mt-auto ds-bar border-t-2 py-5 text-center text-xs text-[var(--ds-text-muted)]">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold text-[var(--ds-text)]">Gamelog</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium">{userProfile.displayName}</span>
          </div>

          <p className="text-[11px] text-[var(--ds-text-muted)]">
            Organizador offline-first de backlog: Listas, Jogos & Estórias.
          </p>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Navigation (4 main tabs) */}
      <MobileBottomNav />

      {/* Toast Feedback */}
      <ToastContainer />

      {/* Modals */}
      <GameDetailModal />
      <GameStoryModal />
      <AddGameToListModal />
      <ListModal />
      <CustomGameModal />
      <BackupModal />
      <EditProfileModal />
      <ImportBackloggdModal />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainApp />
    </StoreProvider>
  );
}
