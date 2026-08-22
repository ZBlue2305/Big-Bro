'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, ArrowRight, CheckCircle, ShieldAlert } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface DiagnosticPanelProps {
  onCompleteDiagnostics: () => void;
}

interface MetricItem {
  id: string;
  label: string;
  valueDisplay: string;
  targetPercent: number;
  color: string;
  isSpecial?: boolean;
}

const metricsList: MetricItem[] = [
  { id: 'pride', label: 'PRIDE', valueDisplay: '12%', targetPercent: 12, color: 'bg-amber-500' },
  { id: 'anger', label: 'ANGER', valueDisplay: '08%', targetPercent: 8, color: 'bg-red-500' },
  { id: 'regret', label: 'REGRET', valueDisplay: '98%', targetPercent: 98, color: 'bg-amber-400' },
  { id: 'respect', label: 'RESPECT', valueDisplay: '100%', targetPercent: 100, color: 'bg-emerald-400' },
  { id: 'love', label: 'BROTHERLY LOVE', valueDisplay: '∞', targetPercent: 100, color: 'bg-cyan-400', isSpecial: true },
  { id: 'importance', label: 'IMPORTANCE OF BIG BROTHER', valueDisplay: 'CRITICAL', targetPercent: 100, color: 'bg-amber-400', isSpecial: true },
  { id: 'replaceability', label: 'REPLACEABILITY', valueDisplay: '0%', targetPercent: 0, color: 'bg-slate-500' },
  { id: 'brother', label: 'BROTHER', valueDisplay: 'IRREPLACEABLE', targetPercent: 100, color: 'bg-emerald-400', isSpecial: true },
];

export const DiagnosticPanel: React.FC<DiagnosticPanelProps> = ({ onCompleteDiagnostics }) => {
  const [visibleIndex, setVisibleIndex] = useState<number>(0);
  const [isDoneScanning, setIsDoneScanning] = useState<boolean>(false);

  useEffect(() => {
    if (visibleIndex < metricsList.length) {
      const timer = setTimeout(() => {
        audioEngine.playDiagnosticStep();
        setVisibleIndex((prev) => prev + 1);
      }, 450);
      return () => clearTimeout(timer);
    } else {
      const doneTimer = setTimeout(() => {
        setIsDoneScanning(true);
      }, 600);
      return () => clearTimeout(doneTimer);
    }
  }, [visibleIndex]);

  const handleProceed = () => {
    audioEngine.playClick();
    onCompleteDiagnostics();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[82vh] px-4 py-8 relative z-10"
    >
      {/* Header Badge */}
      <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono-tech text-xs mb-6">
        <Activity className="w-3.5 h-3.5 animate-spin" />
        <span className="font-semibold tracking-wider">RUNNING BROTHERHOOD DIAGNOSTICS...</span>
      </div>

      {/* Main Container Card */}
      <div className="w-full glass-panel p-6 md:p-8 rounded-xl border border-slate-800 shadow-2xl relative overflow-hidden">
        {/* Metric Parameters Stack */}
        <div className="space-y-4">
          {metricsList.map((item, idx) => {
            const isVisible = idx < visibleIndex;
            return (
              <div key={item.id} className="font-mono-tech text-xs">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-slate-400 font-medium tracking-wider flex items-center space-x-2">
                    <span className="text-slate-600">[{String(idx + 1).padStart(2, '0')}]</span>
                    <span>{item.label}</span>
                  </span>
                  <span className={`font-bold tracking-widest ${isVisible ? 'text-slate-100' : 'text-slate-700'}`}>
                    {isVisible ? item.valueDisplay : '---'}
                  </span>
                </div>

                {/* Progress Bar Track */}
                <div className="w-full h-2 rounded bg-slate-900 border border-slate-800 overflow-hidden relative">
                  <motion.div
                    className={`h-full ${item.color} rounded`}
                    initial={{ width: 0 }}
                    animate={{ width: isVisible ? `${item.targetPercent}%` : 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Diagnostic Conclusion Reveal */}
        <AnimatePresence>
          {isDoneScanning && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col items-center text-center space-y-4"
            >
              <div className="inline-flex items-center space-x-2 text-xs font-mono-tech text-amber-400 font-semibold bg-amber-500/10 px-3 py-1 rounded border border-amber-500/20">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>ROOT CAUSE IDENTIFIED</span>
              </div>

              {/* Visually Powerful Statement */}
              <div className="py-4 px-6 rounded-lg bg-slate-900/90 border border-slate-800/90 w-full">
                <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight text-metallic">
                  I WAS WRONG.
                </h2>
                <p className="mt-3 text-xs sm:text-sm text-slate-400 font-sans italic leading-relaxed max-w-lg mx-auto">
                  &ldquo;No amount of engineering can optimize a situation that should have been handled with a little more understanding.&rdquo;
                </p>
              </div>

              {/* Proceed CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleProceed}
                onMouseEnter={() => audioEngine.playHover()}
                className="mt-4 px-7 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono-tech text-xs font-bold tracking-wider shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all flex items-center space-x-2 cursor-pointer"
              >
                <span>[ VIEW THE REPAIR REPORT ]</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};
