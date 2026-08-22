'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, Check } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface SecretNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecretNoteModal: React.FC<SecretNoteModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg glass-panel p-6 rounded-xl border border-slate-700 shadow-2xl relative font-mono-tech"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 text-xs">
            <div className="flex items-center space-x-2 text-amber-400 font-bold">
              <Terminal className="w-4 h-4" />
              <span>ENGINEER&apos;S NOTE // SYSTEM MEMO</span>
            </div>
            <button
              onClick={() => {
                audioEngine.playClick();
                onClose();
              }}
              className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Secret Content */}
          <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
            <div className="p-3.5 rounded bg-slate-950 border border-slate-800/80 space-y-2">
              <p className="text-amber-400 font-semibold">Technical conclusion:</p>
              <p className="text-slate-200 pl-3 border-l-2 border-slate-700">
                The machine was never the problem. <br />
                The operator was.
              </p>
            </div>

            <div className="p-3.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center space-x-2.5">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <p className="font-medium">
                Luckily, the operator has been updated.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 text-right">
            <button
              onClick={() => {
                audioEngine.playClick();
                onClose();
              }}
              className="px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors cursor-pointer"
            >
              [ CLOSE MEMO ]
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
