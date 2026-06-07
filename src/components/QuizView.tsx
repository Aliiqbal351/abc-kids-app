/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Star, Award, RotateCcw } from 'lucide-react';
import { ALPHABET_DATA } from '../data/alphabet';
import { LetterItem } from '../types';
import { LetterIllustration } from './LetterIllustration';

interface QuizViewProps {
  onBack: () => void;
  onUpdateHighScore: (score: number) => void;
  ttsEnabled: boolean;
}

export const QuizView: React.FC<QuizViewProps> = ({ onBack, onUpdateHighScore, ttsEnabled }) => {
  const [questionNum, setQuestionNum] = useState(1);
  const totalQuestions = 5;
  
  const [target, setTarget] = useState<LetterItem | null>(null);
  const [options, setOptions] = useState<LetterItem[]>([]);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState<LetterItem | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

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

  const generateQuizQuestion = () => {
    const list = ALPHABET_DATA;
    const randomTarget = list[Math.floor(Math.random() * list.length)];
    
    // Distractors
    const distractors = list
      .filter((item) => item.letter !== randomTarget.letter)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);

    const combined = [...distractors, randomTarget].sort(() => 0.5 - Math.random());

    setTarget(randomTarget);
    setOptions(combined);
    setAnswered(false);
    setSelected(null);

    // Prompt speak Synthesis
    setTimeout(() => {
      speakText(`What is the first letter for... ${randomTarget.word}?`);
    }, 100);
  };

  useEffect(() => {
    generateQuizQuestion();
  }, [questionNum]);

  const handleOptionClick = (option: LetterItem) => {
    if (answered) return;
    setSelected(option);
    setAnswered(true);

    const correct = option.letter === target?.letter;
    if (correct) {
      setScore((prev) => prev + 1);
      speakText(`That is right! ${option.letter}... is for... ${target?.word}!`);
    } else {
      speakText(`Oops! ${target?.letter}... is for... ${target?.word}!`);
    }
  };

  const handleNext = () => {
    if (questionNum < totalQuestions) {
      setQuestionNum((prev) => prev + 1);
    } else {
      setIsFinished(true);
      onUpdateHighScore(score);
      
      const starVerdict = score >= 5 ? 3 : score >= 3 ? 2 : score >= 1 ? 1 : 0;
      speakText(`Good job! You got ${score} out of ${totalQuestions} stars!`);
    }
  };

  const restartQuiz = () => {
    setScore(0);
    setQuestionNum(1);
    setIsFinished(false);
    // Trigger update
    generateQuizQuestion();
  };

  return (
    <div
      className="w-full h-full flex flex-col bg-[#FFFBEB] font-sans text-[#4A4A4A]"
      id="quiz-view-container"
    >
      {/* Quiz Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b-4 border-[#F3F4F6] flex-shrink-0" id="quiz-header">
        <button
          onClick={onBack}
          id="quiz-back-btn"
          className="p-2 hover:bg-gray-100 rounded-full transition text-[#4A4A4A] active:scale-95"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-black text-[#4A4A4A] font-display">ABC Quiz</h2>
        <div className="w-10"></div>
      </div>

      <div className="flex-grow flex flex-col justify-between p-6 overflow-hidden">
        {!isFinished ? (
          <>
            {/* Round info and score ticker */}
            <div className="flex items-center justify-between flex-shrink-0 animate-fade-in" id="quiz-scroller-info">
              <span className="text-xs font-black text-gray-500 font-sans tracking-widest uppercase">
                Question {questionNum} / {totalQuestions}
              </span>
              <div className="flex items-center gap-1.5 bg-white text-[#FF9F43] border-2 border-[#F3F4F6] px-3 py-1.5 rounded-2xl font-black font-sans text-xs shadow-sm">
                <Star className="w-4 h-4 fill-[#FFD93D] stroke-[#FF9F43] text-[#FFD93D]" />
                <span>{score} Stars</span>
              </div>
            </div>

            {/* Main Visual Display card */}
            <CardLayout item={target}>
              <div className="text-center">
                <span className="text-xs text-gray-400 font-black uppercase tracking-widest leading-none">What starts with...</span>
                {target && (
                  <>
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center p-2 border-4 border-[#F3F4F6] mt-3 mx-auto shadow-sm">
                      <LetterIllustration letter={target.letter} size={70} />
                    </div>
                    <div className="text-3xl font-black font-display text-[#4A4A4A] mt-3 tracking-wide uppercase">
                      {target.word}
                    </div>
                  </>
                )}
              </div>
            </CardLayout>

            {/* Answer choices */}
            <div className="grid grid-cols-2 gap-3 my-2" id="quiz-options-cards-grid">
              {options.map((option) => {
                const isSelectedOption = selected === option;
                const isCorrectOption = option.letter === target?.letter;

                let btnBgClass = 'border-4 border-[#F3F4F6] hover:border-gray-300';
                let textStyleHex = option.color;

                if (answered) {
                  if (isCorrectOption) {
                    btnBgClass = 'bg-[#6BCB77] border-[#6BCB77] text-white border-b-8 border-[#4DA358]';
                    textStyleHex = '#FFFFFF';
                  } else if (isSelectedOption) {
                    btnBgClass = 'bg-[#FF6B6B] border-[#FF6B6B] text-white border-b-8 border-[#B24B4B]';
                    textStyleHex = '#FFFFFF';
                  } else {
                    btnBgClass = 'opacity-30 border-gray-100 bg-white';
                  }
                } else {
                  btnBgClass = 'bg-white shadow-md border-b-8 border-[#E5E7EB] hover:border-gray-200';
                }

                return (
                  <motion.button
                    key={option.letter}
                    id={`quiz-option-btn-${option.letter}`}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleOptionClick(option)}
                    className={`h-16 rounded-2xl flex items-center justify-center transition-all font-display ${btnBgClass}`}
                  >
                    <span
                      style={{ color: textStyleHex }}
                      className="text-2xl font-black font-display leading-none"
                    >
                      {option.letter}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Next progression trigger */}
            <div className="mt-4 flex-shrink-0 animate-fade-in">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleNext}
                disabled={!answered}
                className={`w-full py-4 rounded-2xl font-black font-display text-lg tracking-wider transition ${
                  answered
                    ? 'bg-[#4D96FF] border-b-8 border-[#357AE8] text-white shadow-lg active:translate-y-[2px] active:border-b-4'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed border-b-8 border-gray-300'
                }`}
                id="quiz-next-btn"
              >
                {questionNum === totalQuestions ? 'FINISH QUIZ' : 'NEXT QUESTION'}
              </motion.button>
            </div>
          </>
        ) : (
          /* High-integrity star results billboard cards */
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-scale-up" id="quiz-finished-billboard">
            <h3 className="text-3xl font-black text-[#4D96FF] font-display">
              Quiz Completed!
            </h3>

            {/* Stars rendering */}
            <div className="flex justify-center gap-2 my-6">
              {(() => {
                const awardCount = score >= 5 ? 3 : score >= 3 ? 2 : score >= 1 ? 1 : 0;
                return Array.from({ length: 3 }).map((_, idx) => {
                  const filled = idx < awardCount;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: idx * 0.2, type: 'spring' }}
                    >
                      <Star
                        className={`w-14 h-14 ${
                          filled ? 'fill-[#FFD93D] stroke-[#FF9F43] text-[#FFD93D]' : 'text-gray-200 fill-gray-100'
                        }`}
                      />
                    </motion.div>
                  );
                });
              })()}
            </div>

            <div className="text-2xl font-black font-display text-[#4A4A4A]">
              Score: {score} / {totalQuestions} Stars
            </div>
            
            <p className="text-xs font-bold text-gray-400 mt-2 uppercase tracking-widest px-4 leading-normal">
              {score >= 4 ? 'Fantastic Job, tiny scholar! 🏆' : 'Super Try! Keep learning ABCs! 👍'}
            </p>

            <div className="flex flex-col gap-3 w-full mt-10">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={restartQuiz}
                className="w-full py-4 bg-[#6BCB77] text-white font-black font-display rounded-2xl shadow-lg border-b-8 border-[#4DA358] flex items-center justify-center gap-2 text-lg active:translate-y-[2px] active:border-b-4"
                id="quiz-retry-btn"
              >
                <RotateCcw className="w-5 h-5" />
                <span>PLAY AGAIN ⭐</span>
              </motion.button>

              <button
                onClick={onBack}
                id="quiz-home-back-btn"
                className="w-full py-3 bg-white hover:bg-gray-50 text-gray-500 font-bold rounded-2xl border-2 border-gray-100 tracking-wider font-sans text-xs uppercase"
              >
                BACK TO HOME
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* Internal layout helper */
const CardLayout: React.FC<{ item: LetterItem | null; children: React.ReactNode }> = ({ item, children }) => {
  return (
    <div
      className="flex-grow flex flex-col items-center justify-center rounded-[32px] border-4 border-[#F3F4F6] bg-white my-4 p-6 shadow-md flex-shrink-0 relative overflow-hidden"
    >
      {children}
    </div>
  );
};
