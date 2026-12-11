export type GameStatus = 'playing' | 'completed' | 'backlog' | 'wishlist' | 'dropped' | 'paused';

export interface Game {
  id: string;
  title: string;
  coverUrl: string;
  releaseYear: number;
  genres: string[];
  platforms: string[];
  developer: string;
  summary?: string;
  bannerUrl?: string;
}

export interface ListGameItem {
  gameId: string;
  order: number;
  notes?: string;
  addedAt: string;
}

export interface GameList {
  id: string;
  title: string;
  description?: string;
  isRanked: boolean;
  items: ListGameItem[];
  createdAt: string;
  updatedAt: string;
}

export interface UserGameStatus {
  gameId: string;
  status: GameStatus;
  rating: number; // 0 a 5 com meias estrelas (0.5, 1.0, etc.)
  isFavorite: boolean;
  review?: string;
  hoursPlayed?: number;
  completedAt?: string;
  updatedAt: string;
}

export interface UserProfile {
  username: string;
  displayName: string;
  avatarUrl: string;
  bannerUrl: string;
  bio: string;
  location: string;
  favoriteGameIds: string[];
}

export type ActiveView =
  | 'overview'
  | 'lists'
  | 'playing'
  | 'backlog'
  | 'completed'
  | 'wishlist'
  | 'favorites'
  | 'catalog';

export type ImportMode = 'replace' | 'merge';

export interface BackupPayload {
  version: number;
  app?: string;
  exportedAt: string;
  games: Game[];
  lists: GameList[];
  userStatuses: Record<string, UserGameStatus>;
  userProfile?: UserProfile;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
