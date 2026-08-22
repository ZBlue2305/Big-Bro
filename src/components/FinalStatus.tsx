'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface FinalStatusProps {
  onAcceptApology: () => void;
}

export const FinalStatus: React.FC<FinalStatusProps> = ({ onAcceptApology }) => {
  const handleAccept = () => {
    audioEngine.playSuccessChime();
    onAcceptApology();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[82vh] px-4 py-8 relative z-10"
    >
      {/* Header Tag */}
      <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono-tech text-xs mb-6">
        <CheckCircle2 className="w-4 h-4" />
        <span className="font-semibold tracking-wider">REPAIR COMPLETE</span>
      </div>

      {/* Main Container Card */}
      <div className="w-full glass-panel p-6 sm:p-8 rounded-xl border border-slate-800 shadow-2xl relative overflow-hidden text-center">
        {/* Status Box */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono-tech text-xs mb-8">
          <div className="bg-slate-900/80 p-3.5 rounded border border-slate-800">
            <span className="text-[10px] text-slate-500 block uppercase">SYSTEM</span>
            <span className="text-slate-100 font-bold text-sm">BROTHERHOOD</span>
          </div>

          <div className="bg-slate-900/80 p-3.5 rounded border border-slate-800">
            <span className="text-[10px] text-slate-500 block uppercase">STATUS</span>
            <span className="text-emerald-400 font-bold text-sm">OPERATIONAL</span>
          </div>

          <div className="bg-slate-900/80 p-3.5 rounded border border-slate-800">
            <span className="text-[10px] text-slate-500 block uppercase">CONDITION</span>
            <span className="text-amber-400 font-bold text-xs">STRONGER THAN BEFORE</span>
          </div>
        </div>

        {/* Final Engineering Assessment Quote */}
        <div className="py-6 px-6 rounded-xl bg-slate-900/90 border border-slate-800/90 mb-8 relative">
          <span className="font-mono-tech text-[11px] text-amber-400 tracking-wider font-bold block mb-3">
            FINAL ENGINEERING ASSESSMENT
          </span>
          <blockquote className="text-lg sm:text-2xl font-heading font-medium text-slate-100 leading-snug space-y-1">
            <p>Some things can be repaired.</p>
            <p>Some things can be replaced.</p>
            <p className="text-amber-400 font-bold mt-2">But a brother?</p>
            <p className="text-emerald-400 font-bold">Never replaceable.</p>
          </blockquote>
        </div>

        {/* Brotherhood Status Progress Meter */}
        <div className="mb-8 font-mono-tech text-xs">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-400 font-bold">BROTHERHOOD STATUS</span>
            <span className="text-emerald-400 font-bold">100%</span>
          </div>
          <div className="w-full h-3 rounded bg-slate-900 border border-slate-800 overflow-hidden relative p-0.5">
            <div className="w-full h-full rounded bg-gradient-to-r from-amber-500 to-emerald-400 shadow-[0_0_15px_#10B981]" />
          </div>
        </div>

        {/* Thank You Note */}
        <p className="text-sm font-mono-tech text-slate-400 flex items-center justify-center space-x-2">
          <span>&ldquo;Thanks for being my brother.&rdquo;</span>
        </p>
      </div>

      {/* Premium Accept Apology Button */}
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleAccept}
        onMouseEnter={() => audioEngine.playHover()}
        className="mt-8 px-9 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-mono-tech text-sm font-bold tracking-wider shadow-[0_0_30px_rgba(16,185,129,0.35)] hover:shadow-[0_0_40px_rgba(16,185,129,0.5)] transition-all flex items-center space-x-3 cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-slate-950" />
        <span>[ ACCEPT APOLOGY ]</span>
        <ShieldCheck className="w-4 h-4 text-slate-950" />
      </motion.button>
    </motion.section>
  );
};
