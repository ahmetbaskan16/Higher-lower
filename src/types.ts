/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Player {
  id: string;
  name: string;
  image: string;
  marketValue: number; // In millions of euros, e.g., 180 for €180M
  rating: number; // EA FC Rating, e.g., 91
  goals: number; // Goals scored (Season or recent career context)
  age: number;
  club: string;
  nationality: string;
  position: string;
}

export type StatCategory = 'marketValue' | 'rating' | 'goals' | 'age';

export interface GameStats {
  gamesPlayed: number;
  highScore: number;
  totalGuesses: number;
  correctGuesses: number;
  categoryStats: Record<StatCategory, {
    highScore: number;
    totalGuesses: number;
    correctGuesses: number;
  }>;
}

export interface GameSettings {
  category: StatCategory;
  soundEnabled: boolean;
  language: 'tr' | 'en';
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  category: StatCategory;
  date: string;
  isCurrentUser?: boolean;
}
