/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Palette, HelpCircle, Settings, Award } from 'lucide-react';
import { SimulatedScreen } from '../types';

interface HomeViewProps {
  onNavigate: (screen: SimulatedScreen) => void;
  highScore: number;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, highScore }) => {
  return (
    <div
      className="w-full h-full flex flex-col justify-between bg-[#FFFBEB] p-6 relative font-sans text-[#4A4A4A]"
      id="home-view-container"
    >
      {/* Top Welcome Title */}
      <div className="text-center pt-6">
        <motion.h1
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="text-4xl font-black font-display tracking-tight text-[#4A4A4A]"
          id="home-main-title"
        >
          ABC Kids <span className="text-[#FF6B6B]">Learning</span>
        </motion.h1>
        <p className="text-xs font-bold text-[#FF9F43] mt-1 uppercase tracking-widest">
          Fun educational sandbox
        </p>
      </div>

      {/* Main Playful Buttons Stack */}
      <div className="flex flex-col gap-4 my-auto px-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('Learn')}
          className="w-full flex items-center gap-4 bg-[#6BCB77] text-white p-4 rounded-3xl shadow-lg border-b-8 border-[#4DA358] text-left"
          id="home-nav-learn-btn"
        >
          <div className="bg-white/20 p-3 rounded-2xl">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <div>
            <div className="text-lg font-bold font-display tracking-wide">LEARN ABC</div>
            <div className="text-xs text-white/90 font-bold font-sans">Explore letters with visual pictures</div>
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('Practice')}
          className="w-full flex items-center gap-4 bg-[#FF9F43] text-white p-4 rounded-3xl shadow-lg border-b-8 border-[#D8812F] text-left"
          id="home-nav-practice-btn"
        >
          <div className="bg-white/20 p-3 rounded-2xl">
            <Palette className="w-8 h-8 text-white" />
          </div>
          <div>
            <div className="text-lg font-bold font-display tracking-wide">PRACTICE TIME</div>
            <div className="text-xs text-white/90 font-bold font-sans">Identify letters with fun gameplay</div>
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('Quiz')}
          className="w-full flex items-center gap-4 bg-[#4D96FF] text-white p-4 rounded-3xl shadow-lg border-b-8 border-[#357AE8] text-left"
          id="home-nav-quiz-btn"
        >
          <div className="bg-white/20 p-3 rounded-2xl">
            <Award className="w-8 h-8 text-white" />
          </div>
          <div>
            <div className="text-lg font-bold font-display tracking-wide">PLAY QUIZ</div>
            <div className="text-xs text-white/90 font-bold font-sans">Guess the letters and win gold stars</div>
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('Settings')}
          className="w-full flex items-center gap-4 bg-[#9B6BFF] text-white p-4 rounded-3xl shadow-lg border-b-8 border-[#7C4EE4] text-left"
          id="home-nav-settings-btn"
        >
          <div className="bg-white/20 p-3 rounded-2xl">
            <Settings className="w-8 h-8 text-white" />
          </div>
          <div>
            <div className="text-lg font-bold font-display tracking-wide">SETTINGS</div>
            <div className="text-xs text-white/90 font-bold font-sans">Settings &amp; stats safety panels</div>
          </div>
        </motion.button>
      </div>

      {/* Safety Banner */}
      <div className="text-center pb-4">
        <div className="inline-flex items-center gap-2 bg-white rounded-2xl border-2 border-[#F3F4F6] px-4 py-2 shadow-sm text-[10px] font-black text-[#4A4A4A] tracking-wider uppercase">
          🛡️ Safe Toddler Sandbox • Offline enabled
        </div>
      </div>
    </div>
  );
};
