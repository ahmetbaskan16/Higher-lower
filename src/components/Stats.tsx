/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { GameStats, StatCategory } from '../types';
import { PLAYERS_DB, formatStatValue, getProxyImageUrl } from '../playersData';
import { Trophy, Gamepad2, ThumbsUp, Activity, BookOpen, Star, RefreshCw } from 'lucide-react';

interface StatsProps {
  stats: GameStats;
  currentLanguage: 'tr' | 'en';
  onResetStats: () => void;
}

export default function Stats({ stats, currentLanguage, onResetStats }: StatsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'stickers'>('overview');
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);

  useEffect(() => {
    // Load unlocked stickers from localStorage
    const savedUnlocked = localStorage.getItem('football_hl_unlocked_players');
    if (savedUnlocked) {
      try {
        setUnlockedIds(JSON.parse(savedUnlocked));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const totalGuesses = stats.totalGuesses || 0;
  const correctGuesses = stats.correctGuesses || 0;
  const accuracy = totalGuesses > 0 ? Math.round((correctGuesses / totalGuesses) * 100) : 0;
  const avgScore = stats.gamesPlayed > 0 ? (correctGuesses / stats.gamesPlayed).toFixed(1) : '0.0';

  const t = {
    tr: {
      stats: 'İSTATİSTİKLER',
      overview: 'Genel Bakış',
      stickers: 'Futbolcu Albümü',
      gamesPlayed: 'Oynanan Oyun',
      highScore: 'En Yüksek Skor',
      accuracy: 'Doğruluk Oranı',
      totalGuesses: 'Toplam Tahmin',
      correctGuesses: 'Doğru Tahmin',
      avgScore: 'Ortalama Skor',
      stickerHeader: 'Futbolcu Kartları',
      stickerSub: 'Oyun içinde doğru tahmin ettiğiniz her oyuncunun kart kilidi açılır!',
      unlockedCount: 'Kilit Açılan',
      resetBtn: 'Verileri Sıfırla',
      resetConfirm: 'Tüm oyun geçmişiniz ve kariyer kartlarınız sıfırlanacaktır. Emin misiniz?',
      noData: 'Henüz kayıtlı istatistik bulunmuyor. Play sekmesinden oyuna başlayabilirsiniz!',
      marketValue: 'Piyasa Değeri',
      rating: 'Reyting'
    },
    en: {
      stats: 'STATISTICS',
      overview: 'Overview',
      stickers: 'Sticker Album',
      gamesPlayed: 'Games Played',
      highScore: 'Personal Best',
      accuracy: 'Guess Accuracy',
      totalGuesses: 'Total Guesses',
      correctGuesses: 'Correct Guesses',
      avgScore: 'Average Score',
      stickerHeader: 'Superstar Cards',
      stickerSub: 'Unlock player cards by guessing correctly in corresponding match-ups!',
      unlockedCount: 'Unlocked Cards',
      resetBtn: 'Reset All Stats',
      resetConfirm: 'Are you sure you want to reset all game history and unlocked card statistics? This cannot be undone.',
      noData: 'No stats recorded yet. Head over to the Play tab to start your journey!',
      marketValue: 'Market Value',
      rating: 'Rating'
    }
  }[currentLanguage];

  const handleReset = () => {
    if (confirm(t.resetConfirm)) {
      onResetStats();
      setUnlockedIds([]);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6" id="stats-container">
      {/* Tab Selectors */}
      <div className="flex border-b border-white/[0.08]" id="stats-tabs">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 py-3 text-center font-label-caps text-label-caps tracking-wider transition-colors border-b-2 ${
            activeTab === 'overview'
              ? 'border-tertiary text-tertiary font-bold'
              : 'border-transparent text-on-surface-variant/70 hover:text-on-surface'
          }`}
          id="btn-tab-overview"
        >
          {t.overview}
        </button>
        <button
          onClick={() => setActiveTab('stickers')}
          className={`flex-1 py-3 text-center font-label-caps text-label-caps tracking-wider transition-colors border-b-2 ${
            activeTab === 'stickers'
              ? 'border-tertiary text-tertiary font-bold'
              : 'border-transparent text-on-surface-variant/70 hover:text-on-surface'
          }`}
          id="btn-tab-stickers"
        >
          {t.stickers} ({unlockedIds.length}/{PLAYERS_DB.length})
        </button>
      </div>

      {activeTab === 'overview' ? (
        <div className="flex flex-col gap-5 animate-fade-in" id="stats-overview-panel">
          {stats.gamesPlayed === 0 ? (
            <div className="text-center py-12 px-4 glass-panel border border-border-glass rounded-2xl">
              <Gamepad2 className="w-12 h-12 text-primary/40 mx-auto mb-4" />
              <p className="text-on-surface-variant text-body-md">{t.noData}</p>
            </div>
          ) : (
            <>
              {/* Main Grid */}
              <div className="grid grid-cols-2 gap-4">
                {/* Games Played Card */}
                <div className="glass-panel border border-border-glass rounded-2xl p-4 flex flex-col relative overflow-hidden">
                  <div className="absolute right-3 top-3 text-primary/10">
                    <Gamepad2 className="w-10 h-10" />
                  </div>
                  <span className="text-xs text-on-surface-variant/70 font-semibold tracking-wider uppercase mb-1">
                    {t.gamesPlayed}
                  </span>
                  <span className="text-3xl font-bold text-primary font-display-hero">
                    {stats.gamesPlayed}
                  </span>
                </div>

                {/* High Score Card */}
                <div className="glass-panel border border-border-glass rounded-2xl p-4 flex flex-col relative overflow-hidden">
                  <div className="absolute right-3 top-3 text-tertiary/10">
                    <Trophy className="w-10 h-10 animate-pulse" />
                  </div>
                  <span className="text-xs text-on-surface-variant/70 font-semibold tracking-wider uppercase mb-1">
                    {t.highScore}
                  </span>
                  <span className="text-3xl font-bold text-tertiary font-display-hero">
                    {stats.highScore}
                  </span>
                </div>

                {/* Accuracy Card */}
                <div className="glass-panel border border-border-glass rounded-2xl p-4 flex flex-col relative overflow-hidden">
                  <div className="absolute right-3 top-3 text-secondary/10">
                    <ThumbsUp className="w-10 h-10" />
                  </div>
                  <span className="text-xs text-on-surface-variant/70 font-semibold tracking-wider uppercase mb-1">
                    {t.accuracy}
                  </span>
                  <span className="text-3xl font-bold text-secondary font-display-hero">
                    {accuracy}%
                  </span>
                </div>

                {/* Avg Score Card */}
                <div className="glass-panel border border-border-glass rounded-2xl p-4 flex flex-col relative overflow-hidden">
                  <div className="absolute right-3 top-3 text-white/10">
                    <Activity className="w-10 h-10" />
                  </div>
                  <span className="text-xs text-on-surface-variant/70 font-semibold tracking-wider uppercase mb-1">
                    {t.avgScore}
                  </span>
                  <span className="text-3xl font-bold text-on-surface font-display-hero">
                    {avgScore}
                  </span>
                </div>
              </div>

              {/* Categorized Performance Card */}
              <div className="glass-panel border border-border-glass rounded-2xl p-4 flex flex-col gap-3">
                <h3 className="text-sm font-semibold text-primary uppercase tracking-wider border-b border-white/[0.05] pb-2">
                  {currentLanguage === 'tr' ? 'Kategori Rekorları' : 'Category Personal Bests'}
                </h3>
                <div className="flex flex-col gap-2.5">
                  {(['marketValue', 'rating', 'goals', 'age'] as StatCategory[]).map((cat) => {
                    const catVal = stats.categoryStats?.[cat] || { highScore: 0, totalGuesses: 0, correctGuesses: 0 };
                    const catAcc = catVal.totalGuesses > 0 ? Math.round((catVal.correctGuesses / catVal.totalGuesses) * 100) : 0;
                    
                    const meta = {
                      marketValue: { name: currentLanguage === 'tr' ? 'Piyasa Değeri' : 'Market Value', color: 'text-tertiary' },
                      rating: { name: currentLanguage === 'tr' ? 'EA FC Reytingi' : 'EA FC Rating', color: 'text-primary' },
                      goals: { name: currentLanguage === 'tr' ? 'Gol Sayısı' : 'Goals Scored', color: 'text-secondary' },
                      age: { name: currentLanguage === 'tr' ? 'Yaş Değeri' : 'Player Age', color: 'text-red-400' }
                    }[cat];

                    return (
                      <div key={cat} className="flex justify-between items-center bg-white/[0.02] hover:bg-white/[0.04] p-2.5 rounded-xl border border-white/[0.04]">
                        <span className="text-sm font-medium">{meta.name}</span>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-xs text-on-surface-variant/50">{currentLanguage === 'tr' ? 'Rekor' : 'Best'}</div>
                            <span className={`text-sm font-bold ${meta.color}`}>{catVal.highScore}</span>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-on-surface-variant/50">{currentLanguage === 'tr' ? 'Doğruluk' : 'Accuracy'}</div>
                            <span className="text-sm font-medium">{catAcc}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Reset stats button */}
              <div className="mt-4 flex justify-center">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 font-semibold bg-red-950/20 hover:bg-red-950/40 px-4 py-2 rounded-xl border border-red-900/30 transition-all active:scale-95 duration-150"
                  id="btn-reset-stats"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {t.resetBtn}
                </button>
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-4 animate-fade-in" id="stats-stickers-panel">
          {/* Header Info */}
          <div className="glass-panel border border-border-glass p-4 rounded-2xl flex items-center gap-4 relative overflow-hidden">
            <BookOpen className="w-10 h-10 text-tertiary shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-on-surface uppercase tracking-wider">{t.stickerHeader}</h3>
              <p className="text-xs text-on-surface-variant/80 mt-0.5 leading-relaxed">{t.stickerSub}</p>
            </div>
            <div className="absolute right-3 bottom-1.5 opacity-5 pointer-events-none">
              <Star className="w-20 h-20 text-white" />
            </div>
          </div>

          {/* Stickers Grid */}
          <div className="grid grid-cols-3 gap-3" id="stickers-grid">
            {PLAYERS_DB.map((player) => {
              const isUnlocked = unlockedIds.includes(player.id);
              return (
                <div
                  key={player.id}
                  className={`relative aspect-[3/4.2] rounded-xl border overflow-hidden flex flex-col shadow-md transition-all ${
                    isUnlocked
                      ? 'bg-gradient-to-b from-surface-container-high to-surface-dim border-tertiary/60 shadow-tertiary/10 active:scale-95 duration-150 group cursor-pointer'
                      : 'bg-white/[0.02]/80 border-white/[0.06] grayscale contrast-50 opacity-45'
                  }`}
                  id={`sticker-${player.id}`}
                  title={isUnlocked ? player.name : '???'}
                >
                  {/* Lock Screen overlay */}
                  {!isUnlocked && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 z-10 p-2 text-center">
                      <span className="text-[10px] uppercase tracking-wider text-white/50 font-bold font-mono">LOCKED</span>
                    </div>
                  )}

                  {/* Player Image Thumbnail */}
                  <div className="h-[55%] relative overflow-hidden bg-[#111125] shrink-0">
                    <img
                      src={getProxyImageUrl(player.image, 180, 180)}
                      alt={player.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top filter group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  </div>

                  {/* Card brief metadata */}
                  <div className="p-1.5 flex flex-col justify-between flex-1 items-center text-center bg-surface-container-lowest/45">
                    {isUnlocked ? (
                      <>
                        <span className="text-[11px] font-bold text-on-surface truncate w-full" style={{ fontFamily: 'Sora' }}>
                          {player.name}
                        </span>
                        <div className="flex flex-col gap-0.5 mt-0.5 w-full">
                          <div className="flex items-center justify-between text-[8px] text-on-surface-variant/80 font-mono font-bold w-full border-b border-white/[0.04] pb-0.5">
                            <span>REYTİNG</span>
                            <span className="text-secondary">{player.rating}</span>
                          </div>
                          <div className="flex items-center justify-between text-[8px] text-on-surface-variant/80 font-mono font-bold w-full pt-0.5">
                            <span>DEĞER</span>
                            <span className="text-tertiary">€{player.marketValue}M</span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-8 h-1 bg-white/10 rounded-full my-1"></div>
                        <span className="text-[9px] font-mono text-white/30 truncate w-full">????????</span>
                        <div className="w-10 h-2 bg-white/[0.03] rounded-full my-0.5"></div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
