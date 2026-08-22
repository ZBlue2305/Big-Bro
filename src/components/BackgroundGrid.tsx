'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const BackgroundGrid: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Blueprint Grid Lines Pattern */}
      <div className="absolute inset-0 engineering-grid opacity-60" />
      <div className="absolute inset-0 blueprint-pattern opacity-30" />

      {/* Radial Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#090B0E_90%)]" />

      {/* CAD Crosshairs & Measurement Reticles */}
      <svg className="absolute inset-0 w-full h-full stroke-slate-800/40 opacity-40" strokeWidth="0.75">
        <line x1="5%" y1="0" x2="5%" y2="100%" strokeDasharray="4 4" />
        <line x1="95%" y1="0" x2="95%" y2="100%" strokeDasharray="4 4" />
        <line x1="0" y1="8%" x2="100%" y2="8%" strokeDasharray="4 4" />
        <line x1="0" y1="92%" x2="100%" y2="92%" strokeDasharray="4 4" />
      </svg>

      {/* Top Left Engineering Coordinates */}
      <div className="absolute top-6 left-6 font-mono-tech text-[10px] text-slate-500 tracking-wider flex flex-col space-y-0.5 opacity-70">
        <span className="text-slate-400">CAD-VER: 4.89.12-MECH</span>
        <span>COORD: [48.8566° N, 2.3522° E]</span>
        <span>GRID_RESOLUTION: 0.001mm</span>
      </div>

      {/* Top Right Tolerance Badge */}
      <div className="absolute top-6 right-6 text-right font-mono-tech text-[10px] text-slate-500 tracking-wider flex flex-col space-y-0.5 opacity-70">
        <span className="text-amber-500/80 font-medium">TOLERANCE: ±0.00 EXCUSES</span>
        <span>SERVICE_INTERVAL: CONTINUOUS</span>
        <span>MATERIAL: IRREPLACEABLE</span>
      </div>

      {/* Bottom Left Specification Ticks */}
      <div className="absolute bottom-6 left-6 font-mono-tech text-[10px] text-slate-500 tracking-wider hidden md:flex items-center space-x-3 opacity-60">
        <span className="inline-block w-2 h-2 rounded-full bg-amber-500/50 animate-ping" />
        <span>SPEC: MODEL BROTHERHOOD v1.0</span>
        <span className="text-slate-600">|</span>
        <span>UNIT: MECHANICAL_RELATIONSHIP</span>
      </div>

      {/* Bottom Right System Status */}
      <div className="absolute bottom-6 right-6 font-mono-tech text-[10px] text-slate-500 tracking-wider hidden md:flex items-center space-x-2 opacity-60">
        <span>PART: BIG-BRO-001</span>
        <span className="text-slate-600">|</span>
        <span>SCALE: 1:1</span>
      </div>

      {/* Subtle Animated Axis Sweeper */}
      <motion.div
        className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/15 to-transparent"
        animate={{ y: ['0vh', '100vh'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
};
