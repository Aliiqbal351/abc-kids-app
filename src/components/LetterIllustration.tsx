/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LetterIllustrationProps {
  letter: string;
  className?: string;
  size?: number;
}

export const LetterIllustration: React.FC<LetterIllustrationProps> = ({
  letter,
  className = '',
  size = 140
}) => {
  const upper = letter.toUpperCase();

  const renderSvg = () => {
    switch (upper) {
      case 'A': // Apple
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            <circle cx="50" cy="56" r="32" fill="#EF4444" />
            <path d="M42,24 C45,16 55,20 50,30" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M50,28 C55,20 68,24 62,32 Z" fill="#22C55E" />
            <ellipse cx="66" cy="46" rx="3" ry="8" fill="#FCA5A5" transform="rotate(-15 66 46)" />
          </svg>
        );
      case 'B': // Ball
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            <circle cx="50" cy="50" r="38" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2" />
            <path d="M12,50 Q50,15 88,50" fill="none" stroke="#FBBF24" strokeWidth="8" />
            <path d="M12,50 Q50,85 88,50" fill="none" stroke="#EF4444" strokeWidth="8" />
            <circle cx="50" cy="50" r="10" fill="#FFFFFF" />
          </svg>
        );
      case 'C': // Cat
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Ears */}
            <polygon points="25,25 40,45 20,48" fill="#F59E0B" />
            <polygon points="75,25 60,45 80,48" fill="#F59E0B" />
            <polygon points="28,30 38,44 24,46" fill="#FCA5A5" />
            <polygon points="72,30 62,44 76,46" fill="#FCA5A5" />
            {/* Head */}
            <circle cx="50" cy="55" r="30" fill="#FBBF24" />
            {/* Eyes */}
            <circle cx="38" cy="50" r="4" fill="#1F2937" />
            <circle cx="62" cy="50" r="4" fill="#1F2937" />
            <circle cx="39" cy="48" r="1.5" fill="#FFFFFF" />
            <circle cx="63" cy="48" r="1.5" fill="#FFFFFF" />
            {/* Nose & Mouth */}
            <polygon points="50,58 46,55 54,55" fill="#EC4899" />
            <path d="M47,62 Q50,65 50,62 Q50,65 53,62" stroke="#1F2937" strokeWidth="2" fill="none" strokeLinecap="round" />
            {/* Whiskers */}
            <line x1="15" y1="56" x2="32" y2="58" stroke="#D1D5DB" strokeWidth="2" />
            <line x1="15" y1="64" x2="32" y2="62" stroke="#D1D5DB" strokeWidth="2" />
            <line x1="85" y1="56" x2="68" y2="58" stroke="#D1D5DB" strokeWidth="2" />
            <line x1="85" y1="64" x2="68" y2="62" stroke="#D1D5DB" strokeWidth="2" />
          </svg>
        );
      case 'D': // Dog
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Ears */}
            <ellipse cx="20" cy="50" rx="9" ry="20" fill="#78350F" transform="rotate(15 20 50)" />
            <ellipse cx="80" cy="50" rx="9" ry="20" fill="#78350F" transform="rotate(-15 80 50)" />
            {/* Head */}
            <circle cx="50" cy="52" r="26" fill="#D97706" />
            {/* Eyes */}
            <circle cx="40" cy="45" r="4" fill="#1F2937" />
            <circle cx="60" cy="45" r="4" fill="#1F2937" />
            <circle cx="41" cy="43" r="1.5" fill="#FFFFFF" />
            <circle cx="61" cy="43" r="1.5" fill="#FFFFFF" />
            {/* Snout & Tongue */}
            <ellipse cx="50" cy="56" rx="10" ry="7" fill="#FBBF24" />
            <ellipse cx="50" cy="54" rx="4" ry="2.5" fill="#1F2937" />
            <path d="M50,56 C50,63 56,63 50,66" fill="#EF4444" />
          </svg>
        );
      case 'E': // Elephant
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Ears */}
            <ellipse cx="28" cy="48" rx="20" ry="24" fill="#9CA3AF" />
            <ellipse cx="72" cy="48" rx="20" ry="24" fill="#9CA3AF" />
            <ellipse cx="28" cy="48" rx="14" ry="18" fill="#F9A8D4" />
            <ellipse cx="72" cy="48" rx="14" ry="18" fill="#F9A8D4" />
            {/* Body/Head */}
            <circle cx="50" cy="54" r="24" fill="#D1D5DB" />
            {/* Eyes */}
            <circle cx="42" cy="48" r="3" fill="#1F2937" />
            <circle cx="58" cy="48" r="3" fill="#1F2937" />
            {/* Trunk */}
            <path d="M50,58 Q50,78 64,74 Q64,68 58,68" stroke="#D1D5DB" strokeWidth="8" strokeLinecap="round" fill="none" />
          </svg>
        );
      case 'F': // Fish
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Tail */}
            <polygon points="75,50 92,30 86,50 92,70" fill="#FF8A00" />
            {/* Body */}
            <ellipse cx="46" cy="50" rx="30" ry="20" fill="#06B6D4" />
            {/* Fin */}
            <path d="M42,32 C46,20 54,26 50,34" fill="#FF8A00" />
            <path d="M42,68 C46,80 54,74 50,66" fill="#FF8A00" />
            {/* Eye */}
            <circle cx="28" cy="46" r="3.5" fill="#FFFFFF" />
            <circle cx="27" cy="46" r="1.5" fill="#1F2937" />
            {/* Mouth */}
            <path d="M18,52 Q23,54 19,56" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Bubbles */}
            <circle cx="16" cy="30" r="3" fill="none" stroke="#22D3EE" strokeWidth="1.5" opacity="0.7" />
            <circle cx="22" cy="20" r="1.5" fill="none" stroke="#22D3EE" strokeWidth="1" opacity="0.6" />
          </svg>
        );
      case 'G': // Grapes
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Vine Stem */}
            <path d="M50,15 C45,10 40,25 50,28" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M50,25 C62,15 70,22 60,30" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Grapes Grid */}
            <circle cx="40" cy="35" r="10" fill="#A855F7" />
            <circle cx="60" cy="35" r="10" fill="#A855F7" />
            <circle cx="50" cy="43" r="10" fill="#9333EA" />
            <circle cx="32" cy="48" r="10" fill="#8B5CF6" />
            <circle cx="68" cy="48" r="10" fill="#8B5CF6" />
            <circle cx="50" cy="58" r="10" fill="#7C3AED" />
            <circle cx="41" cy="65" r="10" fill="#A855F7" />
            <circle cx="59" cy="65" r="10" fill="#A855F7" />
            <circle cx="50" cy="76" r="10" fill="#9333EA" />
          </svg>
        );
      case 'H': // House
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Chimney */}
            <rect x="64" y="24" width="10" height="20" fill="#9CA3AF" />
            <path d="M69,18 Q72,12 80,14" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
            {/* Walls */}
            <rect x="25" y="44" width="50" height="38" fill="#F43F5E" rx="3" />
            {/* Roof */}
            <polygon points="20,44 50,18 80,44" fill="#D97706" />
            {/* Door */}
            <rect x="42" y="58" width="16" height="24" fill="#059669" rx="2" />
            <circle cx="46" cy="70" r="1.5" fill="#FBBF24" />
            {/* Window */}
            <rect x="30" y="52" width="10" height="10" fill="#6EE7B7" rx="1" />
            <rect x="60" y="52" width="10" height="10" fill="#6EE7B7" rx="1" />
          </svg>
        );
      case 'I': // Ice cream
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Cone */}
            <polygon points="50,90 32,55 68,55" fill="#D97706" />
            <line x1="38" y1="65" x2="62" y2="65" stroke="#B45309" strokeWidth="1.5" />
            <line x1="44" y1="75" x2="56" y2="75" stroke="#B45309" strokeWidth="1.5" />
            {/* Scoop */}
            <circle cx="50" cy="44" r="20" fill="#EC4899" />
            <circle cx="40" cy="48" r="8" fill="#EC4899" />
            <circle cx="60" cy="48" r="8" fill="#EC4899" />
            {/* Cherry */}
            <circle cx="50" cy="22" r="5" fill="#EF4444" />
            <path d="M50,18 Q55,8 64,12" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" fill="none" />
          </svg>
        );
      case 'J': // Juice
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Glass */}
            <polygon points="34,25 40,82 60,82 66,25" fill="#E2E8F0" opacity="0.6" stroke="#94A3B8" strokeWidth="2" />
            {/* Liquid */}
            <polygon points="36,44 41,80 59,80 64,44" fill="#F97316" />
            {/* Straw */}
            <line x1="45" y1="12" x2="55" y2="70" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
            <line x1="45" y1="12" x2="36" y2="10" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
            {/* Orange Lemon Slice */}
            <path d="M24,28 Q34,20 40,32 Z" fill="#FBBF24" />
          </svg>
        );
      case 'K': // Kite
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Tail */}
            <path d="M50,75 Q40,85 55,95" stroke="#475569" strokeWidth="2" strokeLinecap="round" fill="none" />
            <polygon points="42,82 46,84 43,86" fill="#F43F5E" />
            <polygon points="50,90 54,88 52,92" fill="#3B82F6" />
            {/* Kite Frame */}
            <polygon points="50,15 76,45 50,75 24,45" fill="#14B8A6" />
            <polygon points="50,15 50,45 24,45" fill="#0EA5E9" />
            <polygon points="50,45 76,45 50,75" fill="#F59E0B" />
            {/* Crossbars */}
            <line x1="24" y1="45" x2="76" y2="45" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
            <line x1="50" y1="15" x2="50" y2="75" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
          </svg>
        );
      case 'L': // Lion
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Mane */}
            <path d="M50,12 C60,12 65,18 73,23 C81,28 88,38 88,48 C88,58 84,68 76,74 C68,80 58,84 50,84 C42,84 32,80 24,74 C16,68 12,58 12,48 C12,38 19,28 27,23 C35,18 40,12 50,12" fill="#F59E0B" />
            {/* Head */}
            <circle cx="50" cy="50" r="26" fill="#FCD34D" />
            {/* Ears */}
            <circle cx="32" cy="30" r="8" fill="#F59E0B" />
            <circle cx="68" cy="30" r="8" fill="#F59E0B" />
            <circle cx="32" cy="30" r="5" fill="#F9A8D4" />
            <circle cx="68" cy="30" r="5" fill="#F9A8D4" />
            {/* Eyes */}
            <circle cx="41" cy="45" r="3.5" fill="#1F2937" />
            <circle cx="59" cy="45" r="3.5" fill="#1F2937" />
            {/* Snout */}
            <ellipse cx="50" cy="56" rx="8" ry="5" fill="#FFFFFF" />
            <polygon points="50,55 46,52 54,52" fill="#1F2937" />
            <path d="M47,59 Q50,61 53,59" stroke="#1F2937" strokeWidth="1.5" fill="none" />
          </svg>
        );
      case 'M': // Mango
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Leaf */}
            <path d="M50,22 Q58,10 44,8 Q42,16 50,22 Z" fill="#16A34A" />
            {/* Mango Fruit */}
            <path d="M50,22 C62,24 74,38 72,56 C70,72 58,84 46,80 C36,76 28,64 32,48 C36,32 44,21 50,22 Z" fill="#EAB308" />
            {/* Saffron side shading */}
            <path d="M50,22 C58,23 70,35 68,52 C66,66 56,76 48,78" fill="none" stroke="#F97316" strokeWidth="4" opacity="0.4" strokeLinecap="round" />
          </svg>
        );
      case 'N': // Nest
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Eggs */}
            <ellipse cx="42" cy="46" rx="8" ry="11" fill="#93C5FD" transform="rotate(-15 42 46)" />
            <ellipse cx="58" cy="46" rx="8" ry="11" fill="#93C5FD" transform="rotate(15 58 46)" />
            <ellipse cx="50" cy="52" rx="7" ry="10" fill="#60A5FA" />
            {/* Twig Nest */}
            <path d="M20,50 Q50,75 80,50 Q85,65 75,76 Q50,85 25,76 Q15,65 20,50" fill="#854D0E" />
            {/* Nest layers */}
            <path d="M12,50 Q50,65 88,50" stroke="#713F12" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M15,55 Q50,72 85,55" stroke="#A16207" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
        );
      case 'O': // Orange
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            <circle cx="50" cy="55" r="32" fill="#EA580C" />
            {/* Leaf */}
            <path d="M50,23 C50,15 42,12 40,15 Z" fill="#15803D" />
            <line x1="50" y1="23" x2="45" y2="18" stroke="#713F12" strokeWidth="2.5" />
            {/* Texture */}
            <circle cx="36" cy="48" r="1" fill="#F97316" />
            <circle cx="42" cy="64" r="1.5" fill="#F97316" />
            <circle cx="64" cy="50" r="1" fill="#F97316" />
            <circle cx="54" cy="68" r="1" fill="#F97316" />
          </svg>
        );
      case 'P': // Parrot
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Body */}
            <ellipse cx="50" cy="54" rx="20" ry="28" fill="#22C55E" />
            {/* Wing */}
            <ellipse cx="40" cy="58" rx="8" ry="16" fill="#FCD34D" transform="rotate(-15 40 58)" />
            {/* Cheek */}
            <circle cx="60" cy="38" r="6" fill="#EF4444" />
            {/* Eye */}
            <circle cx="54" cy="32" r="3" fill="#1F2937" />
            <circle cx="55" cy="31" r="1" fill="#FFFFFF" />
            {/* Beak */}
            <path d="M64,30 Q74,32 68,44 Q62,38 64,30" fill="#EAB308" />
            {/* Tail feathers */}
            <polygon points="46,80 50,96 54,80" fill="#EF4444" />
          </svg>
        );
      case 'Q': // Queen
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Hair/Head placeholder */}
            <circle cx="50" cy="62" r="20" fill="#FCD34D" />
            <path d="M35,62 Q50,45 65,62 Z" fill="#8B5CF6" />
            {/* Crown */}
            <polygon points="26,45 36,25 50,38 64,25 74,45" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
            {/* Jewels */}
            <circle cx="36" cy="25" r="3" fill="#EF4444" />
            <circle cx="50" cy="38" r="3" fill="#3B82F6" />
            <circle cx="64" cy="25" r="3" fill="#10B981" />
            <ellipse cx="50" cy="44" rx="10" ry="2" fill="#EAB308" />
          </svg>
        );
      case 'R': // Rabbit
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Long Ears */}
            <ellipse cx="38" cy="26" rx="7" ry="20" fill="#E4E4E7" transform="rotate(-10 38 26)" />
            <ellipse cx="62" cy="26" rx="7" ry="20" fill="#E4E4E7" transform="rotate(10 62 26)" />
            <ellipse cx="38" cy="26" rx="4" ry="14" fill="#F9A8D4" transform="rotate(-10 38 26)" />
            <ellipse cx="62" cy="26" rx="4" ry="14" fill="#F9A8D4" transform="rotate(10 62 26)" />
            {/* Head */}
            <circle cx="50" cy="56" r="24" fill="#F4F4F5" />
            {/* Eyes */}
            <circle cx="41" cy="50" r="3" fill="#27272A" />
            <circle cx="59" cy="50" r="3" fill="#27272A" />
            {/* Snout */}
            <polygon points="50,58 47,55 53,55" fill="#F43F5E" />
            <circle cx="46" cy="62" r="3.5" fill="#E4E4E7" />
            <circle cx="54" cy="62" r="3.5" fill="#E4E4E7" />
          </svg>
        );
      case 'S': // Sun
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Rays */}
            <line x1="50" y1="12" x2="50" y2="2" stroke="#EAB308" strokeWidth="5" strokeLinecap="round" />
            <line x1="50" y1="88" x2="50" y2="98" stroke="#EAB308" strokeWidth="5" strokeLinecap="round" />
            <line x1="12" y1="50" x2="2" y2="50" stroke="#EAB308" strokeWidth="5" strokeLinecap="round" />
            <line x1="88" y1="50" x2="98" y2="50" stroke="#EAB308" strokeWidth="5" strokeLinecap="round" />
            <line x1="23" y1="23" x2="16" y2="16" stroke="#EAB308" strokeWidth="4" strokeLinecap="round" />
            <line x1="77" y1="77" x2="84" y2="84" stroke="#EAB308" strokeWidth="4" strokeLinecap="round" />
            <line x1="23" y1="77" x2="16" y2="84" stroke="#EAB308" strokeWidth="4" strokeLinecap="round" />
            <line x1="77" y1="23" x2="84" y2="16" stroke="#EAB308" strokeWidth="4" strokeLinecap="round" />
            {/* Main Circle */}
            <circle cx="50" cy="50" r="26" fill="#FBBF24" stroke="#F59E0B" strokeWidth="1.5" />
            {/* Smile */}
            <circle cx="41" cy="45" r="3" fill="#1F2937" />
            <circle cx="59" cy="45" r="3" fill="#1F2937" />
            <path d="M42,56 Q50,66 58,56" stroke="#1F2937" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
        );
      case 'T': // Tiger
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Ears */}
            <circle cx="30" cy="30" r="9" fill="#EA580C" />
            <circle cx="70" cy="30" r="9" fill="#EA580C" />
            <circle cx="30" cy="30" r="5" fill="#F472B6" />
            <circle cx="70" cy="30" r="5" fill="#F472B6" />
            {/* Head */}
            <circle cx="50" cy="54" r="26" fill="#F97316" />
            {/* Eye Plates */}
            <ellipse cx="41" cy="48" rx="3.5" ry="3.5" fill="#1F2937" />
            <ellipse cx="59" cy="48" rx="3.5" ry="3.5" fill="#1F2937" />
            {/* Stripes */}
            <polygon points="18,48 30,50 24,54" fill="#1F2937" />
            <polygon points="82,48 70,50 76,54" fill="#1F2937" />
            <polygon points="46,28 54,28 50,38" fill="#1F2937" />
            {/* Muzzle */}
            <ellipse cx="50" cy="59" rx="7" ry="4" fill="#FFFFFF" />
            <polygon points="50,58 47,55 53,55" fill="#1F2937" />
          </svg>
        );
      case 'U': // Umbrella
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Handle shaft */}
            <line x1="50" y1="42" x2="50" y2="76" stroke="#475569" strokeWidth="4" />
            {/* Curved hook */}
            <path d="M50,76 A6,6 0 0,1 60,80" stroke="#475569" strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* Canopy */}
            <path d="M16,46 C16,20 84,20 84,46 Q50,46 50,46" fill="#0EA5E9" />
            <path d="M16,46 Q33,40 50,46" fill="#F43F5E" />
            <path d="M50,46 Q67,40 84,46" fill="#EAB308" />
            {/* Tips and top peg */}
            <circle cx="50" cy="18" r="3" fill="#D1D5DB" />
          </svg>
        );
      case 'V': // Van
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Wheels */}
            <circle cx="34" cy="74" r="9" fill="#1F2937" />
            <circle cx="66" cy="74" r="9" fill="#1F2937" />
            <circle cx="34" cy="74" r="4" fill="#E2E8F0" />
            <circle cx="66" cy="74" r="4" fill="#E2E8F0" />
            {/* Chassis */}
            <path d="M22,66 L22,42 Q22,34 30,34 L64,34 Q78,34 78,52 L78,66 Z" fill="#3B82F6" />
            {/* Windows */}
            <path d="M30,38 L48,38 L48,50 L26,50 Q26,42 30,38" fill="#93C5FD" />
            <rect x="54" y="38" width="18" height="12" fill="#93C5FD" rx="1" />
          </svg>
        );
      case 'W': // Watch
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Straps */}
            <rect x="42" y="10" width="16" height="80" fill="#EC4899" rx="4" />
            {/* Outer dial */}
            <circle cx="50" cy="50" r="26" fill="#F472B6" />
            <circle cx="50" cy="50" r="21" fill="#FFFFFF" />
            {/* Clock hands */}
            <line x1="50" y1="50" x2="50" y2="38" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
            <line x1="50" y1="50" x2="62" y2="50" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="50" cy="50" r="2.5" fill="#EAB308" />
          </svg>
        );
      case 'X': // Xylophone
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Frame Bars (Wooden diagonals) */}
            <line x1="22" y1="20" x2="34" y2="80" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            <line x1="78" y1="20" x2="66" y2="80" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            {/* Key Plates */}
            <rect x="14" y="24" width="72" height="8" fill="#EF4444" rx="2" />
            <rect x="18" y="36" width="64" height="8" fill="#F97316" rx="2" />
            <rect x="22" y="48" width="56" height="8" fill="#EAB308" rx="2" />
            <rect x="26" y="60" width="48" height="8" fill="#22C55E" rx="2" />
            <rect x="30" y="72" width="40" height="8" fill="#3B82F6" rx="2" />
            {/* Little screws */}
            <circle cx="26" cy="28" r="1.5" fill="#FFFFFF" />
            <circle cx="74" cy="28" r="1.5" fill="#FFFFFF" />
            <circle cx="38" cy="76" r="1.5" fill="#FFFFFF" />
            <circle cx="62" cy="76" r="1.5" fill="#FFFFFF" />
          </svg>
        );
      case 'Y': // YoYo
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* String */}
            <polyline points="50,14 50,44" fill="none" stroke="#D1D5DB" strokeWidth="2.5" strokeDasharray="3,3" />
            {/* Circular Plates */}
            <ellipse cx="43" cy="54" rx="14" ry="24" fill="#EF4444" />
            <ellipse cx="57" cy="54" rx="14" ry="24" fill="#EF4444" />
            {/* Inner loop hub */}
            <rect x="42" y="46" width="16" height="16" fill="#D1D5DB" />
            <circle cx="43" cy="54" r="6" fill="#FEE2E2" />
            <circle cx="57" cy="54" r="6" fill="#FEE2E2" />
          </svg>
        );
      case 'Z': // Zebra
        return (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            {/* Head */}
            <ellipse cx="50" cy="52" rx="24" ry="20" fill="#F3F4F6" stroke="#9CA3AF" strokeWidth="1" />
            {/* Mouth */}
            <ellipse cx="36" cy="56" rx="11" ry="8" fill="#E5E7EB" />
            <circle cx="34" cy="54" r="1.5" fill="#4B5563" />
            {/* Eye */}
            <circle cx="56" cy="46" r="3.5" fill="#1F2937" />
            <circle cx="57.5" cy="44.5" r="1" fill="#FFFFFF" />
            {/* Mane & Ears */}
            <polygon points="56,33 66,21 68,34" fill="#1F2937" />
            {/* Stripes */}
            <path d="M48,34 L44,44 L50,42 Z" fill="#1F2937" />
            <path d="M58,36 L54,46 L60,43 Z" fill="#1F2937" />
            <path d="M40,46 C41,48 42,52 38,55" fill="none" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
            <path d="M50,62 Q48,68 52,70" fill="none" stroke="#1F2937" strokeWidth="3" />
          </svg>
        );
      default:
        return (
          <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-gray-400">
            {letter}
          </div>
        );
    }
  };

  return (
    <div
      style={{ width: size, height: size }}
      className={`flex items-center justify-center select-none ${className}`}
      id={`illustration-${letter}`}
    >
      {renderSvg()}
    </div>
  );
};
