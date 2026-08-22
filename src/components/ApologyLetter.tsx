'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Heart } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface ApologyLetterProps {
  onProceedToFinal: () => void;
}

const letterParagraphs = [
  "Hey bro,",
  "I know that saying “I'm sorry” is probably the easiest part.",
  "What matters more is actually admitting when I was wrong, and that's what I want to do.",
  "I’m genuinely sorry for what happened and for anything I said or did that hurt you. I could have handled things differently, and I know that.",
  "Sometimes we get frustrated, react too quickly, or say things without thinking about how they might affect the person standing in front of us.",
  "But being angry for a moment should never be more important than the relationship we have for a lifetime.",
  "You’re my older brother, and whether we agree on everything or not, that will always mean something to me.",
  "I respect you.\nI appreciate you.\nAnd I never want a stupid moment or a misunderstanding to create distance between us.",
  "So, no excuses.",
  "I was wrong.",
  "And I’m sorry.",
  "I’m not expecting this message to magically fix everything. I just wanted you to know that I recognize my mistake, I genuinely regret it, and I want to make things right.",
  "At the end of the day, we're brothers.",
  "And no matter how complicated the situation gets, I’d rather fix the problem than let it become bigger than what we mean to each other.",
  "So...",
  "Consider this my official repair request.",
  "No excuses.\nNo technicalities.\nJust a sincere:",
  "I’m sorry, bro.",
  "— Your little brother"
];

export const ApologyLetter: React.FC<ApologyLetterProps> = ({ onProceedToFinal }) => {
  const handleProceed = () => {
    audioEngine.playClick();
    onProceedToFinal();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[82vh] px-4 py-10 relative z-10"
    >
      {/* Header Badge */}
      <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono-tech text-xs mb-8">
        <Mail className="w-3.5 h-3.5" />
        <span className="font-semibold tracking-wider">A MESSAGE FOR MY BROTHER</span>
      </div>

      {/* Main Letter Card */}
      <div className="w-full glass-panel p-8 sm:p-12 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden">
        {/* Subtle Watermark Gear in background */}
        <div className="absolute top-4 right-4 opacity-5 pointer-events-none font-mono-tech text-9xl font-extrabold text-slate-100">
          BRO
        </div>

        {/* Letter Header stamp */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-6 mb-8 font-mono-tech text-xs text-slate-500">
          <span>TRANSMISSION: DIRECT_BROTHERHOOD</span>
          <span>DATE: OFFICIAL_REPAIR_REQUEST</span>
        </div>

        {/* Progressive Reveal Paragraphs */}
        <div className="space-y-6 text-slate-200 font-sans text-base sm:text-lg leading-relaxed">
          {letterParagraphs.map((paragraph, index) => {
            const isCallout =
              paragraph === "I was wrong." ||
              paragraph === "And I’m sorry." ||
              paragraph === "I’m sorry, bro.";
            
            const isSignature = paragraph === "— Your little brother";

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`${
                  isCallout
                    ? 'py-2 px-4 rounded bg-amber-500/10 border-l-2 border-amber-500 text-amber-300 font-semibold text-lg sm:text-xl font-heading'
                    : isSignature
                    ? 'pt-4 font-mono-tech text-amber-400 font-bold text-lg sm:text-xl border-t border-slate-800/80'
                    : ''
                }`}
              >
                {paragraph.split('\n').map((line, lIdx) => (
                  <p key={lIdx} className={lIdx > 0 ? 'mt-1' : ''}>
                    {line}
                  </p>
                ))}
              </motion.div>
            );
          })}
        </div>

        {/* Heart Seal Accent */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono-tech text-slate-500">
          <span>STATUS: UNCONDITIONAL</span>
          <div className="flex items-center space-x-1.5 text-amber-500/80">
            <Heart className="w-3.5 h-3.5 fill-amber-500/20" />
            <span>AUTHENTICATED</span>
          </div>
        </div>
      </div>

      {/* Button to proceed to Final Assessment */}
      <motion.button
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleProceed}
        onMouseEnter={() => audioEngine.playHover()}
        className="mt-10 px-8 py-4 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono-tech text-xs font-bold tracking-wider shadow-[0_0_25px_rgba(245,158,11,0.3)] transition-all flex items-center space-x-2 cursor-pointer"
      >
        <span>[ VIEW FINAL ASSESSMENT ]</span>
        <ArrowRight className="w-4 h-4" />
      </motion.button>
    </motion.section>
  );
};
