'use client';

import React from 'react';
import { Cpu, ShieldCheck, AlertCircle, Wrench, RefreshCw, Zap } from 'lucide-react';
import { audioEngine } from '../utils/audio';

export const TechnicalBadges: React.FC = () => {
  const specs = [
    { label: 'TOLERANCE', value: '±0.00 excuses', icon: ShieldCheck, color: 'text-amber-400' },
    { label: 'FAILURE MODE', value: 'Human Error', icon: AlertCircle, color: 'text-red-400' },
    { label: 'MAINTENANCE', value: 'Communication', icon: Wrench, color: 'text-blue-400' },
    { label: 'PREVENTIVE ACTION', value: 'Think Before Speaking', icon: Zap, color: 'text-amber-300' },
    { label: 'OPERATING STATE', value: 'Brothers (Lifetime)', icon: Cpu, color: 'text-emerald-400' },
    { label: 'SERVICE INTERVAL', value: 'When one messes up', icon: RefreshCw, color: 'text-cyan-400' },
  ];

  return (
    <div className="w-full my-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-mono-tech text-xs">
      {specs.map((spec, idx) => {
        const IconComponent = spec.icon;
        return (
          <div
            key={idx}
            onMouseEnter={() => audioEngine.playHover()}
            className="glass-panel p-3.5 rounded-lg border border-slate-800 hover:border-slate-700 transition-all duration-200 flex items-center space-x-3 group"
          >
            <div className={`p-2 rounded bg-slate-900/90 border border-slate-800 ${spec.color} group-hover:scale-105 transition-transform`}>
              <IconComponent className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 tracking-wider uppercase font-semibold">
                {spec.label}
              </span>
              <span className="text-slate-200 font-medium text-xs mt-0.5">
                {spec.value}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
