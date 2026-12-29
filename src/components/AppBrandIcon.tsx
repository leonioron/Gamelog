import React, { useId } from 'react';
import { AppTheme } from '../types';

interface AppBrandIconProps {
  theme: AppTheme;
  className?: string;
}

interface IconPalette {
  outer: [string, string, string];
  card: [string, string, string];
  rim: [string, string];
  padFill: string;
  padStroke: string;
  dpad: string;
  btnA: string;
  btnB: string;
}

const ICON_PALETTES: Record<AppTheme, IconPalette> = {
  neon: {
    outer: ['#131D17', '#0B0F0D', '#060907'],
    card: ['#1A271F', '#121B15', '#0D1410'],
    rim: ['#4ADE80', '#16A34A'],
    padFill: '#0B1610',
    padStroke: '#86EFAC',
    dpad: '#22C55E',
    btnA: '#4ADE80',
    btnB: '#22C55E',
  },
  cream: {
    outer: ['#F6F0BC', '#EFE7A3', '#E1D68A'],
    card: ['#FFFFFF', '#FAF8F0', '#EFEBD8'],
    rim: ['#FF9933', '#D96500'],
    padFill: '#FFF5E6',
    padStroke: '#4A4634',
    dpad: '#D96500',
    btnA: '#16805A',
    btnB: '#C93B62',
  },
  blue: {
    outer: ['#E6F2FF', '#D5E9FF', '#B8D8FA'],
    card: ['#FFFFFF', '#F3F8FF', '#DCEBFA'],
    rim: ['#3B9DFF', '#125EC2'],
    padFill: '#E6F3FF',
    padStroke: '#1D3552',
    dpad: '#1A78E5',
    btnA: '#0EA5E9',
    btnB: '#125EC2',
  },
  colorful: {
    outer: ['#E2F4FF', '#F5E8FF', '#FFE8F3'],
    card: ['#FFFFFF', '#FFF8FC', '#F1E8FA'],
    rim: ['#FF6495', '#8B5CF6'],
    padFill: '#FFF0F6',
    padStroke: '#35234C',
    dpad: '#E03A7A',
    btnA: '#10B981',
    btnB: '#F59E0B',
  },
};

export const AppBrandIcon: React.FC<AppBrandIconProps> = ({ theme, className = 'w-8 h-8' }) => {
  const uid = useId().replace(/:/g, '');
  const p = ICON_PALETTES[theme] || ICON_PALETTES.neon;

  const outerId = `gamelog-outer-${uid}`;
  const cardId = `gamelog-card-${uid}`;
  const rimId = `gamelog-rim-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      role="img"
      aria-label="Gamelog"
    >
      <defs>
        <linearGradient id={outerId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.outer[0]} />
          <stop offset="55%" stopColor={p.outer[1]} />
          <stop offset="100%" stopColor={p.outer[2]} />
        </linearGradient>
        <linearGradient id={cardId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.card[0]} />
          <stop offset="65%" stopColor={p.card[1]} />
          <stop offset="100%" stopColor={p.card[2]} />
        </linearGradient>
        <linearGradient id={rimId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.rim[0]} />
          <stop offset="100%" stopColor={p.rim[1]} />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="112" fill={`url(#${outerId})`} />
      <rect
        x="44"
        y="44"
        width="424"
        height="424"
        rx="88"
        fill={`url(#${cardId})`}
        stroke={`url(#${rimId})`}
        strokeWidth="16"
      />
      <path
        d="M156 232c0-30 24-54 54-54h92c30 0 54 24 54 54l16 70c5 22-11.5 44-34 44-13.2 0-25.6-6.7-32.8-18L288 302h-64l-17.2 26c-7.2 11.3-19.6 18-32.8 18-22.5 0-39-22-34-44l16-70z"
        fill={p.padFill}
        stroke={p.padStroke}
        strokeWidth="20"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M210 220v44m-22-22h44"
        stroke={p.dpad}
        strokeWidth="18"
        strokeLinecap="round"
      />
      <circle cx="312" cy="230" r="13" fill={p.btnA} />
      <circle cx="284" cy="256" r="13" fill={p.btnB} />
    </svg>
  );
};
