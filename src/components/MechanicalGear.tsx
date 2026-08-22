'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface MechanicalGearProps {
  isSynchronized?: boolean;
  size?: number;
  showLabels?: boolean;
}

export const MechanicalGear: React.FC<MechanicalGearProps> = ({
  isSynchronized = false,
  size = 280,
  showLabels = true,
}) => {
  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Outer Pitch Diameter Ring & Angle Tick Marks */}
      <div 
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        {/* Outer Circular Scale Ticks */}
        <svg 
          className="absolute inset-0 w-full h-full text-slate-700 opacity-50" 
          viewBox="0 0 300 300"
        >
          <circle cx="150" cy="150" r="142" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 6" />
          <circle cx="150" cy="150" r="132" fill="none" stroke="currentColor" strokeWidth="0.5" />
          
          {/* Angle Markings */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 150 + 132 * Math.cos(rad);
            const y1 = 150 + 132 * Math.sin(rad);
            const x2 = 150 + 142 * Math.cos(rad);
            const y2 = 150 + 142 * Math.sin(rad);
            return (
              <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.5" />
            );
          })}
        </svg>

        {/* Small Intermeshing Satellite Gear Top-Right */}
        <motion.div
          className="absolute -top-3 -right-3 w-24 h-24 text-slate-600/80"
          animate={{ rotate: isSynchronized ? -360 : -180 }}
          transition={{
            duration: isSynchronized ? 8 : 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <g fill="currentColor">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <rect
                  key={angle}
                  x="45"
                  y="5"
                  width="10"
                  height="15"
                  rx="2"
                  transform={`rotate(${angle} 50 50)`}
                  fill={isSynchronized ? '#10B981' : '#334155'}
                />
              ))}
              <circle cx="50" cy="50" r="38" fill="#12161F" stroke={isSynchronized ? '#10B981' : '#475569'} strokeWidth="3" />
              <circle cx="50" cy="50" r="14" fill="#090B0E" stroke={isSynchronized ? '#34D399' : '#64748B'} strokeWidth="2" />
            </g>
          </svg>
        </motion.div>

        {/* Primary Mechanical Sun Gear */}
        <motion.div
          className="w-full h-full relative"
          animate={{ rotate: isSynchronized ? 360 : [0, 120, 240, 360] }}
          transition={{
            duration: isSynchronized ? 12 : 25,
            repeat: Infinity,
            ease: isSynchronized ? 'linear' : 'easeInOut',
          }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
            <defs>
              <linearGradient id="metalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="50%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id="amberMetalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D97706" />
                <stop offset="50%" stopColor="#78350F" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
              <linearGradient id="greenMetalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="50%" stopColor="#064E3B" />
                <stop offset="100%" stopColor="#022C22" />
              </linearGradient>
            </defs>

            {/* Gear Teeth (12 Involute Teeth) */}
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
              <rect
                key={angle}
                x="90"
                y="10"
                width="20"
                height="28"
                rx="3"
                transform={`rotate(${angle} 100 100)`}
                fill={isSynchronized ? 'url(#greenMetalGradient)' : 'url(#amberMetalGradient)'}
                stroke={isSynchronized ? '#34D399' : '#F59E0B'}
                strokeWidth="1"
                opacity={isSynchronized ? '0.9' : '0.75'}
              />
            ))}

            {/* Outer Rim */}
            <circle
              cx="100"
              cy="100"
              r="76"
              fill="url(#metalGradient)"
              stroke={isSynchronized ? '#10B981' : '#F59E0B'}
              strokeWidth="2.5"
            />

            {/* Pitch Circle & Measurement Guides */}
            <circle
              cx="100"
              cy="100"
              r="62"
              fill="none"
              stroke={isSynchronized ? '#34D399' : '#94A3B8'}
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.6"
            />

            {/* Internal Spokes (6 Web Spokes) */}
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <line
                key={angle}
                x1="100"
                y1="100"
                x2={100 + 60 * Math.cos((angle * Math.PI) / 180)}
                y2={100 + 60 * Math.sin((angle * Math.PI) / 180)}
                stroke={isSynchronized ? '#34D399' : '#64748B'}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            ))}

            {/* Hub & Center Bore */}
            <circle cx="100" cy="100" r="32" fill="#090B0E" stroke={isSynchronized ? '#10B981' : '#F59E0B'} strokeWidth="3" />
            <circle cx="100" cy="100" r="16" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
            
            {/* Keyway Notch */}
            <rect x="96" y="80" width="8" height="10" fill="#090B0E" />
          </svg>
        </motion.div>

        {/* Status Indicator Center Dot */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div 
            className={`w-3 h-3 rounded-full ${
              isSynchronized 
                ? 'bg-emerald-400 shadow-[0_0_12px_#10B981]' 
                : 'bg-amber-500 shadow-[0_0_12px_#F59E0B] animate-ping'
            }`} 
          />
        </div>
      </div>

      {/* Technical Labels Surrounding Gear */}
      {showLabels && (
        <div className="mt-6 flex flex-col items-center space-y-1 font-mono-tech text-xs tracking-wider">
          <div className="flex items-center space-x-2 text-slate-400">
            <span className="text-slate-500">UNIT:</span>
            <span className="text-slate-200 font-semibold">MECHANICAL RELATIONSHIP UNIT</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-500">MODEL:</span>
            <span className="text-amber-400 font-medium">BROTHERHOOD</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-500">REV:</span>
            <span className="text-slate-300">1.0</span>
          </div>
        </div>
      )}
    </div>
  );
};
