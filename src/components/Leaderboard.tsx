/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LeaderboardEntry, StatCategory } from '../types';
import { Trophy, Medal, Star, UserPlus, Play, Award } from 'lucide-react';

interface LeaderboardProps {
  currentCategory: StatCategory;
  currentLanguage: 'tr' | 'en';
  userHighScore: number;
}

const DEFAULT_GLOBAL: LeaderboardEntry[] = [
  { name: 'Kylian_Slay', score: 26, category: 'marketValue', date: '2026-06-12' },
  { name: 'ErlingScream9', score: 23, category: 'marketValue', date: '2026-06-14' },
  { name: 'GulerGang', score: 19, category: 'marketValue', date: '2026-06-15' },
  { name: 'KaiserFranz', score: 18, category: 'rating', date: '2026-05-30' },
  { name: 'SalahMagic', score: 17, category: 'goals', date: '2026-06-03' },
  { name: 'OkochaSkills', score: 15, category: 'marketValue', date: '2026-06-09' },
  { name: 'Bellinghamo', score: 14, category: 'rating', date: '2026-06-11' },
  { name: 'TurcoZizou', score: 12, category: 'marketValue', date: '2026-06-15' },
  { name: 'MessiGoat10', score: 11, category: 'goals', date: '2026-06-14' },
  { name: 'RonaldinhoJoy', score: 10, category: 'age', date: '2026-06-01' }
];

