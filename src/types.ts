/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LetterItem {
  letter: string; // Uppercase (e.g. "A")
  lowercase: string; // Lowercase (e.g. "a")
  word: string; // Example word (e.g. "Apple")
  description: string; // Quick description
  color: string; // HEX color or Tailwind gradient for child-friendly visual
}

export type SimulatedScreen = 
  | 'Splash'
  | 'Home'
  | 'Learn'
  | 'Detail'
  | 'Practice'
  | 'Quiz'
  | 'Settings';

export interface AppSettings {
  soundEnabled: boolean;
  ttsEnabled: boolean;
  unlockedLettersCount: number;
  highScore: number;
}
