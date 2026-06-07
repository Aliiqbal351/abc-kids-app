/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, RefreshCcw, Check, X, Award } from 'lucide-react';
import { ALPHABET_DATA } from '../data/alphabet';
import { LetterItem } from '../types';

interface PracticeViewProps {
  onBack: () => void;
  ttsEnabled: boolean;
}

export const PracticeView: React.FC<PracticeViewProps> = ({ onBack, ttsEnabled }) => {
  const [target, setTarget] = useState<LetterItem | null>(null);
  const [options, setOptions] = useState<LetterItem[]>([]);
  const [selected, setSelected] = useState<LetterItem | null>(null);
  const [feedback, setFeedback] = useState<{ show: boolean; isCorrect: boolean }>({
    show: false,
    isCorrect: false
  });

  const speakText = (text: string) => {
    if (!ttsEnabled) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85;
      utterance.pitch = 1.15;
      window.speechSynthesis.speak(utterance);
    }
  };

  const generateNewQuestion = () => {
    const list = ALPHABET_DATA;
    const randomTarget = list[Math.floor(Math.random() * list.length)];
    
    // Draw 3 distractors
    const distractors = list
      .filter((item) => item.letter !== randomTarget.letter)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);

    // Shuffle combined
    const combined = [...distractors, randomTarget].sort(() => 0.5 - Math.random());

    setTarget(randomTarget);
    setOptions(combined);
    setSelected(null);
    setFeedback({ show: false, isCorrect: false });

    // Speak helper cue
    setTimeout(() => {
      speakText(`Can you find the letter... ${randomTarget.letter}?`);
    }, 100);
  };

  // Generate on first mount
  useEffect(() => {
    generateNewQuestion();
  }, []);

  const handleOptionClick = (option: LetterItem) => {
    if (selected) return; // Ignore secondary taps
    setSelected(option);
    
    const correct = option.letter === target?.letter;
    setFeedback({ show: true, isCorrect: correct });

    if (correct) {
      speakText(`Great job! That is ${option.letter}!`);
    } else {
      speakText('Oops! Try again!');
    }
  };

  return (
    <div
      className="w-full h-full flex flex-col bg-[#FFFBEB] font-sans text-[#4A4A4A]"
      id="practice-view-container"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b-4 border-[#F3F4F6] flex-shrink-0" id="practice-header">
        <button
          onClick={onBack}
          id="practice-back-btn"
          className="p-2 hover:bg-gray-100 rounded-full transition text-[#4A4A4A] active:scale-95"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-black text-[#4A4A4A] font-display">Practice ABC</h2>
        <button
          onClick={generateNewQuestion}
          id="practice-refresh-btn"
          className="p-2 hover:bg-gray-100 rounded-full transition text-[#4A4A4A] hover:rotate-45"
        >
          <RefreshCcw className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="flex-grow flex flex-col justify-between p-6 overflow-hidden">
        {/* Playful Topic Banner */}
        <div className="w-full bg-white border-4 border-[#F3F4F6] rounded-[28px] p-6 text-center select-none shadow-md flex-shrink-0">
          <h3 className="text-sm font-black text-[#FF9F43] font-sans tracking-widest uppercase">
            Can you find the letter:
          </h3>
          {target && (
            <motion.div
              key={target.letter}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              style={{ color: target.color }}
              className="text-7xl font-black font-display mt-2 drop-shadow-sm"
              id="practice-target-label"
            >
              {target.letter}
            </motion.div>
          )}
        </div>

        {/* Dynamic score bubble or validation alert banner */}
        <div className="h-16 flex items-center justify-center my-4 flex-shrink-0">
          {feedback.show && (
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl border-2 font-black text-base font-display ${
                feedback.isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800 shadow-sm'
                  : 'bg-rose-50 border-rose-200 text-rose-800'
              }`}
              id="practice-feedback-banner"
            >
              {feedback.isCorrect ? (
                <>
                  <Award className="w-5 h-5 text-emerald-600" />
                  <span>🌟 GREAT JOB!</span>
                </>
              ) : (
                <>
                  <X className="w-5 h-5 text-rose-500" />
                  <span>TRY AGAIN!</span>
                </>
              )}
            </motion.div>
          )}
        </div>

        {/* 4 Bubble Option Grid */}
        <div className="grid grid-cols-2 gap-4 my-auto animate-fade-in" id="practice-choices-grid">
          {options.map((option) => {
            const isClickTarget = selected === option;
            const isCorrectTarget = option.letter === target?.letter;

            let cardStyleClass = 'border-4 border-[#F3F4F6] hover:border-gray-300';
            let labelColorHex = option.color;

            if (selected) {
              if (isCorrectTarget) {
                cardStyleClass = 'bg-[#6BCB77] border-[#6BCB77] text-white shadow-lg border-b-8 border-[#4DA358]';
                labelColorHex = '#FFFFFF';
              } else if (isClickTarget) {
                cardStyleClass = 'bg-[#FF6B6B] border-[#FF6B6B] text-white shadow-lg border-b-8 border-[#B24B4B]';
                labelColorHex = '#FFFFFF';
              } else {
                cardStyleClass = 'opacity-30 border-gray-100 bg-white';
              }
            } else {
              cardStyleClass = 'bg-white shadow-md border-b-8 border-[#E5E7EB] hover:border-gray-200';
            }

            return (
              <motion.button
                key={option.letter}
                id={`practice-bubble-btn-${option.letter}`}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleOptionClick(option)}
                className={`aspect-square md:aspect-[1.2] rounded-3xl flex items-center justify-center transition-all font-display ${cardStyleClass}`}
              >
                <span
                  style={{ color: labelColorHex }}
                  className="text-5xl font-black font-display leading-none"
                >
                  {option.letter}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Lower Next Progression bar */}
        <div className="mt-6 flex-shrink-0">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={generateNewQuestion}
            disabled={!selected}
            className={`w-full py-4 rounded-2xl font-black font-display text-lg tracking-wider transition ${
              selected
                ? 'bg-[#4D96FF] border-b-8 border-[#357AE8] text-white shadow-lg active:translate-y-[2px] active:border-b-4'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed border-b-8 border-gray-300'
            }`}
            id="practice-next-btn"
          >
            NEXT LETTER ➔
          </motion.button>
        </div>
      </div>
    </div>
  );
};
