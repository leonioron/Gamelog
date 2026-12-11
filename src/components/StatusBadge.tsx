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
    color: 'text-[#1D78B8]',
    bgSubtle: 'bg-[#E6F3FC] text-[#1D78B8] border-[#1D78B8]/30',
    icon: Play,
  },
  completed: {
    label: 'Zerado',
    color: 'text-[#16805A]',
    bgSubtle: 'bg-[#E4F6EE] text-[#16805A] border-[#16805A]/30',
    icon: CheckCircle2,
  },
  backlog: {
    label: 'Backlog',
    color: 'text-[#D96500]',
    bgSubtle: 'bg-[#FFF1DC] text-[#D96500] border-[#D96500]/30',
    icon: Bookmark,
  },
  wishlist: {
    label: 'Desejo',
    color: 'text-[#C93B62]',
    bgSubtle: 'bg-[#FDEAF0] text-[#C93B62] border-[#C93B62]/30',
    icon: Sparkles,
  },
  paused: {
    label: 'Pausado',
    color: 'text-[#7C44B8]',
    bgSubtle: 'bg-[#F1E8FC] text-[#7C44B8] border-[#7C44B8]/30',
    icon: PauseCircle,
  },
  dropped: {
    label: 'Abandonado',
    color: 'text-[#C93B62]',
    bgSubtle: 'bg-[#FCE8EE] text-[#C93B62] border-[#C93B62]/30',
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
