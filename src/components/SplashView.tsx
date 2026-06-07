/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { LetterIllustration } from './LetterIllustration';

interface SplashViewProps {
  onComplete: () => void;
}

export const SplashView: React.FC<SplashViewProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2800); // 2.8 seconds transition
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center bg-[#FFFBEB] p-6 relative font-sans text-[#4A4A4A]"
      id="splash-view-container"
    >
      <div className="flex flex-col items-center justify-center gap-6">
        {/* Playful looping scale mascot card */}
        <motion.div
          animate={{ scale: [0.95, 1.05, 0.95], rotate: [0, 2, -2, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-36 h-36 bg-white rounded-full flex items-center justify-center p-4 shadow-xl border-4 border-[#F3F4F6]"
          id="splash-mascot"
        >
          <LetterIllustration letter="A" size={100} />
        </motion.div>

        <div className="text-center flex flex-col gap-2">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl font-black tracking-tight font-display text-[#4A4A4A] leading-tight"
            id="splash-title"
          >
            ABC Kids<br /><span className="text-[#FF6B6B]">Learning</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-xs font-bold text-[#FF9F43] font-sans uppercase tracking-widest"
            id="splash-tagline"
          >
            Learn, Play &amp; Practice
          </motion.p>
        </div>
      </div>

      {/* Bypass click helper for fast UX */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onComplete}
        className="absolute bottom-10 px-6 py-3 bg-[#FF9F43] border-b-4 border-[#D8812F] text-white font-black rounded-2xl shadow-lg text-xs tracking-wider uppercase active:translate-y-[2px] active:border-b-2"
        id="splash-bypass-btn"
      >
        PLAY NOW ➔
      </motion.button>
    </div>
  );
};
