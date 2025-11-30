export interface Song {
  id: number;
  title: string;
  year: number;
  director?: string;
  cast?: string[];
  genres?: string[];
  poster_path?: string;
}

export type DifficultyLevel = 'easy' | 'medium' | 'hard' | 'hardest';
export type DifficultyColor = 'yellow' | 'green' | 'blue' | 'purple';

export interface Group {
  id: string;
  songs: Song[];
  connection: string; // e.g., "Directed by Tarantino"
  difficulty: DifficultyLevel;
  color: DifficultyColor;
}

export interface GameState {
  songs: Song[];
  groups: Group[];
  selectedSongIds: number[];
  foundGroups: Group[];
  previousGuesses: number[][]; // Track attempted combinations
  mistakes: number;
  gameStatus: 'playing' | 'won' | 'lost';
  isLoading: boolean;
  notification: string | null; // For "One away!" and other messages
  isShaking: boolean; // Trigger shake animation on wrong guess
  puzzleDate: string | null; // YYYY-MM-DD format of current puzzle
}

export type GroupingStrategy =
  | 'director'
  | 'actor'
  | 'theme'
  | 'wordplay'
  | 'decade'
  | 'year';

export interface TMDBMusic {
  id: number;
  title: string;
  release_date: string;
  poster_path: string | null;
  genre_ids: number[];
  overview: string;
  vote_count: number;
  popularity: number;
}

export interface TMDBMusicDetails extends TMDBMusic {
  genres: Array<{
    id: number;
    name: string;
  }>;
  credits: {
    cast: Array<{
      id: number;
      name: string;
      character: string;
      order: number;
    }>;
    crew: Array<{
      id: number;
      name: string;
      job: string;
      department: string;
    }>;
  };
}

export interface TMDBDiscoverResponse {
  page: number;
  results: TMDBMusic[];
  total_pages: number;
  total_results: number;
}

export interface GameStats {
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  maxStreak: number;
  lastPlayedDate: string;
}

/**
 * Saved puzzle format for persistence.
 */
export interface SavedPuzzle {
  id: string;
  groups: Group[];
  songs: Song[];
  createdAt: number;
  metadata?: Record<string, unknown>;
}

// Re-export stats types
export type { GameResult, UserStats, IStatsStorage } from './stats';
