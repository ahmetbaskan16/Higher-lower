/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Settings as SettingsIcon, 
  BarChart2, 
  Globe, 
  Play as PlayIcon, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  ArrowUp, 
  ArrowDown, 
  RotateCcw, 
  Flame, 
  CheckCircle2, 
  XCircle, 
  Share2, 
  Trophy as TrophyIcon, 
  Award, 
  Info 
} from 'lucide-react';
import { Player, GameStats, GameSettings, StatCategory, LeaderboardEntry } from './types';
import { PLAYERS_DB, getRandomPair, getPlayerStat, formatStatValue, getStatLabel, getProxyImageUrl } from './playersData';
import { playSound } from './utils/audio';
import Stats from './components/Stats';
import Settings from './components/Settings';
import Leaderboard from './components/Leaderboard';

// Initial default configuration
const DEFAULT_SETTINGS: GameSettings = {
  category: 'marketValue',
  soundEnabled: true,
  language: 'tr'
};

const DEFAULT_STATS: GameStats = {
  gamesPlayed: 0,
  highScore: 0,
  totalGuesses: 0,
  correctGuesses: 0,
  categoryStats: {
    marketValue: { highScore: 0, totalGuesses: 0, correctGuesses: 0 },
    rating: { highScore: 0, totalGuesses: 0, correctGuesses: 0 },
    goals: { highScore: 0, totalGuesses: 0, correctGuesses: 0 },
    age: { highScore: 0, totalGuesses: 0, correctGuesses: 0 }
  }
};

// Numerical Ticker for microanimated values
interface StatTickerProps {
  value: number;
  category: StatCategory;
  lang: 'tr' | 'en';
}

function StatTicker({ value, category, lang }: StatTickerProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (end === 0) {
      setCount(0);
      return;
    }
    
    const duration = 850; // ms 
    const startTime = performance.now();

    function update(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress * (2 - progress); // Ease out quadratic
      
      setCount(Math.round(ease * end));

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }, [value]);

  return <span>{formatStatValue(count, category, lang)}</span>;
}

