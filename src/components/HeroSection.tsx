'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, AlertTriangle, ArrowRight } from 'lucide-react';
import { MechanicalGear } from './MechanicalGear';
import { audioEngine } from '../utils/audio';

interface HeroSectionProps {
  onInitiateRepair: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onInitiateRepair }) => {
  const handleClick = () => {
    audioEngine.playClick();
    onInitiateRepair();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[82vh] px-4 py-8 relative z-10"
    >
      {/* Top Status Alert Badge */}
      <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 font-mono-tech text-xs mb-8 shadow-lg shadow-red-950/20 animate-tech-pulse">
        <ShieldAlert className="w-3.5 h-3.5" />
        <span className="font-semibold tracking-wider">SYSTEM ERROR DETECTED</span>
      </div>

      {/* Centerpiece Mechanical Assembly Visualization */}
      <div className="my-2 relative">
        <MechanicalGear isSynchronized={false} size={260} showLabels={true} />
      </div>

      {/* Main Title & Subtitle */}
      <div className="text-center mt-6 mb-8 max-w-2xl">
        <h1 className="text-3xl sm:text-5xl font-bold font-heading text-slate-100 tracking-tight leading-tight">
          A critical issue has been detected between two brothers.
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-400 font-sans max-w-lg mx-auto leading-relaxed">
          Diagnostic telemetry indicates a temporary breakdown in non-verbal protocol and mutual understanding.
        </p>
      </div>

      {/* Telemetry Card Box */}
      <div className="w-full max-w-md glass-panel p-5 rounded-xl border border-slate-800 shadow-2xl relative overflow-hidden mb-10">
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
        
        {/* Card Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 font-mono-tech text-xs">
          <div className="flex items-center space-x-2 text-slate-400">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span className="font-bold text-slate-200">TELEMETRY LOG</span>
          </div>
          <span className="text-[10px] text-slate-500">REF: BRO-001</span>
        </div>

        {/* Telemetry Parameters Grid */}
        <div className="grid grid-cols-2 gap-4 font-mono-tech text-xs">
          <div className="bg-slate-900/60 p-3 rounded border border-slate-800/80">
            <span className="text-[10px] text-slate-500 block uppercase font-medium">ERROR CODE</span>
            <span className="text-amber-400 font-bold text-sm">BRO-001</span>
          </div>

          <div className="bg-slate-900/60 p-3 rounded border border-slate-800/80">
            <span className="text-[10px] text-slate-500 block uppercase font-medium">ISSUE</span>
            <span className="text-slate-200 font-semibold text-xs leading-tight block truncate" title="Unexpected disagreement">
              Disagreement
            </span>
          </div>

          <div className="bg-slate-900/60 p-3 rounded border border-slate-800/80">
            <span className="text-[10px] text-slate-500 block uppercase font-medium">SEVERITY</span>
            <span className="text-red-400 font-bold text-xs uppercase flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-red-500 inline-block animate-ping" />
              <span>HIGH</span>
            </span>
          </div>

          <div className="bg-slate-900/60 p-3 rounded border border-slate-800/80">
            <span className="text-[10px] text-slate-500 block uppercase font-medium">SYSTEM STATUS</span>
            <span className="text-amber-400 font-semibold text-xs">AWAITING RESOLUTION</span>
          </div>
        </div>
      </div>

      {/* Premium Initiate Repair CTA Button */}
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleClick}
        onMouseEnter={() => audioEngine.playHover()}
        className="group relative px-8 py-4 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-mono-tech text-sm font-bold tracking-wider shadow-[0_0_25px_rgba(245,158,11,0.3)] hover:shadow-[0_0_35px_rgba(245,158,11,0.5)] transition-all duration-300 flex items-center space-x-3 cursor-pointer overflow-hidden"
      >
        {/* Subtle Shine Overlay */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
        <span>[ INITIATE REPAIR ]</span>
        <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
      </motion.button>
    </motion.section>
  );
};