export default function Leaderboard({ currentCategory, currentLanguage, userHighScore }: LeaderboardProps) {
  const [boardEntries, setBoardEntries] = useState<LeaderboardEntry[]>([]);
  const [newEntryName, setNewEntryName] = useState('');
  const [hasSavedScore, setHasSavedScore] = useState(false);

  const t = {
    tr: {
      title: 'DÜNYA SIRALAMASI',
      sub: 'Tüm dünyadaki oyuncuların rekor puanlarını karşılaştırın!',
      saveHighScore: 'Rekorunu Kaydet',
      saveSub: 'Tebrikler! Kişisel en yüksek skorun:',
      placeholder: 'Adını yaz...',
      saveBtn: 'Skoru Gönder',
      savedSuccess: 'Skorun başarıyla kaydedildi!',
      rank: 'Sıra',
      name: 'Oyuncu',
      score: 'Puan',
      category: 'Kategori',
      globalWeekly: 'Haftalık Liderler',
      emptyName: 'Lütfen geçerli bir ad girin.'
    },
    en: {
      title: 'GLOBAL LEADERBOARD',
      sub: 'Compare your elite high scores with football fans globally!',
      saveHighScore: 'Submit Your Best Score',
      saveSub: 'Amazing! Your personal best high score is:',
      placeholder: 'Enter your alias...',
      saveBtn: 'Submit Score',
      savedSuccess: 'Your score was submitted successfully!',
      rank: 'Rank',
      name: 'Manager',
      score: 'Score',
      category: 'Category',
      globalWeekly: 'Weekly Top 10',
      emptyName: 'Please enter a valid name.'
    }
  }[currentLanguage];

  useEffect(() => {
    // Load local stored custom leaderboards or init default
    const saved = localStorage.getItem('football_hl_leaderboard');
    if (saved) {
      try {
        setBoardEntries(JSON.parse(saved));
      } catch (e) {
        setBoardEntries(generateInitialBoard());
      }
    } else {
      const initial = generateInitialBoard();
      setBoardEntries(initial);
      localStorage.setItem('football_hl_leaderboard', JSON.stringify(initial));
    }

    // Check if user has already saved their highest score of that value
    const savedFlag = localStorage.getItem(`football_hl_save_flag_${userHighScore}`);
    if (savedFlag) {
      setHasSavedScore(true);
    } else {
      setHasSavedScore(false);
    }
  }, [userHighScore, currentCategory]);

  const generateInitialBoard = (): LeaderboardEntry[] => {
    return [...DEFAULT_GLOBAL];
  };

  const handleSaveScore = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newEntryName.trim();
    if (!cleanName) {
      alert(t.emptyName);
      return;
    }

    const newRecord: LeaderboardEntry = {
      name: cleanName,
      score: userHighScore,
      category: currentCategory,
      date: new Date().toISOString().split('T')[0],
      isCurrentUser: true
    };

    // Merge record, sort, limit to 20
    const updated = [...boardEntries, newRecord]
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);

    setBoardEntries(updated);
    localStorage.setItem('football_hl_leaderboard', JSON.stringify(updated));
    localStorage.setItem(`football_hl_save_flag_${userHighScore}`, 'true');
    setHasSavedScore(true);
    setNewEntryName('');
  };

  // Convert category strings to display names
  const getCatDisplay = (cat: string) => {
    const names: Record<string, string> = {
      marketValue: currentLanguage === 'tr' ? 'Euro' : 'Value',
      rating: currentLanguage === 'tr' ? 'Reyting' : 'Rating',
      goals: currentLanguage === 'tr' ? 'Gol' : 'Goals',
      age: currentLanguage === 'tr' ? 'Yaş' : 'Age'
    };
    return names[cat] || cat;
  };

  return (
    <div className="w-full flex flex-col gap-6" id="leaderboard-container">
      {/* Save High Score Panel */}
      {userHighScore > 0 && !hasSavedScore && (
        <form
          onSubmit={handleSaveScore}
          className="glass-panel border-2 border-dashed border-tertiary/50 p-5 rounded-2xl flex flex-col items-center text-center animate-pulse-subtle"
          id="high-score-saver"
        >
          <Award className="w-12 h-12 text-tertiary mb-2" />
          <h3 className="text-md font-bold text-on-surface uppercase tracking-wider">{t.saveHighScore}</h3>
          <p className="text-xs text-on-surface-variant/80 mt-1 mb-4">
            {t.saveSub} <span className="text-tertiary font-bold text-lg">{userHighScore}</span> ({getCatDisplay(currentCategory)})
          </p>
          <div className="flex gap-2 w-full max-w-sm">
            <input
              type="text"
              value={newEntryName}
              onChange={(e) => setNewEntryName(e.target.value)}
              placeholder={t.placeholder}
              maxLength={15}
              className="flex-1 bg-white/[0.04] border border-white/[0.15] px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-tertiary text-on-surface"
              id="input-leaderboard-name"
            />
            <button
              type="submit"
              className="bg-tertiary hover:bg-tertiary/90 text-on-tertiary font-bold tracking-wider rounded-xl px-5 py-2.5 text-xs font-label-caps shrink-0 active:scale-95 transition-all outline-none"
              id="btn-save-score"
            >
              {t.saveBtn}
            </button>
          </div>
        </form>
      )}

      {/* Banner / Title */}
      <div className="glass-panel border border-border-glass rounded-2xl p-4 flex items-center gap-4 relative overflow-hidden" id="leaderboard-banner">
        <Trophy className="w-10 h-10 text-primary shrink-0" />
        <div>
          <h3 className="text-sm font-bold text-on-surface uppercase tracking-wider">{t.globalWeekly}</h3>
          <p className="text-xs text-on-surface-variant/70 mt-0.5 leading-relaxed">{t.sub}</p>
        </div>
      </div>

      {/* Ranks List */}
      <div className="glass-panel border border-border-glass rounded-2xl overflow-hidden shadow-xl" id="leaderboard-table">
        <div className="grid grid-cols-[50px_1fr_60px_70px] bg-white/[0.03] border-b border-white/[0.08] px-4 py-3 font-label-caps text-[10px] text-on-surface-variant/60 uppercase tracking-widest">
          <span>{t.rank}</span>
          <span>{t.name}</span>
          <span className="text-right">{t.score}</span>
          <span className="text-right">{t.category}</span>
        </div>

        <div className="flex flex-col divide-y divide-white/[0.04]" id="leaderboard-entries">
          {boardEntries.map((entry, idx) => {
            const isFirst = idx === 0;
            const isSecond = idx === 1;
            const isThird = idx === 2;

            return (
              <div
                key={`${entry.name}-${idx}`}
                className={`grid grid-cols-[50px_1fr_60px_70px] px-4 py-3.5 items-center text-sm transition-all ${
                  entry.isCurrentUser
                    ? 'bg-primary-container/10 border-l-4 border-l-primary font-semibold'
                    : 'hover:bg-white/[0.01]'
                }`}
                id={`leaderboard-row-${idx}`}
              >
                {/* Placement Rank Badges */}
                <div className="flex items-center">
                  {isFirst ? (
                    <Medal className="w-5 h-5 text-tertiary drop-shadow-[0_0_6px_rgba(238,194,0,0.4)]" />
                  ) : isSecond ? (
                    <Medal className="w-5 h-5 text-zinc-300" />
                  ) : isThird ? (
                    <Medal className="w-5 h-5 text-amber-600" />
                  ) : (
                    <span className="font-mono text-xs text-on-surface-variant/50 pl-1.5">{idx + 1}</span>
                  )}
                </div>

                {/* Name & Date stamp */}
                <div className="flex flex-col min-w-0">
                  <span className={`truncate text-xs ${entry.isCurrentUser ? 'text-primary' : 'text-on-surface'}`}>
                    {entry.name} {entry.isCurrentUser && '⚽'}
                  </span>
                  <span className="text-[10px] text-on-surface-variant/40 mt-0.5">{entry.date}</span>
                </div>

                {/* High Score count */}
                <div className="text-right font-display-hero text-sm font-bold text-on-surface">
                  {entry.score}
                </div>

                {/* Short category tag */}
                <div className="text-right text-[10px] font-mono text-on-surface-variant/60 font-semibold uppercase">
                  {getCatDisplay(entry.category)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
