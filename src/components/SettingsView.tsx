/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Volume2, ShieldCheck, RefreshCw, Sparkles, Languages } from 'lucide-react';

interface SettingsViewProps {
  onBack: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  ttsEnabled: boolean;
  onToggleTts: () => void;
  onResetProgress: () => void;
  highScore: number;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  onBack,
  soundEnabled,
  onToggleSound,
  ttsEnabled,
  onToggleTts,
  onResetProgress,
  highScore
}) => {
  const [successMsg, setSuccessMsg] = useState(false);

  const handleReset = () => {
    onResetProgress();
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 2500);
  };

  return (
    <div
      className="w-full h-full flex flex-col bg-[#FFFBEB] font-sans text-[#4A4A4A]"
      id="settings-view-container"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b-4 border-[#F3F4F6] flex-shrink-0" id="settings-header">
        <button
          onClick={onBack}
          id="settings-back-btn"
          className="p-2 hover:bg-gray-100 rounded-full transition text-[#4A4A4A] active:scale-95"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-black text-[#4A4A4A] font-display">Parents Section</h2>
        <div className="w-10"></div>
      </div>

      <div className="flex-grow flex flex-col justify-between p-6 overflow-y-auto">
        <div className="flex flex-col gap-5">
          <div className="text-xs font-black text-gray-400 uppercase tracking-widest leading-none mb-1">
            Sandbox Settings
          </div>

          {/* Sound Toggle */}
          <div className="bg-white rounded-3xl border-4 border-[#F3F4F6] p-4 shadow-md flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 text-blue-600 p-3 rounded-2xl">
                <Volume2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-[#4A4A4A] leading-tight">Game Sound Effects</h4>
                <p className="text-[10px] text-gray-400 font-bold leading-normal mt-0.5">cheerful beeps &amp; cues</p>
              </div>
            </div>
            <button
              onClick={onToggleSound}
              id="settings-sound-toggle-btn"
              className={`w-12 h-6 rounded-full p-1 transition duration-200 focus:outline-[#FFFBEB] ${
                soundEnabled ? 'bg-[#6BCB77]' : 'bg-gray-300'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition duration-200 ${
                  soundEnabled ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* TTS Pronunciation Toggle */}
          <div className="bg-white rounded-3xl border-4 border-[#F3F4F6] p-4 shadow-md flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-pink-50 text-pink-600 p-3 rounded-2xl">
                <Languages className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-[#4A4A4A] leading-tight">AI Pronunciation (TTS)</h4>
                <p className="text-[10px] text-gray-400 font-bold leading-normal mt-0.5">Read letters and words aloud</p>
              </div>
            </div>
            <button
              onClick={onToggleTts}
              id="settings-tts-toggle-btn"
              className={`w-12 h-6 rounded-full p-1 transition duration-200 focus:outline-[#FFFBEB] cursor-pointer ${
                ttsEnabled ? 'bg-[#FF6B6B]' : 'bg-gray-300'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition duration-200 ${
                  ttsEnabled ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Reset progress Card */}
          <div className="bg-white rounded-3xl border-4 border-[#F3F4F6] p-5 shadow-md flex flex-col gap-3">
            <div>
              <h4 className="font-extrabold text-sm text-[#4A4A4A] leading-none">High Scores &amp; Progress</h4>
              <p className="text-[11px] text-gray-400 font-medium leading-normal mt-1.5 leading-relaxed">
                Your toddler has scored a peak of <span className="font-black text-[#FF9F43]">{highScore} / 5</span> quiz stars!
              </p>
            </div>

            <button
              onClick={handleReset}
              id="settings-reset-stats-btn"
              className="w-full py-2.5 bg-[#FFF2F2] hover:bg-[#FFE5E5] text-[#FF6B6B] font-black rounded-2xl border-2 border-[#FFD2D2] flex items-center justify-center gap-2 text-xs transition active:scale-95 mt-1 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>RESET SCORES TO ZERO</span>
            </button>
          </div>

          {/* Quick interactive reset success banner popup */}
          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#6BCB77] text-white font-black p-3.5 rounded-2xl text-xs flex items-center gap-2 shadow-lg border-b-4 border-[#4DA358]"
              id="settings-reset-alert"
            >
              <Sparkles className="w-4 h-4" />
              <span>Statistics reset successfully!</span>
            </motion.div>
          )}
        </div>

        {/* Lock and credentials safety summary */}
        <div className="bg-sky-50 border-2 border-sky-100 rounded-[24px] p-4 flex gap-3 text-sky-800 mt-10">
          <ShieldCheck className="w-6 h-6 text-sky-600 flex-shrink-0" />
          <div>
            <h5 className="font-black text-[11px] uppercase tracking-wider">Toddler Protection Sandbox</h5>
            <p className="text-[10px] leading-relaxed font-semibold mt-1 opacity-80">
              Offline compilation. Zero third-party scripts. No cookies, trackers, integrations, or unsafe links. Safe play area for ages 2 to 5.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
