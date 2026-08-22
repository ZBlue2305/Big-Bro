'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Heart, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MechanicalGear } from './MechanicalGear';
import { audioEngine } from '../utils/audio';

interface SynchronizationModalProps {
  isOpen: boolean;
  onReset: () => void;
}

export const SynchronizationModal: React.FC<SynchronizationModalProps> = ({
  isOpen,
  onReset,
}) => {
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    if (isOpen) {
      // Trigger subtle confetti burst
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10B981', '#F59E0B', '#34D399', '#E2E8F0'],
        });
      } catch {}

      // Sequence timeline
      const timer1 = setTimeout(() => setStep(1), 1200);
      const timer2 = setTimeout(() => setStep(2), 2600);
      const timer3 = setTimeout(() => setStep(3), 4000);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    } else {
      setStep(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B0E]/95 backdrop-blur-xl p-4 overflow-y-auto"
      >
        <div className="w-full max-w-2xl glass-panel p-8 sm:p-12 rounded-2xl border border-emerald-500/40 shadow-[0_0_80px_rgba(16,185,129,0.2)] flex flex-col items-center text-center relative overflow-hidden">
          
          {/* Top Emerald Operational Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono-tech text-xs mb-8">
            <CheckCircle2 className="w-4 h-4" />
            <span className="font-bold tracking-widest">REPAIR SUCCESSFUL ✓</span>
          </div>

          {/* Fully Synchronized Gear Assembly */}
          <div className="my-4">
            <MechanicalGear isSynchronized={true} size={240} showLabels={false} />
          </div>

          {/* Headline Status */}
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-100 tracking-tight mt-6">
            BROTHERHOOD SYSTEM <br />
            <span className="text-emerald-400">FULLY OPERATIONAL</span>
          </h2>

          {/* Sequential Statements */}
          <div className="mt-8 space-y-3 font-sans text-base sm:text-lg text-slate-300 max-w-lg min-h-[90px] flex flex-col items-center justify-center">
            {step >= 1 && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-slate-300 font-medium"
              >
                &ldquo;Turns out the system was never really broken.&rdquo;
              </motion.p>
            )}

            {step >= 2 && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-amber-300 font-semibold flex items-center justify-center space-x-1.5"
              >
                <span>&ldquo;It just needed a little maintenance.&rdquo;</span>
                <Heart className="w-4 h-4 fill-amber-400 text-amber-400 inline-block ml-1" />
              </motion.p>
            )}

            {step >= 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 inline-block px-5 py-2 rounded bg-slate-900 border border-slate-800 font-mono-tech text-xs text-emerald-400 font-bold tracking-widest uppercase"
              >
                CASE CLOSED.
              </motion.div>
            )}
          </div>

          {/* Bottom Controls */}
          {step >= 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-10 pt-6 border-t border-slate-800/80 w-full flex flex-col sm:flex-row items-center justify-center gap-4 font-mono-tech text-xs"
            >
              <button
                onClick={() => {
                  audioEngine.playClick();
                  onReset();
                }}
                onMouseEnter={() => audioEngine.playHover()}
                className="px-5 py-2.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center space-x-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>REPLAY DIAGNOSTIC EXPERIENCE</span>
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
