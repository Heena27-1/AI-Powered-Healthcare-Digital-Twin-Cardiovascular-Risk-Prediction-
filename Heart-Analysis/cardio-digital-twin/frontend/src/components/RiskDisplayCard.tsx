import React from 'react';
import { PredictionResult } from '../types/cardio';
import { ShieldAlert, ShieldCheck, Activity } from 'lucide-react';

interface Props {
  prediction: PredictionResult;
}

export const RiskDisplayCard: React.FC<Props> = ({ prediction }) => {
  const { risk_percentage, risk_category, engineered_features } = prediction;

  const getRiskTheme = () => {
    switch (risk_category) {
      case 'Low Risk':
        return {
          badge: 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/50 shadow-[0_0_12px_rgba(16,185,129,0.3)]',
          gauge: '#10B981',
          icon: <ShieldCheck className="w-5 h-5 text-[#10B981]" />,
          text: 'Low model-estimated probability of cardiovascular disease based on vital factors.'
        };
      case 'Moderate Risk':
        return {
          badge: 'bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]',
          gauge: '#F59E0B',
          icon: <Activity className="w-5 h-5 text-[#F59E0B]" />,
          text: 'Moderate risk parameters detected. Blood pressure and lipid monitoring recommended.'
        };
      case 'At Risk':
      default:
        return {
          badge: 'bg-[#FF0055]/20 text-[#FF0055] border-[#FF0055]/50 shadow-[0_0_12px_rgba(255,0,85,0.4)]',
          gauge: '#FF0055',
          icon: <ShieldAlert className="w-5 h-5 text-[#FF0055]" />,
          text: 'Elevated risk probability driven by blood pressure, glucose, or lifestyle factors.'
        };
    }
  };

  const theme = getRiskTheme();

  return (
    <div className="bg-[#080d26]/80 border border-[#00F0FF]/30 rounded-lg p-5 space-y-5 flex flex-col justify-between relative overflow-hidden backdrop-blur-md shadow-[0_0_20px_rgba(0,240,255,0.15)]">
      {/* Sci-Fi Corner Brackets */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00F0FF]" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00F0FF]" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00F0FF]" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00F0FF]" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#00F0FF]/20 pb-3">
        <div className="flex items-center gap-2">
          {theme.icon}
          <div>
            <h3 className="text-sm font-bold font-mono text-[#00F0FF] tracking-wider uppercase">
              CVD Risk Telemetry Index
            </h3>
            <p className="text-[11px] text-slate-400 font-mono">XGBoost Ensemble Model Output</p>
          </div>
        </div>
        <span className={`text-xs font-mono px-3 py-1 rounded border font-bold uppercase ${theme.badge}`}>
          {risk_category}
        </span>
      </div>

      {/* Main Meter Display */}
      <div className="flex flex-col items-center justify-center py-2 space-y-3">
        <div className="relative w-40 h-40 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-[#050814]"
              strokeWidth="3.2"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              strokeWidth="3.2"
              strokeDasharray={`${risk_percentage}, 100`}
              strokeLinecap="round"
              stroke={theme.gauge}
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              className="transition-all duration-700 ease-out drop-shadow-[0_0_8px_rgba(0,240,255,0.6)]"
            />
          </svg>

          <div className="absolute flex flex-col items-center text-center">
            <span className="text-3xl font-extrabold font-mono text-white tracking-tight drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
              {risk_percentage.toFixed(1)}<span className="text-sm font-normal text-[#00F0FF]">%</span>
            </span>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mt-0.5">Probability</span>
          </div>
        </div>

        <p className="text-xs text-center text-slate-300 font-sans leading-relaxed max-w-xs bg-[#050814]/60 p-2.5 rounded border border-[#00F0FF]/15">
          {theme.text}
        </p>
      </div>

      {/* Key Derivatives Telemetry Tiles */}
      <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-3 border-t border-[#00F0FF]/20">
        <div className="bg-[#050814] border border-[#00F0FF]/30 rounded p-2.5 flex flex-col justify-between">
          <div className="text-[10px] text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>MAP</span>
            <span className="text-[9px] text-[#00F0FF]">PERFUSION</span>
          </div>
          <div className="font-bold text-[#00F0FF] text-base mt-1">{engineered_features.map} <span className="text-xs text-slate-400 font-normal">mmHg</span></div>
        </div>

        <div className="bg-[#050814] border border-[#00F0FF]/30 rounded p-2.5 flex flex-col justify-between">
          <div className="text-[10px] text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>PULSE PRESS.</span>
            <span className="text-[9px] text-[#00F0FF]">STIFFNESS</span>
          </div>
          <div className="font-bold text-[#00F0FF] text-base mt-1">{engineered_features.pulse_pressure} <span className="text-xs text-slate-400 font-normal">mmHg</span></div>
        </div>
      </div>
    </div>
  );
};


