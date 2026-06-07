/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal, ArrowLeft, Home, Menu } from 'lucide-react';
import { SimulatedScreen, AppSettings } from '../types';
import { SplashView } from './SplashView';
import { HomeView } from './HomeView';
import { LearnView } from './LearnView';
import { DetailView } from './DetailView';
import { PracticeView } from './PracticeView';
import { QuizView } from './QuizView';
import { SettingsView } from './SettingsView';

interface AndroidSimulatorProps {
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
}

export const AndroidSimulator: React.FC<AndroidSimulatorProps> = ({ settings, setSettings }) => {
  const [screen, setScreen] = useState<SimulatedScreen>('Splash');
  const [selectedLetterIndex, setSelectedLetterIndex] = useState<number>(0);
  const [timeText, setTimeText] = useState('12:00');

  // Local Clock Ticker
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hours = now.getUTCHours();
      let minutes = now.getUTCMinutes();
      // Format 24h leading zero
      const hs = hours < 10 ? `0${hours}` : `${hours}`;
      const ms = minutes < 10 ? `0${minutes}` : `${minutes}`;
      setTimeText(`${hs}:${ms}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000 * 30); // update every 30s
    return () => clearInterval(interval);
  }, []);

  const handleNavigate = (target: SimulatedScreen) => {
    setScreen(target);
  };

  const handleSelectLetter = (index: number) => {
    setSelectedLetterIndex(index);
    setScreen('Detail');
  };

  const handleUpdateHighScore = (score: number) => {
    if (score > settings.highScore) {
      setSettings((prev) => ({ ...prev, highScore: score }));
    }
  };

  const handleResetProgress = () => {
    setSettings({
      soundEnabled: true,
      ttsEnabled: true,
      unlockedLettersCount: 26,
      highScore: 0
    });
  };

  const renderSimulatedView = () => {
    switch (screen) {
      case 'Splash':
        return <SplashView onComplete={() => handleNavigate('Home')} />;
      case 'Home':
        return <HomeView onNavigate={handleNavigate} highScore={settings.highScore} />;
      case 'Learn':
        return (
          <LearnView
            onBack={() => handleNavigate('Home')}
            onSelectLetter={handleSelectLetter}
          />
        );
      case 'Detail':
        return (
          <DetailView
            initialIndex={selectedLetterIndex}
            onBack={() => handleNavigate('Learn')}
            ttsEnabled={settings.ttsEnabled}
          />
        );
      case 'Practice':
        return (
          <PracticeView
            onBack={() => handleNavigate('Home')}
            ttsEnabled={settings.ttsEnabled}
          />
        );
      case 'Quiz':
        return (
          <QuizView
            onBack={() => handleNavigate('Home')}
            onUpdateHighScore={handleUpdateHighScore}
            ttsEnabled={settings.ttsEnabled}
          />
        );
      case 'Settings':
        return (
          <SettingsView
            onBack={() => handleNavigate('Home')}
            soundEnabled={settings.soundEnabled}
            onToggleSound={() =>
              setSettings((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
            }
            ttsEnabled={settings.ttsEnabled}
            onToggleTts={() =>
              setSettings((prev) => ({ ...prev, ttsEnabled: !prev.ttsEnabled }))
            }
            onResetProgress={handleResetProgress}
            highScore={settings.highScore}
          />
        );
      default:
        return <HomeView onNavigate={handleNavigate} highScore={settings.highScore} />;
    }
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[380px] h-[720px] bg-[#4A4A4A] rounded-[52px] p-3 shadow-2xl border-[10px] border-[#313131] select-none flex flex-col overflow-hidden"
      id="android-frame-container"
    >
      {/* Front camera notch */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30 flex items-center justify-center p-1">
        <div className="w-2.5 h-2.5 bg-slate-900 rounded-full ml-auto mr-1.5 border border-slate-800"></div>
      </div>

      {/* Android Status Bar */}
      <div className="h-6 px-6 bg-transparent flex items-center justify-between text-xs font-bold text-[#4A4A4A] z-20 flex-shrink-0" id="android-status-bar">
        <span>{timeText} UTC</span>
        <div className="flex items-center gap-1.5">
          <Signal className="w-3.5 h-3.5 text-[#4A4A4A]" />
          <Wifi className="w-3.5 h-3.5 text-[#4A4A4A]" />
          <Battery className="w-4 h-4 text-[#4A4A4A] fill-[#4A4A4A]" />
        </div>
      </div>

      {/* Screen Viewport Wrapper */}
      <div className="flex-1 w-full rounded-[38px] overflow-hidden bg-[#FFFBEB] relative z-10">
        {renderSimulatedView()}
      </div>

      {/* Android Software Navigation Keys Bar */}
      <div className="h-10 w-full flex items-center justify-around bg-neutral-900 px-8 text-gray-400 z-20 flex-shrink-0 border-t border-neutral-800 rounded-b-[40px]" id="android-nav-bar">
        <button
          onClick={() => {
            if (screen !== 'Splash' && screen !== 'Home') {
              if (screen === 'Detail') {
                handleNavigate('Learn');
              } else {
                handleNavigate('Home');
              }
            }
          }}
          className="p-2 hover:text-white transition active:scale-90"
          id="android-os-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <button
          onClick={() => {
            if (screen !== 'Splash') {
              handleNavigate('Home');
            }
          }}
          className="p-2 hover:text-white transition active:scale-90"
          id="android-os-home"
        >
          <Home className="w-5 h-5" />
        </button>

        <button
          className="p-2 hover:text-white transition active:scale-90 cursor-default"
          id="android-os-multitask"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
