import React from 'react';
import { GameStatus } from '../types';
import { Play, CheckCircle2, Bookmark, Sparkles, XCircle, PauseCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: GameStatus;
  size?: 'sm' | 'md';
  variant?: 'subtle' | 'minimal';
}

export const STATUS_CONFIG: Record<GameStatus, {
  label: string;
  color: string;
  bgSubtle: string;
  icon: React.ElementType;
}> = {
  playing: {
    label: 'Jogando',
    color: 'text-[var(--ds-blue)]',
    bgSubtle: 'bg-[var(--ds-tint-blue)] text-[var(--ds-blue)] border-[var(--ds-blue)]/30',
    icon: Play,
  },
  completed: {
    label: 'Zerado',
    color: 'text-[var(--ds-mint)]',
    bgSubtle: 'bg-[var(--ds-tint-mint)] text-[var(--ds-mint)] border-[var(--ds-mint)]/30',
    icon: CheckCircle2,
  },
  backlog: {
    label: 'Backlog',
    color: 'text-[var(--ds-orange)]',
    bgSubtle: 'bg-[var(--ds-tint-orange)] text-[var(--ds-orange)] border-[var(--ds-orange)]/30',
    icon: Bookmark,
  },
  wishlist: {
    label: 'Desejo',
    color: 'text-[var(--ds-coral)]',
    bgSubtle: 'bg-[var(--ds-tint-coral)] text-[var(--ds-coral)] border-[var(--ds-coral)]/30',
    icon: Sparkles,
  },
  paused: {
    label: 'Pausado',
    color: 'text-[var(--ds-purple)]',
    bgSubtle: 'bg-[var(--ds-tint-purple)] text-[var(--ds-purple)] border-[var(--ds-purple)]/30',
    icon: PauseCircle,
  },
  dropped: {
    label: 'Abandonado',
    color: 'text-[var(--ds-coral)]',
    bgSubtle: 'bg-[var(--ds-tint-coral)] text-[var(--ds-coral)] border-[var(--ds-coral)]/30',
    icon: XCircle,
  },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  variant = 'subtle',
}) => {
  const config = STATUS_CONFIG[status];
  if (!config) return null;

  const Icon = config.icon;

  if (variant === 'minimal') {
    return (
      <span className={`inline-flex items-center gap-1.5 font-bold ${config.color} ${size === 'sm' ? 'text-xs' : 'text-sm'}`}>
        <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
        <span>{config.label}</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 ds-icon-box border ${config.bgSubtle} ${size === 'sm' ? 'text-[11px] font-bold' : 'text-xs font-bold'}`}>
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      <span>{config.label}</span>
    </span>
  );
};
