/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GameSettings, StatCategory } from '../types';
import { Volume2, VolumeX, Languages, Landmark, Trophy, Milestone, Sparkles } from 'lucide-react';

interface SettingsProps {
  settings: GameSettings;
  onUpdateSettings: (settings: Partial<GameSettings>) => void;
  currentLanguage: 'tr' | 'en';
}

export default function Settings({ settings, onUpdateSettings, currentLanguage }: SettingsProps) {
  const t = {
    tr: {
      title: 'AYARLAR',
      categoryLabel: 'Oyun Kategorisi',
      categorySub: 'Oyuncuları hangi kritere göre karşılaştıracağınızı seçin:',
      marketValue: 'Piyasa Değeri (Euro)',
      rating: 'EA FC Oyuncu Reytingi',
      goals: 'Toplam Gol Sayısı',
      age: 'Oyuncu Yaşı',
      soundLabel: 'Ses Efektleri',
      soundOn: 'Ses Açık',
      soundOff: 'Sessiz',
      langLabel: 'Dil Tercihi',
      howToPlay: 'Nasıl Oynanır?',
      rule1: 'Erling Haaland gibi sol tarafta piyasa değeri bilinen bir futbolcu görürsünüz.',
      rule2: 'Sağ tarafta ise Kylian Mbappé gibi değeri gizlenmiş bir başka futbolcu yer alır.',
      rule3: 'Sağdaki futbolcunun değerinin daha Yüksek (Higher) mi yoksa Düşük (Lower) mi olduğunu tahmin edin.',
      rule4: 'Her doğru tahmin serinizi (Streak) ve kariyer puanınızı 1 artırır, hata yapmak seriyi sıfırlar!',
    },
    en: {
      title: 'SETTINGS',
      categoryLabel: 'Game Category',
      categorySub: 'Select the primary attribute used to compare players:',
      marketValue: 'Market Value (€M)',
      rating: 'EA FC Player Rating',
      goals: 'Total Career Goals',
      age: 'Player Age',
      soundLabel: 'Sound Effects',
      soundOn: 'Sounds Enabled',
      soundOff: 'Muted',
      langLabel: 'Language',
      howToPlay: 'How to Play?',
      rule1: 'You will see a player on the left with a known stat value (e.g. Erling Haaland).',
      rule2: 'A player on the right will be displayed with their stat hidden (e.g. Kylian Mbappé).',
      rule3: 'Guess if the player on the right has a Higher or Lower stat value than the one on the left.',
      rule4: 'A correct guess increases your current Streak by 1. One wrong answer resets it to zero!',
    }
  }[currentLanguage];

  const handleCategoryChange = (cat: StatCategory) => {
    onUpdateSettings({ category: cat });
  };

  return (
    <div className="w-full flex flex-col gap-6" id="settings-container">
      {/* Category Selection */}
      <div className="glass-panel border border-border-glass rounded-2xl p-5" id="category-selection-box">
        <h3 className="text-sm font-bold text-tertiary uppercase tracking-wider mb-1 flex items-center gap-2">
          <Milestone className="w-4 h-4" />
          {t.categoryLabel}
        </h3>
        <p className="text-xs text-on-surface-variant/70 mb-4">{t.categorySub}</p>
        
        <div className="flex flex-col gap-2.5">
          {([
            { id: 'marketValue', label: t.marketValue, icon: <Landmark className="w-4 h-4 text-tertiary" /> },
            { id: 'rating', label: t.rating, icon: <Trophy className="w-4 h-4 text-primary" /> },
            { id: 'goals', label: t.goals, icon: <Sparkles className="w-4 h-4 text-secondary" /> },
            { id: 'age', label: t.age, icon: <Trophy className="w-4 h-4 text-red-400" /> }
          ] as { id: StatCategory; label: string; icon: React.ReactNode }[]).map((cat) => {
            const isSelected = settings.category === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`flex items-center gap-3 w-full p-3.5 rounded-xl border text-left transition-all active:scale-98 duration-150 ${
                  isSelected
                    ? 'bg-primary-container/20 border-primary text-primary font-semibold shadow-[0_0_12px_rgba(77,142,255,0.1)]'
                    : 'bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.05] text-on-surface-variant/90'
                }`}
                id={`btn-cat-${cat.id}`}
              >
                {cat.icon}
                <span className="text-sm flex-1">{cat.label}</span>
                {isSelected && (
                  <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sound & Speech Settings */}
      <div className="glass-panel border border-border-glass rounded-2xl p-5" id="audio-lang-box">
        <div className="grid grid-cols-2 gap-4">
          {/* Sound Toggle */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-on-surface-variant/70 uppercase tracking-wider mb-1 flex items-center gap-2">
              {settings.soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-secondary" /> : <VolumeX className="w-3.5 h-3.5 text-red-400" />}
              {t.soundLabel}
            </span>
            <div className="flex bg-white/[0.03] p-1 rounded-xl border border-white/[0.05]">
              <button
                onClick={() => onUpdateSettings({ soundEnabled: true })}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  settings.soundEnabled ? 'bg-secondary text-on-secondary shadow-md font-bold' : 'text-on-surface-variant/60 hover:text-on-surface'
                }`}
                id="btn-sound-on"
              >
                {t.soundOn}
              </button>
              <button
                onClick={() => onUpdateSettings({ soundEnabled: false })}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  !settings.soundEnabled ? 'bg-white/10 text-on-surface font-bold' : 'text-on-surface-variant/60 hover:text-on-surface'
                }`}
                id="btn-sound-off"
              >
                {t.soundOff}
              </button>
            </div>
          </div>

          {/* Language Selector */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-on-surface-variant/70 uppercase tracking-wider mb-1 flex items-center gap-2">
              <Languages className="w-3.5 h-3.5 text-primary" />
              {t.langLabel}
            </span>
            <div className="flex bg-white/[0.03] p-1 rounded-xl border border-white/[0.05]">
              <button
                onClick={() => onUpdateSettings({ language: 'tr' })}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  settings.language === 'tr' ? 'bg-primary text-on-primary shadow-md font-bold' : 'text-on-surface-variant/60 hover:text-on-surface'
                }`}
                id="btn-lang-tr"
              >
                Türkçe
              </button>
              <button
                onClick={() => onUpdateSettings({ language: 'en' })}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  settings.language === 'en' ? 'bg-primary text-on-primary shadow-md font-bold' : 'text-on-surface-variant/60 hover:text-on-surface'
                }`}
                id="btn-lang-en"
              >
                English
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Manual / How to Play section */}
      <div className="glass-panel border border-border-glass rounded-2xl p-5 bg-[#1e1e32]/30" id="manual-box">
        <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-3">
          {t.howToPlay}
        </h3>
        <ol className="list-decimal pl-4 text-xs text-on-surface-variant/85 flex flex-col gap-2.5">
          <li>{t.rule1}</li>
          <li>{t.rule2}</li>
          <li>{t.rule3}</li>
          <li>{t.rule4}</li>
        </ol>
      </div>
    </div>
  );
}
