/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Phone, FileCode, CheckCircle, Smartphone, Download, Star } from 'lucide-react';
import { AndroidSimulator } from './components/AndroidSimulator';
import { AndroidCodeExporter } from './components/AndroidCodeExporter';
import { AppSettings } from './types';

export default function App() {
  const [settings, setSettings] = useState<AppSettings>({
    soundEnabled: true,
    ttsEnabled: true,
    unlockedLettersCount: 26,
    highScore: 0
  });

  const [activeTab, setActiveTab] = useState<'simulator' | 'code'>('simulator');

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#4A4A4A] flex flex-col font-sans transition-colors duration-300" id="app-root">
      {/* Top Professional Header Navigation */}
      <header className="border-b-4 border-[#F3F4F6] bg-white sticky top-0 z-50 px-6 py-4 flex items-center justify-between" id="app-header">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#FF6B6B] rounded-2xl flex items-center justify-center shadow-lg transform -rotate-3 border-2 border-[#4A4A4A]/10">
            <span className="text-white text-2xl font-black font-display leading-none">A</span>
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight font-sans text-[#4A4A4A]">ABC Kids <span className="text-[#FF6B6B]">Learning</span></h1>
            <p className="text-[10px] text-gray-400 font-bold tracking-wide uppercase mt-0.5">Native Android Kotlin + Jetpack Compose Sandbox</p>
          </div>
        </div>

        {/* Tab Controls for viewport toggle on mobile */}
        <div className="flex items-center bg-[#F3F4F6] p-1.5 rounded-2xl border-2 border-slate-200/50 shadow-sm animate-fade-in" id="header-tab-controls">
          <button
            onClick={() => setActiveTab('simulator')}
            id="tab-btn-simulator"
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-150 ${
              activeTab === 'simulator'
                ? 'bg-[#4D96FF] text-white shadow-md border-b-4 border-[#357AE8]'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Interactive Phone</span>
          </button>

          <button
            onClick={() => setActiveTab('code')}
            id="tab-btn-code"
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-150 ${
              activeTab === 'code'
                ? 'bg-[#FF9F43] text-white shadow-md border-b-4 border-[#D8812F]'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <FileCode className="w-4 h-4" />
            <span>Explore Jetpack Compose</span>
          </button>
        </div>
      </header>

      {/* Main Interactive Workspace Area */}
      <main className="flex-grow p-6 md:p-8 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="app-main">
        {/* Left Side: Mobile Simulated Viewport */}
        <section
          className={`lg:col-span-5 xl:col-span-4 flex flex-col items-center justify-center ${
            activeTab === 'simulator' ? 'block' : 'hidden lg:flex'
          }`}
          id="simulator-section-pane"
        >
          <div className="w-full flex flex-col gap-4">
            <AndroidSimulator settings={settings} setSettings={setSettings} />
            <p className="text-slate-500 text-center font-bold text-xs uppercase tracking-widest leading-relaxed">
              💡 Tip: Click speakers to trigger text-to-speech sound cues!
            </p>
          </div>
        </section>

        {/* Right Side: Android Code Explorer & Parent protection checklist */}
        <section
          className={`lg:col-span-7 xl:col-span-8 flex flex-col gap-6 ${
            activeTab === 'code' ? 'block' : 'hidden lg:flex'
          }`}
          id="code-view-section-pane"
        >
          {/* Welcome Dashboard Deck Card */}
          <div className="bg-[#4D96FF] rounded-[40px] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between shadow-xl relative overflow-hidden text-white border-4 border-white" id="welcome-dashboard">
            <div className="relative z-10 max-w-xl">
              <p className="text-[#E0F2FE] font-bold uppercase tracking-widest text-[11px]">Playful Educational Sandbox</p>
              <h2 className="text-3xl font-black font-display tracking-wide mt-2 mb-3">
                Playful Preschool Learning Prototype
              </h2>
              <p className="text-sm text-[#E0F2FE] leading-relaxed font-semibold">
                An interactive simulated tablet featuring letter pronunciation, matching challenges, gold-star rewards, and automatic generation of professional Jetpack Compose Android source files.
              </p>
            </div>

            {/* Simulated Record panel inside the dashboard */}
            <div className="relative z-10 bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/20 flex items-center gap-3 flex-shrink-0 shadow-inner" id="quiz-statistics">
              <div className="p-2.5 bg-white rounded-2xl shadow-sm">
                <Star className="w-6 h-6 fill-[#FFD93D] stroke-[#FF9F43] text-[#FFD93D]" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-[#E0F2FE] uppercase tracking-wider">Your Stars Score</div>
                <div className="text-2xl font-black text-[#FFD93D] font-display leading-none mt-0.5">{settings.highScore} / 5 Peak</div>
              </div>
            </div>
            
            {/* Playful background bubble elements like the Design HTML */}
            <div className="w-48 h-48 bg-white/10 rounded-full absolute -right-10 -bottom-10 blur-2xl pointer-events-none"></div>
            <div className="w-24 h-24 bg-white/20 rounded-full absolute top-10 right-20 pointer-events-none"></div>
          </div>

          {/* Android Code Explorer */}
          <div className="flex-1 min-h-0 flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Kotlin Codebases Explorer</span>
              <span className="text-xs text-[#6BCB77] font-bold uppercase tracking-wide flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-[#6BCB77]" />
                <span>Ready for Android Studio</span>
              </span>
            </div>
            
            <div className="flex-1 min-h-[460px] bg-white rounded-[32px] p-2 border-4 border-[#F3F4F6] shadow-lg overflow-hidden">
              <AndroidCodeExporter />
            </div>
          </div>

          {/* Parents protective check list details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="parents-protect-checklists">
            <div className="bg-[#6BCB77] rounded-[32px] p-5 flex items-start gap-4 shadow-lg border-b-8 border-[#4DA358] text-white transition-all hover:-translate-y-0.5">
              <div className="p-2.5 bg-white/20 rounded-2xl flex-shrink-0">
                <CheckCircle className="text-white w-6 h-6" />
              </div>
              <div>
                <h4 className="font-black text-lg uppercase tracking-wide">100% Kids Protection Sandbox</h4>
                <p className="text-xs text-white/90 leading-relaxed font-semibold mt-1">
                  Secure local sandbox with absolutely zero tracking scripts, cookies, external payment models, web overlays, or telemetry portals.
                </p>
              </div>
            </div>

            <div className="bg-[#FF9F43] rounded-[32px] p-5 flex items-start gap-4 shadow-lg border-b-8 border-[#D8812F] text-white transition-all hover:-translate-y-0.5">
              <div className="p-2.5 bg-white/20 rounded-2xl flex-shrink-0">
                <CheckCircle className="text-white w-6 h-6" />
              </div>
              <div>
                <h4 className="font-black text-lg uppercase tracking-wide">Lightweight Code Vectors</h4>
                <p className="text-xs text-white/90 leading-relaxed font-semibold mt-1">
                  All letter decorations and visual props are rendered using clean standard vector curves within native Kotlin Jetpack Compose code.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Branding credits */}
      <footer className="px-8 py-5 bg-white border-t-4 border-[#F3F4F6] flex flex-wrap justify-center gap-8 text-[#9CA3AF] font-bold uppercase tracking-wider text-xs" id="app-footer">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#4D96FF] rounded-full"></div>
          <span>Sound Enabled</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#6BCB77] rounded-full"></div>
          <span>Voice Synthesis (TTS)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#FFD93D] rounded-full"></div>
          <span>Safe Applet Active</span>
        </div>
      </footer>
    </div>
  );
}
