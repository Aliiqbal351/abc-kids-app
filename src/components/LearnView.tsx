/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';
import { ALPHABET_DATA } from '../data/alphabet';

interface LearnViewProps {
  onBack: () => void;
  onSelectLetter: (index: number) => void;
}

export const LearnView: React.FC<LearnViewProps> = ({ onBack, onSelectLetter }) => {
  return (
    <div
      className="w-full h-full flex flex-col bg-[#F9FAFB] font-sans"
      id="learn-view-container"
    >
      {/* Top simulated Android Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100 flex-shrink-0" id="learn-header">
        <button
          onClick={onBack}
          id="learn-back-btn"
          className="p-2 hover:bg-gray-100 rounded-full transition text-gray-700 active:scale-95"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-extrabold text-gray-800 font-display">Learn ABC</h2>
        <div className="w-10"></div> {/* Spacer for symmetry */}
      </div>

      {/* Grid Content container with smooth scrolling */}
      <div className="flex-grow overflow-y-auto p-4 max-h-[calc(100%-60px)]">
        <div className="grid grid-cols-3 gap-3" id="learn-alphabet-grid">
          {ALPHABET_DATA.map((item, index) => (
            <motion.button
              key={item.letter}
              id={`learn-card-${item.letter}`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectLetter(index)}
              style={{ backgroundColor: `${item.color}18` }} // 10% opacity hex
              className="aspect-square rounded-3xl flex flex-col items-center justify-center border border-gray-100/50 p-2 text-center"
            >
              <div
                style={{ color: item.color }}
                className="text-3xl font-extrabold font-display leading-none"
              >
                {item.letter}
                <span className="text-xl opacity-90 lowercase font-sans ml-0.5">{item.lowercase}</span>
              </div>
              <div className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider truncate max-w-full">
                {item.word}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};
