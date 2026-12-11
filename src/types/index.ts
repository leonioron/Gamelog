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

export type AppTheme = 'cream' | 'blue' | 'colorful';

export type GamesStatusFilter = 'all' | GameStatus | 'favorites';

export type GamesSortOption = 'rating_desc' | 'year_desc' | 'year_asc' | 'title_asc';

export interface GamesFilterState {
  status: GamesStatusFilter;
  genre: string;
  platform: string;
  sortBy: GamesSortOption;
}

export type ActiveView = 'overview' | 'lists' | 'games' | 'settings';

export interface StoryCardItem {
  title: string;
  subtitle?: string;
  meta?: string;
  paragraphs: string[];
  highlightLabel?: string;
  highlightText?: string;
  footerNote?: string;
}

export interface StorySubsection {
  title: string;
  paragraphs: string[];
  emphasis?: string;
}

export interface StoryOrderedItem {
  step: number;
  title: string;
  subtitle?: string;
  description: string;
}

export interface StorySection {
  id: string;
  number?: string;
  title: string;
  hasSpoiler?: boolean;
  paragraphs?: string[];
  cards?: StoryCardItem[];
  subsections?: StorySubsection[];
  orderedItems?: StoryOrderedItem[];
  callout?: {
    label?: string;
    text: string;
  };
  closingParagraphs?: string[];
  references?: string[];
}

export interface GameStory {
  gameId: string;
  title: string;
  subtitle?: string;
  intro?: string[];
  sourcePdfUrl?: string;
  sections: StorySection[];
  updatedAt: string;
}

export type ImportMode = 'replace' | 'merge';

export interface BackupPayload {
  version: number;
  app?: string;
  exportedAt: string;
  games: Game[];
  lists: GameList[];
  userStatuses: Record<string, UserGameStatus>;
  userProfile?: UserProfile;
  gameStories?: Record<string, GameStory>;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