export default function App() {
  // Tabs: 'play' | 'stats' | 'global' | 'settings'
  const [activeTab, setActiveTab] = useState<'play' | 'stats' | 'global' | 'settings'>('play');
  
  // Game Configuration State
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const [stats, setStats] = useState<GameStats>(DEFAULT_STATS);

  // Active Game Play States
  const [playPair, setPlayPair] = useState<{ left: Player; right: Player } | null>(null);
  const [userSelection, setUserSelection] = useState<'higher' | 'lower' | null>(null);
  const [revealValue, setRevealValue] = useState(false);
  const [guessResult, setGuessResult] = useState<'correct' | 'wrong' | null>(null);
  const [streak, setStreak] = useState(0);
  const [highestStreakInCategory, setHighestStreakInCategory] = useState(0);
  
  // Confetti / Highscore celebrations
  const [celebrateHighScore, setCelebrateHighScore] = useState(false);
  const [isProcessingGuess, setIsProcessingGuess] = useState(false);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Initialize and load saved configs
  useEffect(() => {
    // 1. Load Settings
    const savedSettings = localStorage.getItem('football_hl_settings');
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch (err) {
        console.error('Failed to parse settings', err);
      }
    }

    // 2. Load Stats
    const savedStats = localStorage.getItem('football_hl_stats');
    if (savedStats) {
      try {
        setStats(JSON.parse(savedStats));
      } catch (err) {
        console.error('Failed to parse stats', err);
      }
    }
  }, []);

  // Set initial player match-up once settings are loaded
  useEffect(() => {
    if (!playPair) {
      const pair = getRandomPair(settings.category);
      setPlayPair(pair);
    }
  }, [settings.category, playPair]);

  // Update Highest Streak context when category changes
  useEffect(() => {
    const catStreak = stats.categoryStats?.[settings.category]?.highScore || 0;
    setHighestStreakInCategory(catStreak);
  }, [settings.category, stats]);

  // Translation helpers
  const currentLanguage = settings.language;
  const t = {
    tr: {
      gameName: 'FOOTBALL HIGHER OR LOWER',
      dailyLabel: 'Bugünün Mücadelesi',
      weeklyHeader: 'HAFTALIK SIRALAMA',
      versus: 'VS',
      streak: 'SERİ',
      best: 'EN İYİ',
      higherBtn: 'Daha Yüksek',
      lowerBtn: 'Daha Düşük',
      marketValue: 'Piyasa Değeri',
      rating: 'Reyting',
      goals: 'Gol Sayısı',
      age: 'Yaş',
      playAgain: 'Tekrar Oyna',
      newRecord: 'YENİ REKOR! 🏆',
      gameOver: 'OYUN BİTTİ',
      revealText: 'Gerçek Değer:',
      correctNice: 'Harika Tahmin! ⚽',
      wrongUnlucky: 'Maalesef Yanlış! 🟥',
      shareText: 'Futbol Yüksek mi Alçak mı oyna! Serim:',
      shareSuccess: 'Sonuç kopyalandı! Arkadaşlarınla paylaşabilirsin.',
      playTab: 'Oyna',
      statsTab: 'İstatistik',
      globalTab: 'Sıralama',
      settingsTab: 'Ayarlar',
      nextBtn: 'Sıradaki Oyuncu'
    },
    en: {
      gameName: 'FOOTBALL HIGHER OR LOWER',
      dailyLabel: 'Daily Challenge',
      weeklyHeader: 'WEEKLY LEADERBOARD',
      versus: 'VS',
      streak: 'STREAK',
      best: 'BEST',
      higherBtn: 'Higher',
      lowerBtn: 'Lower',
      marketValue: 'Market Value',
      rating: 'Rating',
      goals: 'Goals',
      age: 'Age',
      playAgain: 'Try Again',
      newRecord: 'NEW BEST! 🏆',
      gameOver: 'GAME OVER',
      revealText: 'Actual Value:',
      correctNice: 'Spot On! ⚽',
      wrongUnlucky: 'Incorrect Goal! 🟥',
      shareText: 'Play Football Higher or Lower! My streak is:',
      shareSuccess: 'Result copied to clipboard! Share it with friends.',
      playTab: 'Play',
      statsTab: 'Stats',
      globalTab: 'Global',
      settingsTab: 'Settings',
      nextBtn: 'Next Challenger'
    }
  }[currentLanguage];

  // Modify Settings handler
  const handleUpdateSettings = (updated: Partial<GameSettings>) => {
    const nextSettings = { ...settings, ...updated };
    setSettings(nextSettings);
    localStorage.setItem('football_hl_settings', JSON.stringify(nextSettings));
    
    // Play sweet tick sound
    playSound('click', nextSettings.soundEnabled);

    // If category has changed, roll a new pair to keep compatibility
    if (updated.category) {
      const pair = getRandomPair(updated.category);
      setPlayPair(pair);
      setStreak(0);
      setRevealValue(false);
      setGuessResult(null);
      setUserSelection(null);
    }
  };

  // Reset career stats helper
  const handleResetStats = () => {
    setStats(DEFAULT_STATS);
    localStorage.setItem('football_hl_stats', JSON.stringify(DEFAULT_STATS));
    localStorage.removeItem('football_hl_unlocked_players');
    setStreak(0);
    setHighestStreakInCategory(0);
    triggerNotification('Stats initialized!');
  };

  // Notification toast emitter
  const triggerNotification = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => {
      setShowNotification(null);
    }, 2500);
  };

  // Evaluate user choice function
  const handleGuess = (selection: 'higher' | 'lower') => {
    if (isProcessingGuess || !playPair || revealValue) return;
    
    setIsProcessingGuess(true);
    setUserSelection(selection);
    
    // Play button tap sound
    playSound('click', settings.soundEnabled);

    const valLeft = getPlayerStat(playPair.left, settings.category);
    const valRight = getPlayerStat(playPair.right, settings.category);

    // Determine correct result
    let isCorrect = false;
    if (selection === 'higher') {
      isCorrect = valRight >= valLeft;
    } else {
      isCorrect = valRight <= valLeft;
    }

    setRevealValue(true);

    // Process stats updating, unlocks, highsores
    setTimeout(() => {
      if (isCorrect) {
        playSound('correct', settings.soundEnabled);
        setGuessResult('correct');
        const nextStreak = streak + 1;
        setStreak(nextStreak);

        // Update statistics logs
        const updatedStats = { ...stats };
        updatedStats.totalGuesses = (updatedStats.totalGuesses || 0) + 1;
        updatedStats.correctGuesses = (updatedStats.correctGuesses || 0) + 1;

        // Initialize category stats block if absent
        if (!updatedStats.categoryStats) {
          updatedStats.categoryStats = DEFAULT_STATS.categoryStats;
        }
        if (!updatedStats.categoryStats[settings.category]) {
          updatedStats.categoryStats[settings.category] = { highScore: 0, totalGuesses: 0, correctGuesses: 0 };
        }

        const catStats = updatedStats.categoryStats[settings.category];
        catStats.totalGuesses += 1;
        catStats.correctGuesses += 1;

        if (nextStreak > catStats.highScore) {
          catStats.highScore = nextStreak;
          setHighestStreakInCategory(nextStreak);
          if (nextStreak > updatedStats.highScore) {
            updatedStats.highScore = nextStreak;
            setCelebrateHighScore(true);
            playSound('highscore', settings.soundEnabled);
          }
        }

        setStats(updatedStats);
        localStorage.setItem('football_hl_stats', JSON.stringify(updatedStats));

        // Unlock player cards in the Almanac Album
        unlockPlayerSticker(playPair.left.id);
        unlockPlayerSticker(playPair.right.id);

        // Success transition: Advance card pair
        setTimeout(() => {
          advanceNextMatchup(playPair.right);
        }, 1800);

      } else {
        // Red Card: Failure state
        playSound('wrong', settings.soundEnabled);
        setGuessResult('wrong');

        const updatedStats = { ...stats };
        updatedStats.gamesPlayed += 1;
        updatedStats.totalGuesses = (updatedStats.totalGuesses || 0) + 1;

        if (!updatedStats.categoryStats) {
          updatedStats.categoryStats = DEFAULT_STATS.categoryStats;
        }
        if (!updatedStats.categoryStats[settings.category]) {
          updatedStats.categoryStats[settings.category] = { highScore: 0, totalGuesses: 0, correctGuesses: 0 };
        }
        updatedStats.categoryStats[settings.category].totalGuesses += 1;

        setStats(updatedStats);
        localStorage.setItem('football_hl_stats', JSON.stringify(updatedStats));
        
        setIsProcessingGuess(false);
      }
    }, 400);
  };

  // Safe recursive locker for stickers
  const unlockPlayerSticker = (id: string) => {
    try {
      const savedUnlocked = localStorage.getItem('football_hl_unlocked_players');
      let currentUnlocked: string[] = [];
      if (savedUnlocked) {
        currentUnlocked = JSON.parse(savedUnlocked);
      }
      if (!currentUnlocked.includes(id)) {
        currentUnlocked.push(id);
        localStorage.setItem('football_hl_unlocked_players', JSON.stringify(currentUnlocked));
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Push left card out, right card to the left, introduce new right candidate
  const advanceNextMatchup = (winningPlayer: Player) => {
    setIsProcessingGuess(true);
    
    // Draw a new challenger
    let newChallenger = PLAYERS_DB[Math.floor(Math.random() * PLAYERS_DB.length)];
    // Prevent draft duplicate
    while (newChallenger.id === winningPlayer.id) {
      newChallenger = PLAYERS_DB[Math.floor(Math.random() * PLAYERS_DB.length)];
    }

    setPlayPair({
      left: winningPlayer,
      right: newChallenger
    });

    // Reset prompt variables
    setRevealValue(false);
    setGuessResult(null);
    setUserSelection(null);
    setCelebrateHighScore(false);
    setIsProcessingGuess(false);
  };

  // Start a fresh run
  const handleRestartGame = () => {
    playSound('click', settings.soundEnabled);
    setStreak(0);
    setRevealValue(false);
    setGuessResult(null);
    setUserSelection(null);
    setCelebrateHighScore(false);
    setIsProcessingGuess(false);
    
    // Direct fresh pair
    const pair = getRandomPair(settings.category);
    setPlayPair(pair);
  };

  // Generate share code snippet
  const handleShareClick = () => {
    playSound('click', settings.soundEnabled);
    const shareMessage = `${t.shareText} ${streak} 🔥 [Category: ${t[settings.category] || settings.category}] Play Higher or Lower Football now!`;
    navigator.clipboard.writeText(shareMessage).then(() => {
      triggerNotification(t.shareSuccess);
    }).catch(() => {
      alert(shareMessage);
    });
  };

  // Interactive header control sound shortcut
  const handleToggleSoundHeader = () => {
    const nextVal = !settings.soundEnabled;
    handleUpdateSettings({ soundEnabled: nextVal });
  };

  // Determine relative width of the progress bar based on top streak percentage
  const maxBarVal = Math.max(highestStreakInCategory, 10);
  const progressBarPercent = Math.min((streak / maxBarVal) * 100, 100);

  return (
    <div className="bg-background text-on-background font-body-md text-body-md antialiased md:overflow-hidden select-none min-h-screen w-full flex flex-col items-center">
      
      {/* Dynamic Notifications */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 16 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 z-[999] bg-primary text-on-primary-container px-5 py-3 rounded-xl shadow-2xl text-xs font-bold font-label-caps border border-primary/40 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-white animate-spin" />
            {showNotification}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Atmospheric Background Layer */}
      <div className="fixed inset-0 z-[-2] bg-[#111125]">
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518605368461-1ee7c51922f1?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-25 mix-blend-luminosity" 
          aria-hidden="true"
        />
        {/* Heavy glass blur overlay */}
        <div className="absolute inset-0 backdrop-blur-[5px] bg-black/60" />
        {/* Gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/90 pointer-events-none" />
      </div>

      {/* Thin Progress Bar Indicator */}
      <div className="fixed top-0 left-0 w-full h-[5px] bg-surface-variant/40 z-[100]">
        <div 
          className="h-full bg-yellow-400 rounded-r-full shadow-[0_0_12px_rgba(238,194,0,0.8)] transition-all duration-500 ease-out"
          style={{ width: `${progressBarPercent}%` }}
        />
      </div>

      {/* TopAppBar Container */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#1e1e32]/85 backdrop-blur-md border-b border-white/[0.08] shadow-lg">
        <div className="max-w-[600px] mx-auto h-16 flex justify-between items-center px-4 pt-1">
          <div 
            onClick={() => setActiveTab('play')}
            className="font-headline-md text-[17px] text-primary uppercase tracking-tighter truncate font-display-hero cursor-pointer hover:brightness-110 flex items-center gap-1.5"
            id="app-title-logo text-primary"
          >
            FOOTBALL HIGHER OR LOWER
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={handleToggleSoundHeader}
              className="text-primary hover:bg-white/10 transition-colors p-2 rounded-full flex items-center justify-center cursor-pointer"
              title="Toggle Sound"
              id="header-sound-shorcut-btn"
            >
              {settings.soundEnabled ? <Volume2 className="w-5 h-5 text-[#4de082]" /> : <VolumeX className="w-5 h-5 text-gray-400" />}
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`hover:bg-white/10 transition-colors p-2 rounded-full flex items-center justify-center cursor-pointer ${activeTab === 'settings' ? 'text-tertiary' : 'text-primary'}`}
              id="header-settings-shortcut-btn"
            >
              <SettingsIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Game Screen Portal */}
      <main className="w-full max-w-[600px] flex-1 flex flex-col pt-20 pb-24 px-4 overflow-y-auto hide-scrollbar z-10" id="game-main-canvas">
        
        {/* Play State Segment */}
        {activeTab === 'play' && playPair && (
          <div className="flex-1 flex flex-col gap-4 py-3" id="play-view-panel">
            
            {/* Top Stat Banner */}
            <div className="flex justify-between items-center shrink-0" id="play-banner-stats">
              <div className="bg-[#003e1c] text-[#6dfe9c] px-3.5 py-1.5 rounded-full font-label-caps text-[11px] flex items-center gap-1.5 border border-emerald-500/30 shadow-md">
                <Flame className="w-3.5 h-3.5 text-[#6dfe9c] animate-bounce" />
                {t.dailyLabel}
              </div>

              {/* Score Display HUD */}
              <div className="flex items-center gap-3 bg-[#1e1e32]/80 backdrop-blur-md border border-white/[0.08] px-4 py-2 rounded-2xl shadow-lg">
                <div className="flex flex-col items-center justify-center">
                  <span className="text-[9px] text-on-surface-variant/70 uppercase tracking-widest font-bold">{t.streak}</span>
                  <span className="text-xl font-bold font-display-hero text-tertiary animate-pulse-subtle">
                    {streak}
                  </span>
                </div>
                <div className="w-px h-8 bg-white/[0.12]" />
                <div className="flex flex-col items-center justify-center">
                  <span className="text-[9px] text-on-surface-variant/70 uppercase tracking-widest font-bold">{t.best}</span>
                  <span className="text-xl font-bold font-display-hero text-on-surface">
                    {highestStreakInCategory}
                  </span>
                </div>
              </div>
            </div>

            {/* Title category notification banner */}
            <div className="text-center bg-[#1e1e32]/30 border border-white/[0.04] py-1 px-4 rounded-full text-xs text-primary font-semibold tracking-wide uppercase" id="crit-category-badge">
              {getStatLabel(settings.category, currentLanguage)}
            </div>

            {/* Core Game Card Layout Arena */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 flex-1 relative min-h-[500px]" id="cards-arena-view">
              
              {/* VS Ribbon Spacer for wide screens */}
              <div className="hidden sm:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-11 h-11 bg-[#28283d] border border-white/[0.1] rounded-full items-center justify-center shadow-2xl">
                <span className="text-sm text-primary font-extrabold italic">{t.versus}</span>
              </div>

              {/* Left Column Card: Known Static Attribute */}
              <div 
                className="flex-1 bg-[#1e1e32]/60 backdrop-blur-lg border border-white/[0.08] rounded-3xl overflow-hidden flex flex-col relative shadow-2xl min-h-[220px]"
                id="left-player-card"
              >
                {/* Image element with mask */}
                <div className="h-40 sm:h-[48%] relative overflow-hidden bg-black/40">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111125] to-transparent z-10" />
                  <img 
                    className="w-full h-full object-cover object-top filter hover:scale-105 transition-transform duration-500" 
                    src={getProxyImageUrl(playPair.left.image, 450, 450)} 
                    alt={playPair.left.name} 
                    referrerPolicy="no-referrer"
                  />
                  {/* Info helper tag */}
                  <div className="absolute top-2 left-2 z-10 bg-black/40 px-2 py-0.5 rounded text-[9px] text-zinc-300 font-mono">
                    {playPair.left.club}
                  </div>
                </div>

                {/* Left Card content values */}
                <div className="p-4 flex flex-col items-center justify-end flex-1 z-20 bg-gradient-to-t from-[#111125] via-[#111125]/80 to-transparent">
                  <h2 className="text-lg font-bold text-center text-on-surface font-display-hero line-clamp-1 w-full mb-1">
                    {playPair.left.name}
                  </h2>
                  <p className="text-[10px] text-primary/80 font-bold uppercase tracking-wider mb-2">
                    {getStatLabel(settings.category, currentLanguage)}
                  </p>
                  <div className="w-full text-center pb-2">
                    <span className="text-3xl font-extrabold font-display-hero text-tertiary drop-shadow-[0_0_8px_rgba(238,194,0,0.4)]">
                      {formatStatValue(getPlayerStat(playPair.left, settings.category), settings.category, currentLanguage)}
                    </span>
                  </div>
                </div>
              </div>

              {/* VS Spacer Ribbon Mobile only */}
              <div className="sm:hidden flex items-center justify-center -my-3 relative z-30 pointer-events-none">
                <div className="w-9 h-9 bg-[#28283d] border border-white/[0.1] rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-xs text-primary font-black italic">{t.versus}</span>
                </div>
              </div>

              {/* Right Column Card: Unknown Option */}
              <div 
                className={`flex-1 bg-[#1e1e32]/60 backdrop-blur-lg border rounded-3xl overflow-hidden flex flex-col relative shadow-2xl min-h-[260px] transition-all duration-300 ${
                  guessResult === 'correct' 
                    ? 'border-emerald-500/60 shadow-[0_0_20px_rgba(16,185,129,0.25)]' 
                    : guessResult === 'wrong' 
                    ? 'border-rose-500/60 shadow-[0_0_20px_rgba(239,68,68,0.25)]' 
                    : 'border-primary/25'
                }`}
                id="right-player-card"
              >
                {/* Hover active highlight bounds config */}
                {!revealValue && (
                  <div className="absolute -inset-0.5 bg-gradient-to-b from-primary/0 via-primary/5 to-primary/0 animate-pulse pointer-events-none rounded-3xl" />
                )}

                {/* Portrait mask representation */}
                <div className="h-40 sm:h-[42%] relative overflow-hidden bg-black/40">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111125] to-transparent z-10" />
                  <img 
                    className="w-full h-full object-cover object-top" 
                    src={getProxyImageUrl(playPair.right.image, 450, 450)} 
                    alt={playPair.right.name}
                    referrerPolicy="no-referrer"
                  />
                  {/* Info helper tag */}
                  <div className="absolute top-2 left-2 z-10 bg-black/40 px-2 py-0.5 rounded text-[9px] text-zinc-300 font-mono">
                    {playPair.right.club}
                  </div>
                </div>

                {/* Input action selectors and tickers overlay logic */}
                <div className="p-4 flex flex-col items-center justify-between flex-1 z-20 bg-gradient-to-t from-[#111125] via-[#111125]/80 to-transparent">
                  <div className="text-center w-full mb-1">
                    <h2 className="text-lg font-bold text-on-surface font-display-hero line-clamp-1 w-full">
                      {playPair.right.name}
                    </h2>
                    <p className="text-[10px] text-primary/80 font-bold uppercase tracking-wider mt-0.5">
                      {getStatLabel(settings.category, currentLanguage)}
                    </p>
                  </div>

                  {/* Middle representation value or questions */}
                  <div className="my-2 text-center flex items-center justify-center min-h-[50px]">
                    <AnimatePresence mode="wait">
                      {!revealValue ? (
                        <motion.span 
                          key="mystery"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 0.6 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          className="text-4xl font-extrabold text-on-surface-variant font-display-hero"
                        >
                          ???
                        </motion.span>
                      ) : (
                        <motion.div 
                          key="revealed"
                          initial={{ scale: 1.2, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="text-3xl sm:text-4xl font-extrabold text-white font-display-hero drop-shadow-[0_0_12px_rgba(255,255,255,0.3)]"
                        >
                          <StatTicker 
                            value={getPlayerStat(playPair.right, settings.category)} 
                            category={settings.category} 
                            lang={currentLanguage} 
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Answer Assessment Panels overlay */}
                  {revealValue && (
                    <div className="w-full py-2 flex flex-col items-center">
                      {guessResult === 'correct' ? (
                        <div className="bg-emerald-950/40 text-[#4de082] px-4 py-1.5 rounded-full border border-emerald-500/30 text-xs font-bold font-label-caps flex items-center gap-1.5 animate-pulse">
                          <CheckCircle2 className="w-4 h-4 text-[#4de082]" />
                          {t.correctNice}
                        </div>
                      ) : guessResult === 'wrong' ? (
                        <div className="bg-red-950/40 text-red-400 px-4 py-1.5 rounded-full border border-red-500/30 text-xs font-bold font-label-caps flex items-center gap-1.5 animate-pulse">
                          <XCircle className="w-4 h-4 text-red-400" />
                          {t.wrongUnlucky}
                        </div>
                      ) : null}
                    </div>
                  )}

                  {/* Control guess buttons layout */}
                  <div className="w-full flex flex-col gap-2.5 mt-auto" id="btn-guess-panel">
                    <button
                      onClick={() => handleGuess('higher')}
                      disabled={revealValue || isProcessingGuess}
                      className={`group relative w-full h-12 rounded-2xl overflow-hidden bg-[#28283d] flex items-center justify-center gap-1.5 hover:brightness-110 active:scale-95 transition-all w-full leading-none outline-none border border-b-[4px] shadow-lg ${
                        revealValue && userSelection === 'higher' 
                          ? guessResult === 'correct' 
                            ? 'border-emerald-500 border-b-emerald-400 bg-emerald-950/30' 
                            : 'border-rose-500 border-b-rose-400 bg-rose-950/30'
                          : 'border-white/[0.08] border-b-emerald-400'
                      }`}
                      id="btn-higher"
                    >
                      <ArrowUp className="w-5 h-5 text-emerald-400" />
                      <span className="text-md text-on-surface font-bold font-display-hero">{t.higherBtn}</span>
                    </button>

                    <button
                      onClick={() => handleGuess('lower')}
                      disabled={revealValue || isProcessingGuess}
                      className={`group relative w-full h-12 rounded-2xl overflow-hidden bg-[#28283d] flex items-center justify-center gap-1.5 hover:brightness-110 active:scale-95 transition-all w-full leading-none outline-none border border-b-[4px] shadow-lg ${
                        revealValue && userSelection === 'lower'
                          ? guessResult === 'correct'
                            ? 'border-emerald-500 border-b-emerald-400 bg-emerald-950/30'
                            : 'border-rose-500 border-b-rose-400 bg-rose-950/30'
                          : 'border-white/[0.08] border-b-[#EF4444]'
                      }`}
                      id="btn-lower"
                    >
                      <ArrowDown className="w-5 h-5 text-[#EF4444]" />
                      <span className="text-md text-on-surface font-bold font-display-hero">{t.lowerBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Game Over Red overlay Segment */}
        {activeTab === 'play' && guessResult === 'wrong' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 bg-[#111125]/95 flex flex-col items-center justify-center px-6"
            id="gameover-modal-overlay"
          >
            <div className="w-full max-w-md bg-[#1e1e32] border border-white/[0.1] rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-red-950/50 border border-red-500/20 flex items-center justify-center mb-4">
                <XCircle className="w-12 h-12 text-red-500" />
              </div>
              <h2 className="text-2xl font-black text-red-500 tracking-wider uppercase font-display-hero mb-1">
                {t.gameOver}
              </h2>
              <p className="text-xs text-on-surface-variant/70 mb-4 uppercase tracking-wider font-mono">
                {getStatLabel(settings.category, currentLanguage)}
              </p>

              {/* Final Score Stat display */}
              <div className="w-full bg-[#111125]/60 border border-white/[0.04] p-4 rounded-2xl mb-6">
                <div className="grid grid-cols-2 gap-4 divide-x divide-white/[0.08]">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">{t.streak}</span>
                    <span className="text-4xl font-extrabold text-[#ffe083] font-display-hero">{streak}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold mb-1">{t.best}</span>
                    <span className="text-4xl font-extrabold text-white font-display-hero">{highestStreakInCategory}</span>
                  </div>
                </div>
                {streak === highestStreakInCategory && streak > 0 && (
                  <div className="mt-3 bg-tertiary/20 text-tertiary border border-tertiary/30 py-1.5 px-3 rounded-xl text-xs font-bold tracking-wide uppercase inline-flex items-center gap-1 px-4 leading-none animate-pulse">
                    <Trophy className="w-3.5 h-3.5" />
                    {t.newRecord}
                  </div>
                )}
              </div>

              {/* Details of comparison players */}
              {playPair && (
                <div className="w-full flex items-center justify-around text-center mb-6 text-xs gap-2">
                  <div className="min-w-[40%] flex flex-col items-center">
                    <span className="text-sans text-on-surface font-semibold truncate w-24 mb-1">{playPair.left.name}</span>
                    <span className="text-tertiary font-bold">{formatStatValue(getPlayerStat(playPair.left, settings.category), settings.category, currentLanguage)}</span>
                  </div>
                  <div className="text-zinc-500 font-bold">vs</div>
                  <div className="min-w-[40%] flex flex-col items-center">
                    <span className="text-sans text-on-surface font-semibold truncate w-24 mb-1">{playPair.right.name}</span>
                    <span className="text-secondary font-bold">{formatStatValue(getPlayerStat(playPair.right, settings.category), settings.category, currentLanguage)}</span>
                  </div>
                </div>
              )}

              {/* Action Buttons for End Frame */}
              <div className="w-full flex flex-col gap-3">
                <button
                  onClick={handleRestartGame}
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-on-primary font-bold rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 duration-150 shadow-md font-display-hero"
                  id="btn-gameover-replay"
                >
                  <RotateCcw className="w-5 h-5 text-on-primary" />
                  {t.playAgain}
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleShareClick}
                    className="h-11 bg-white/10 hover:bg-white/15 text-on-surface font-semibold rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 duration-150 border border-white/[0.1]"
                    id="btn-gameover-share"
                  >
                    <Share2 className="w-4 h-4 text-primary" />
                    {currentLanguage === 'tr' ? 'Paylaş' : 'Share'}
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('stats');
                      setGuessResult(null);
                    }}
                    className="h-11 bg-white/10 hover:bg-white/15 text-on-surface font-semibold rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 duration-150 border border-white/[0.1]"
                    id="btn-gameover-gostats"
                  >
                    <BarChart2 className="w-4 h-4 text-[#eec200]" />
                    {currentLanguage === 'tr' ? 'Detay' : 'Details'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Stats Screen Portal */}
        {activeTab === 'stats' && (
          <div className="flex-1 flex flex-col gap-4 py-3 animate-fade-in" id="scores-stats-view">
            <div className="flex justify-between items-center sm:items-end border-b border-white/[0.08] pb-3" id="stats-view-header">
              <h2 className="text-lg font-bold text-primary font-display-hero tracking-wide">
                {currentLanguage === 'tr' ? 'KARİYER MERKEZİ' : 'CAREER HEADQUARTERS'}
              </h2>
            </div>
            <Stats 
              stats={stats} 
              currentLanguage={currentLanguage} 
              onResetStats={handleResetStats} 
            />
          </div>
        )}

        {/* Leaderboards Portal */}
        {activeTab === 'global' && (
          <div className="flex-1 flex flex-col gap-4 py-3 animate-fade-in" id="global-rankings-layout">
            <h2 className="text-lg font-bold text-primary font-display-hero tracking-wide">
              {currentLanguage === 'tr' ? 'DÜNYA REKORLARI' : 'LEADERBOARD RANKS'}
            </h2>
            <Leaderboard 
              currentCategory={settings.category} 
              currentLanguage={currentLanguage} 
              userHighScore={stats.highScore} 
            />
          </div>
        )}

        {/* Settings Portal */}
        {activeTab === 'settings' && (
          <div className="flex-1 flex flex-col gap-4 py-3 animate-fade-in" id="game-settings-layout">
            <h2 className="text-lg font-bold text-primary font-display-hero tracking-wide">
              {currentLanguage === 'tr' ? 'OYUN AYARLARI' : 'GAME CONFIGURATION'}
            </h2>
            <Settings 
              settings={settings} 
              onUpdateSettings={handleUpdateSettings} 
              currentLanguage={currentLanguage} 
            />
          </div>
        )}
      </main>

      {/* BottomNavigationBar Portal Container */}
      <nav className="fixed bottom-0 left-0 w-full z-50 bg-[#1e1e32]/95 backdrop-blur-lg border-t border-white/[0.08] shadow-[0_-10px_35px_rgba(0,0,0,0.6)]">
        <div className="max-w-[600px] mx-auto flex justify-around items-center px-4 py-2 pb-safe">
          {/* Play Tab button */}
          <button 
            type="button"
            onClick={() => setActiveTab('play')}
            className={`flex flex-col items-center justify-center rounded-2xl px-4 py-2 active:scale-90 transition-all flex-1 max-w-[80px] cursor-pointer outline-none ${
              activeTab === 'play' 
                ? 'bg-[#00b55d]/15 text-[#4de082] border border-[#00b55d]/30 font-bold' 
                : 'text-on-surface-variant/70 hover:text-on-surface'
            }`}
            id="tab-btn-play"
          >
            <PlayIcon className="w-5 h-5" />
            <span className="text-[10px] font-bold font-label-caps mt-1">{t.playTab}</span>
          </button>

          {/* Stats Tab button */}
          <button 
            type="button"
            onClick={() => setActiveTab('stats')}
            className={`flex flex-col items-center justify-center rounded-2xl px-4 py-2 active:scale-90 transition-all flex-1 max-w-[80px] cursor-pointer outline-none ${
              activeTab === 'stats' 
                ? 'bg-[#eec200]/15 text-[#ffe083] border border-[#eec200]/30 font-bold' 
                : 'text-on-surface-variant/70 hover:text-on-surface'
            }`}
            id="tab-btn-stats"
          >
            <BarChart2 className="w-5 h-5" />
            <span className="text-[10px] font-bold font-label-caps mt-1">{t.statsTab}</span>
          </button>

          {/* Leaderboard Tab button */}
          <button 
            type="button"
            onClick={() => setActiveTab('global')}
            className={`flex flex-col items-center justify-center rounded-2xl px-4 py-2 active:scale-90 transition-all flex-1 max-w-[80px] cursor-pointer outline-none ${
              activeTab === 'global' 
                ? 'bg-primary-container/20 text-[#adc6ff] border border-primary/20 font-bold' 
                : 'text-on-surface-variant/70 hover:text-on-surface'
            }`}
            id="tab-btn-global"
          >
            <Globe className="w-5 h-5" />
            <span className="text-[10px] font-bold font-label-caps mt-1">{t.globalTab}</span>
          </button>

          {/* Settings Tab button */}
          <button 
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center justify-center rounded-2xl px-4 py-2 active:scale-90 transition-all flex-1 max-w-[80px] cursor-pointer outline-none ${
              activeTab === 'settings' 
                ? 'bg-white/10 text-on-surface border border-white/[0.15] font-bold' 
                : 'text-on-surface-variant/70 hover:text-on-surface'
            }`}
            id="tab-btn-settings"
          >
            <SettingsIcon className="w-5 h-5" />
            <span className="text-[10px] font-bold font-label-caps mt-1">{t.settingsTab}</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
