import React from 'react';
import { useStore } from '../../context/StoreContext';
import { AppTheme } from '../../types';
import packageJson from '../../../package.json';
import {
  Settings,
  Palette,
  Database,
  User,
  Check,
  ChevronRight,
  MapPin,
} from 'lucide-react';

interface ThemeOption {
  id: AppTheme;
  name: string;
  description: string;
  canvasBg: string;
  dotColor: string;
  cardBg: string;
  cardBorder: string;
  primaryBg: string;
  chipBg: string;
  chipBorder: string;
  swatches: string[];
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'cream',
    name: 'Creme Retrô',
    description: 'Pastel creme clássico com cartões perolados e laranja vibrante.',
    canvasBg: '#EFE7A3',
    dotColor: 'rgba(148, 138, 76, 0.35)',
    cardBg: 'linear-gradient(180deg, #FFFFFF 0%, #FAF8F0 65%, #EAE6D7 100%)',
    cardBorder: '#B9B28E',
    primaryBg: 'linear-gradient(180deg, #FF9933 0%, #D66400 100%)',
    chipBg: '#FFE1B8',
    chipBorder: '#D96500',
    swatches: ['#EFE7A3', '#FAF8F0', '#FF9933', '#4A4634'],
  },
  {
    id: 'blue',
    name: 'Azul Celeste',
    description: 'Focado em tons de azul céu, superfícies gelo e botão cobalto.',
    canvasBg: '#D5E9FF',
    dotColor: 'rgba(43, 108, 176, 0.3)',
    cardBg: 'linear-gradient(180deg, #FFFFFF 0%, #F3F8FF 65%, #DCEBFA 100%)',
    cardBorder: '#8EB1D6',
    primaryBg: 'linear-gradient(180deg, #3B9DFF 0%, #125EC2 100%)',
    chipBg: '#C4E2FF',
    chipBorder: '#1A78E5',
    swatches: ['#D5E9FF', '#F3F8FF', '#1A78E5', '#1D3552'],
  },
  {
    id: 'colorful',
    name: 'Arco-Íris Pop',
    description: 'Visual vibrante e alegre com pastel multicolorido e rosa coral.',
    canvasBg:
      'linear-gradient(135deg, #E2F4FF 0%, #F5E8FF 38%, #FFE8F3 72%, #FFF3D6 100%)',
    dotColor: 'rgba(147, 84, 198, 0.28)',
    cardBg: 'linear-gradient(180deg, #FFFFFF 0%, #FFF8FC 65%, #F1E8FA 100%)',
    cardBorder: '#C2A2DF',
    primaryBg: 'linear-gradient(180deg, #FF6495 0%, #C92664 100%)',
    chipBg: '#FFD6E8',
    chipBorder: '#E03A7A',
    swatches: ['#38BDF8', '#34D399', '#F59E0B', '#EC4899', '#8B5CF6'],
  },
];

