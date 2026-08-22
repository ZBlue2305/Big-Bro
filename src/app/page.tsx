'use client';

import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { RepairStage } from '../types';
import { Header } from '../components/Header';
import { BackgroundGrid } from '../components/BackgroundGrid';
import { TechnicalBadges } from '../components/TechnicalBadges';
import { HeroSection } from '../components/HeroSection';
import { DiagnosticPanel } from '../components/DiagnosticPanel';
import { EngineeringReport } from '../components/EngineeringReport';
import { ApologyLetter } from '../components/ApologyLetter';
import { FinalStatus } from '../components/FinalStatus';
import { SynchronizationModal } from '../components/SynchronizationModal';
import { SecretNoteModal } from '../components/SecretNoteModal';
import { audioEngine } from '../utils/audio';
import { Terminal, ShieldCheck } from 'lucide-react';

export default function Home() {
  const [currentStage, setCurrentStage] = useState<RepairStage>('landing');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isSecretNoteOpen, setIsSecretNoteOpen] = useState<boolean>(false);

  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    audioEngine.setMuted(nextMute);
  };

  const handleReset = () => {
    setCurrentStage('landing');
  };

  return (
    <div className="min-h-screen bg-[#090B0E] text-slate-100 relative flex flex-col justify-between overflow-x-hidden">
      {/* Background Engineering Blueprint & CAD Grid overlay */}
      <BackgroundGrid />

      {/* Top Header Bar */}
      <Header
        currentStage={currentStage}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onOpenSecretNote={() => setIsSecretNoteOpen(true)}
      />

      {/* Main Interactive Stage Container */}
      <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-4 py-6">
        <AnimatePresence mode="wait">
          {currentStage === 'landing' && (
            <HeroSection
              key="landing"
              onInitiateRepair={() => setCurrentStage('diagnostics')}
            />
          )}

          {currentStage === 'diagnostics' && (
            <DiagnosticPanel
              key="diagnostics"
              onCompleteDiagnostics={() => setCurrentStage('report')}
            />
          )}

          {currentStage === 'report' && (
            <EngineeringReport
              key="report"
              onProceedToLetter={() => setCurrentStage('letter')}
            />
          )}

          {currentStage === 'letter' && (
            <ApologyLetter
              key="letter"
              onProceedToFinal={() => setCurrentStage('final')}
            />
          )}

          {(currentStage === 'final' || currentStage === 'synchronized') && (
            <FinalStatus
              key="final"
              onAcceptApology={() => setCurrentStage('synchronized')}
            />
          )}
        </AnimatePresence>

        {/* Technical Badges and Specs Grid (Visible on landing and report) */}
        {(currentStage === 'landing' || currentStage === 'report') && (
          <div className="w-full max-w-4xl px-4 mt-8 mb-4">
            <TechnicalBadges />
          </div>
        )}
      </main>

      {/* Footer & Secret Note Button */}
      <footer className="relative z-20 w-full border-t border-slate-800/80 glass-panel py-4 px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-tech text-slate-500">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-amber-500/70" />
          <span>BROTHERHOOD REPAIR SYSTEM // MODEL BRO-001</span>
        </div>

        <button
          onClick={() => {
            audioEngine.playClick();
            setIsSecretNoteOpen(true);
          }}
          onMouseEnter={() => audioEngine.playHover()}
          className="px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-amber-400 transition-colors flex items-center space-x-2 cursor-pointer"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>[ ENGINEER&apos;S NOTE ]</span>
        </button>

        <span className="text-[10px] text-slate-600">
          ENGINEERED WITH SINCERITY & RESPECT
        </span>
      </footer>

      {/* Fullscreen Synchronization Modal (Stage 6) */}
      <SynchronizationModal
        isOpen={currentStage === 'synchronized'}
        onReset={handleReset}
      />

      {/* Engineer's Note Secret Modal (Stage 7) */}
      <SecretNoteModal
        isOpen={isSecretNoteOpen}
        onClose={() => setIsSecretNoteOpen(false)}
      />
    </div>
  );
}
