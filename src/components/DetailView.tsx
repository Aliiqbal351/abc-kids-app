/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Volume2 } from 'lucide-react';
import { ALPHABET_DATA } from '../data/alphabet';
import { LetterIllustration } from './LetterIllustration';

interface DetailViewProps {
  initialIndex: number;
  onBack: () => void;
  ttsEnabled: boolean;
}

export const DetailView: React.FC<DetailViewProps> = ({ initialIndex, onBack, ttsEnabled }) => {
  const [index, setIndex] = useState(initialIndex);
  const item = ALPHABET_DATA[index];

  const speakItem = (letter: string, word: string) => {
    if (!ttsEnabled) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = `${letter}... for... ${word}`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8; // Friendly, slow pronunciation
      utterance.pitch = 1.15; // Cheerful pitch
      window.speechSynthesis.speak(utterance);
    }
  };

  // Speak automatically when item index changes
  useEffect(() => {
    speakItem(item.letter, item.word);
  }, [index, item.letter, item.word]);

  const handlePrev = () => {
    setIndex((prev) => (prev > 0 ? prev - 1 : ALPHABET_DATA.length - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev < ALPHABET_DATA.length - 1 ? prev + 1 : 0));
  };

  return (
    <div
      className="w-full h-full flex flex-col bg-[#FEFDFB] font-sans text-gray-800"
      id="detail-view-container"
    >
      {/* Top simulated Android Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100 flex-shrink-0" id="detail-header">
        <button
          onClick={onBack}
          id="detail-back-btn"
          className="p-2 hover:bg-gray-100 rounded-full transition text-gray-700 active:scale-95"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-extrabold text-gray-800 font-display">Letter {item.letter}</h2>
        <div className="w-10"></div>
      </div>

      <div className="flex-grow flex flex-col justify-between p-6 overflow-hidden">
        {/* Animated letter display card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={item.letter}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{ backgroundColor: `${item.color}10` }}
            className="flex-grow flex flex-col items-center justify-center rounded-3xl border border-gray-100 p-6 text-center select-none shadow-sm gap-4"
          >
            {/* Letters e.g. A a */}
            <div
              style={{ color: item.color }}
              className="text-7xl font-extrabold font-display leading-tight"
            >
              {item.letter}{' '}
              <span className="text-5xl lowercase opacity-90 font-sans ml-1">
                {item.lowercase}
              </span>
            </div>

            {/* Custom Interactive SVG Illustration */}
            <div className="w-36 h-36 bg-white rounded-full flex items-center justify-center p-3 shadow-md">
              <LetterIllustration letter={item.letter} size={110} />
            </div>

            {/* Word association */}
            <div>
              <div className="text-3xl font-extrabold text-gray-800 font-display tracking-wide uppercase">
                for <span className="underline decoration-pink-500 decoration-3 underline-offset-4">{item.word}</span>
              </div>
              <p className="text-xs text-gray-500 font-bold max-w-xs mt-2 px-4 leading-relaxed uppercase tracking-wider">
                {item.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Audio Speaker Trigger and Prev/Next Navigation */}
        <div className="flex items-center justify-between mt-6 pt-2 flex-shrink-0">
          <button
            onClick={handlePrev}
            id="detail-prev-btn"
            className="w-14 h-14 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-2xl flex items-center justify-center transition active:scale-90"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Large, round play button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            id="detail-speak-btn"
            onClick={() => speakItem(item.letter, item.word)}
            style={{ backgroundColor: item.color, boxShadow: `0 10px 20px ${item.color}30` }}
            className="w-20 h-20 rounded-full flex items-center justify-center text-white border-4 border-white active:scale-95 transition"
          >
            <Volume2 className="w-10 h-10 animate-pulse" />
          </motion.button>

          <button
            onClick={handleNext}
            id="detail-next-btn"
            className="w-14 h-14 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-2xl flex items-center justify-center transition active:scale-90"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      </div>
    </div>
  );
};