export const ViewSettings: React.FC = () => {
  const {
    theme,
    setTheme,
    setIsBackupModalOpen,
    setIsEditProfileModalOpen,
    userProfile,
    games,
    lists,
    gameStories,
  } = useStore();

  const storiesCount = Object.keys(gameStories).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-10 space-y-6 min-w-0">
      {/* Page Header */}
      <div className="flex items-center gap-3 pb-4 ds-divider min-w-0">
        <div className="ds-icon-box p-2.5 bg-[#F1E8FC] border border-[#7C44B8]/25 text-[#7C44B8] shrink-0">
          <Settings className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ds-text)] tracking-tight truncate">
            Configurações
          </h2>
          <p className="text-xs text-[var(--ds-text-muted)] mt-0.5 truncate">
            Personalize o tema visual, gerencie backups offline e edite seu perfil.
          </p>
        </div>
      </div>

      {/* Section 1: Color Themes */}
      <section className="ds-card p-4 sm:p-6 space-y-4 min-w-0">
        <div className="flex items-center gap-2.5 pb-3 ds-divider">
          <span className="ds-icon-box p-2 bg-[#FFF1DC] text-[#D96500] shrink-0">
            <Palette className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-extrabold text-[var(--ds-text)]">
              Tema de Cores
            </h3>
            <p className="text-xs text-[var(--ds-text-muted)]">
              Escolha a paleta do Gamelog — aplicada na hora em todas as telas.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {THEME_OPTIONS.map((opt) => {
            const isActive = theme === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTheme(opt.id)}
                className={`text-left p-3.5 rounded-[16px] border-2 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isActive
                    ? 'ds-chip-active shadow-md'
                    : 'ds-chip hover:border-[var(--ds-accent)]'
                }`}
              >
                {/* Mini Theme Preview Window */}
                <div
                  className="w-full h-24 rounded-[12px] p-2.5 border flex flex-col justify-between relative overflow-hidden"
                  style={{
                    background: opt.canvasBg,
                    borderColor: opt.cardBorder,
                  }}
                >
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundImage: `radial-gradient(${opt.dotColor} 1.25px, transparent 1.25px)`,
                      backgroundSize: '10px 10px',
                    }}
                  />
                  {/* Mini pearl card */}
                  <div
                    className="relative z-10 rounded-[8px] p-2 border flex items-center justify-between gap-2 shadow-xs"
                    style={{
                      background: opt.cardBg,
                      borderColor: opt.cardBorder,
                    }}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-5 h-2 rounded-full"
                        style={{ backgroundColor: opt.chipBorder }}
                      />
                      <span
                        className="w-8 h-2 rounded-full opacity-40"
                        style={{ backgroundColor: opt.cardBorder }}
                      />
                    </div>
                    <span
                      className="w-5 h-3 rounded-[5px] border"
                      style={{
                        backgroundColor: opt.chipBg,
                        borderColor: opt.chipBorder,
                      }}
                    />
                  </div>
                  {/* Mini primary glossy button */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      {opt.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-3.5 h-3.5 rounded-full border border-white/80 shadow-xs"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <span
                      className="h-4 w-11 rounded-[6px] shadow-xs"
                      style={{ background: opt.primaryBg }}
                    />
                  </div>
                </div>

                {/* Label & Description */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[var(--ds-text)]">
                      {opt.name}
                    </span>
                    {isActive && (
                      <span className="w-6 h-6 rounded-full bg-[var(--ds-accent)] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[var(--ds-text-muted)] leading-relaxed font-medium">
                    {opt.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 2: Backup & Portability */}
      <section className="ds-card p-4 sm:p-6 space-y-4 min-w-0">
        <div className="flex items-center gap-2.5 pb-3 ds-divider">
          <span className="ds-icon-box p-2 bg-[#E3F1FC] text-[#1D78B8] shrink-0">
            <Database className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-extrabold text-[var(--ds-text)]">
              Backup & Dados Offline
            </h3>
            <p className="text-xs text-[var(--ds-text-muted)]">
              Exporte sua biblioteca em JSON ou CSV, importe backups ou restaure os dados iniciais.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="ds-inset p-3">
            <span className="text-[11px] font-bold text-[var(--ds-text-muted)] block">
              Jogos
            </span>
            <span className="text-lg font-extrabold font-mono tabular-nums text-[var(--ds-text)]">
              {games.length}
            </span>
          </div>
          <div className="ds-inset p-3">
            <span className="text-[11px] font-bold text-[var(--ds-text-muted)] block">
              Listas
            </span>
            <span className="text-lg font-extrabold font-mono tabular-nums text-[var(--ds-text)]">
              {lists.length}
            </span>
          </div>
          <div className="ds-inset p-3">
            <span className="text-[11px] font-bold text-[var(--ds-text-muted)] block">
              Estórias
            </span>
            <span className="text-lg font-extrabold font-mono tabular-nums text-[var(--ds-text)]">
              {storiesCount}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsBackupModalOpen(true)}
          className="ds-btn-primary min-h-[46px] w-full px-4 py-2.5 text-xs sm:text-sm flex items-center justify-between cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Database className="w-4 h-4 shrink-0" />
            <span>Abrir Backup (Exportar JSON / CSV & Importar)</span>
          </span>
          <ChevronRight className="w-4 h-4 shrink-0" />
        </button>
      </section>

      {/* Section 3: Profile & App Info */}
      <section className="ds-card p-4 sm:p-6 space-y-4 min-w-0">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3 min-w-0">
            <span className="ds-icon-box p-2.5 bg-[#E4F6EE] text-[#16805A] shrink-0">
              <User className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-extrabold text-[var(--ds-text)] truncate">
                {userProfile.displayName}
              </h3>
              <p className="text-xs text-[var(--ds-text-muted)] flex items-center gap-1.5 flex-wrap">
                <span className="font-mono">@{userProfile.username}</span>
                {userProfile.location && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-0.5">
                      <MapPin className="w-3 h-3" />
                      {userProfile.location}
                    </span>
                  </>
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsEditProfileModalOpen(true)}
            className="ds-btn-secondary min-h-[44px] px-4 py-2 text-xs cursor-pointer shrink-0"
          >
            Editar Perfil
          </button>
        </div>

        <div className="ds-divider-top pt-3 flex items-center justify-between text-xs text-[var(--ds-text-muted)]">
          <span>Gamelog · Armazenamento 100% local offline</span>
          <span className="font-mono font-bold tabular-nums text-[var(--ds-text)]">
            v{packageJson.version}
          </span>
        </div>
      </section>
    </div>
  );
};
