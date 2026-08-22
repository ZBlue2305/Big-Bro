'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface EngineeringReportProps {
  onProceedToLetter: () => void;
}

export const EngineeringReport: React.FC<EngineeringReportProps> = ({ onProceedToLetter }) => {
  const [repairProgress, setRepairProgress] = useState<number>(0);
  const [isRestored, setIsRestored] = useState<boolean>(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRepairProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsRestored(true);
          audioEngine.playSuccessChime();
          return 100;
        }
        audioEngine.playHover();
        return prev + 5;
      });
    }, 90);

    return () => clearInterval(interval);
  }, []);

  const handleProceed = () => {
    audioEngine.playClick();
    onProceedToLetter();
  };

  const reportItems = [
    { key: 'CASE ID', value: 'BRO-001' },
    { key: 'SYSTEM', value: 'BROTHERHOOD' },
    { key: 'FAULT', value: 'Poor judgment', highlight: true },
    { key: 'ROOT CAUSE', value: 'A moment of frustration and an unnecessary reaction.' },
    { key: 'DAMAGE', value: 'A brother was hurt.', highlight: true },
    { key: 'RESPONSIBLE ENGINEER', value: 'Me.' },
    { key: 'CORRECTIVE ACTION', value: 'Own the mistake. Apologize sincerely. Learn from it. Do better next time.' },
    { key: 'REPLACEMENT PART', value: 'Unavailable.' },
    { key: 'REASON', value: 'There is only one older brother.' },
    { key: 'SYSTEM VALUE', value: 'Irreplaceable.', highlight: true },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[82vh] px-4 py-8 relative z-10"
    >
      {/* Header Tag */}
      <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-mono-tech text-xs mb-6">
        <FileText className="w-3.5 h-3.5 text-amber-400" />
        <span className="font-semibold tracking-wider">FINAL ENGINEERING REPORT</span>
      </div>

      {/* Main Technical Report Card */}
      <div className="w-full glass-panel p-6 md:p-8 rounded-xl border border-slate-800 shadow-2xl relative">
        {/* Card Top CAD Lines */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6 font-mono-tech text-xs">
          <span className="text-slate-400 font-bold tracking-widest">FORM-MECH-882</span>
          <span className="text-slate-500 text-[11px]">CLASSIFICATION: CONFIDENTIAL / BROTHERHOOD</span>
        </div>

        {/* Specification Fields List */}
        <div className="space-y-3 font-mono-tech text-xs">
          {reportItems.map((item, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-2 border-b border-slate-800/40 last:border-0"
            >
              <span className="text-slate-500 font-medium uppercase tracking-wider text-[11px]">
                {item.key}
              </span>
              <span
                className={`sm:col-span-2 text-xs leading-relaxed ${
                  item.highlight
                    ? 'text-amber-400 font-semibold'
                    : 'text-slate-200'
                }`}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Laser Beam System Repair Visualizer */}
        <div className="mt-8 pt-6 border-t border-slate-800">
          <div className="flex justify-between items-center font-mono-tech text-xs mb-2">
            <span className="text-slate-400">EXECUTING SYSTEM ALIGNMENT & REPAIR...</span>
            <span className="text-amber-400 font-bold">{repairProgress}%</span>
          </div>

          <div className="w-full h-2.5 rounded bg-slate-900 border border-slate-800 overflow-hidden relative">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-400 shadow-[0_0_12px_#F59E0B]"
              style={{ width: `${repairProgress}%` }}
            />
          </div>

          {/* Restored Banner */}
          {isRestored && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between font-mono-tech text-xs"
            >
              <div className="flex items-center space-x-2 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span className="font-bold tracking-widest text-sm">SYSTEM INTEGRITY: RESTORED</span>
              </div>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </motion.div>
          )}
        </div>
      </div>

      {/* Button to proceed to the Apology Letter */}
      {isRestored && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleProceed}
          onMouseEnter={() => audioEngine.playHover()}
          className="mt-8 px-7 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono-tech text-xs font-bold tracking-wider shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all flex items-center space-x-2 cursor-pointer"
        >
          <span>[ PROCEED TO MESSAGE ]</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      )}
    </motion.section>
  );
};
