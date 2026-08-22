'use client';

import React from 'react';
import { Volume2, VolumeX, Wrench, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { RepairStage } from '../types';
import { audioEngine } from '../utils/audio';

interface HeaderProps {
  currentStage: RepairStage;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenSecretNote?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentStage,
  isMuted,
  onToggleMute,
  onOpenSecretNote,
}) => {
  const getStageNumber = (): number => {
    switch (currentStage) {
      case 'landing': return 1;
      case 'diagnostics': return 2;
      case 'report': return 3;
      case 'letter': return 4;
      case 'final': return 5;
      case 'synchronized': return 5;
      default: return 1;
    }
  };

  const handleMuteClick = () => {
    audioEngine.playClick();
    onToggleMute();
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 md:px-8 py-3.5 flex items-center justify-between">
      {/* Left: Engineering Identity & Model Tag */}
      <div className="flex items-center space-x-3">
        <div className="p-1.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400">
          <Wrench className="w-4 h-4" />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center space-x-2">
            <span className="font-mono-tech text-xs font-bold text-slate-100 tracking-wider">SYS.REPAIR</span>
            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono-tech font-medium bg-slate-800 text-amber-400 border border-slate-700">
              BRO-001
            </span>
          </div>
          <span className="text-[10px] font-mono-tech text-slate-400 hidden sm:inline-block">
            MECHANICAL DIAGNOSTICS & APOLOGY SYSTEM
          </span>
        </div>
      </div>

      {/* Center: Stage Progress Tracker (Hidden on small mobile) */}
      <div className="hidden md:flex items-center space-x-2 font-mono-tech text-xs">
        <span className="text-slate-500">STAGE:</span>
        <div className="flex items-center space-x-1.5">
          {[1, 2, 3, 4, 5].map((step) => {
            const active = getStageNumber() >= step;
            const isCurrent = getStageNumber() === step;
            return (
              <div
                key={step}
                className={`w-6 h-6 rounded flex items-center justify-center text-[11px] font-bold transition-all duration-300 ${
                  isCurrent
                    ? 'bg-amber-500 text-slate-950 ring-2 ring-amber-500/30'
                    : active
                    ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30'
                    : 'bg-slate-900 text-slate-600 border border-slate-800'
                }`}
              >
                {step}
              </div>
            );
          })}
        </div>
        <span className="text-slate-400 ml-2 text-[11px]">
          {currentStage === 'landing' && '01 // INITIALIZATION'}
          {currentStage === 'diagnostics' && '02 // DIAGNOSTICS'}
          {currentStage === 'report' && '03 // REPAIR REPORT'}
          {currentStage === 'letter' && '04 // APOLOGY LETTER'}
          {(currentStage === 'final' || currentStage === 'synchronized') && '05 // RESOLUTION'}
        </span>
      </div>

      {/* Right Controls: Audio Toggle & Secret Note Link */}
      <div className="flex items-center space-x-3">
        {currentStage === 'synchronized' && (
          <div className="hidden lg:flex items-center space-x-1.5 px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono-tech">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>RESOLVED</span>
          </div>
        )}

        {currentStage !== 'landing' && (
          <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-mono-tech">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden xs:inline">STATUS:</span>
            <span className="text-amber-400 font-semibold">
              {currentStage === 'synchronized' ? 'OPERATIONAL' : 'AWAITING REPAIR'}
            </span>
          </div>
        )}

        <button
          onClick={handleMuteClick}
          onMouseEnter={() => audioEngine.playHover()}
          className="p-2 rounded bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-white transition-colors flex items-center space-x-1.5 text-xs font-mono-tech"
          title={isMuted ? "Unmute Audio" : "Mute Audio"}
        >
          {isMuted ? (
            <>
              <VolumeX className="w-4 h-4 text-slate-400" />
              <span className="hidden sm:inline text-slate-400">AUDIO: OFF</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline text-amber-400">AUDIO: ON</span>
            </>
          )}
        </button>

        {onOpenSecretNote && (
          <button
            onClick={() => {
              audioEngine.playClick();
              onOpenSecretNote();
            }}
            onMouseEnter={() => audioEngine.playHover()}
            className="px-2.5 py-1 rounded bg-slate-800/50 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-mono-tech text-slate-400 hover:text-amber-400 transition-colors"
          >
            NOTES
          </button>
        )}
      </div>
    </header>
  );
};
