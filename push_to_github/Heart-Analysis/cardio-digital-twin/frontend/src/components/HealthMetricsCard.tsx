import React from 'react';
import { EngineeredFeatures } from '../types/cardio';
import { Activity, Heart, Gauge, ShieldAlert, Flame, Waves } from 'lucide-react';

interface Props {
  metrics: EngineeredFeatures;
}

export const HealthMetricsCard: React.FC<Props> = ({ metrics }) => {
  const { 
    bmi, 
    pulse_pressure, 
    map, 
    pulsatility_index, 
    bsa, 
    metabolic_syndrome, 
    aha_stage = 0 
  } = metrics;

  const getBmiCategory = (val: number) => {
    if (val < 18.5) return { label: 'UNDERWEIGHT', color: 'bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/40' };
    if (val <= 24.9) return { label: 'OPTIMAL', color: 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/40' };
    if (val <= 29.9) return { label: 'PRE-OBESE', color: 'bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/40' };
    return { label: 'OBESE CLASS I+', color: 'bg-[#FF0055]/20 text-[#FF0055] border-[#FF0055]/40' };
  };

  const getPpCategory = (val: number) => {
    if (val <= 50) return { label: 'OPTIMAL', color: 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/40' };
    if (val <= 60) return { label: 'BORDERLINE', color: 'bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/40' };
    return { label: 'STIFFNESS', color: 'bg-[#FF0055]/20 text-[#FF0055] border-[#FF0055]/40' };
  };

  const getMapCategory = (val: number) => {
    if (val >= 70 && val <= 100) return { label: 'NORMAL PERFUSION', color: 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/40' };
    if (val < 70) return { label: 'LOW PERFUSION', color: 'bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/40' };
    return { label: 'HYPERTENSIVE STRAIN', color: 'bg-[#FF0055]/20 text-[#FF0055] border-[#FF0055]/40' };
  };

  const getAhaCategory = (stage: number) => {
    switch (stage) {
      case 0: return { label: 'NORMAL BP', color: 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/40', desc: '<120 & <80 mmHg' };
      case 1: return { label: 'ELEVATED BP', color: 'bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/40', desc: '120-129 & <80 mmHg' };
      case 2: return { label: 'STAGE 1 HTN', color: 'bg-[#F59E0B]/30 text-[#F97316] border-[#F97316]/50', desc: '130-139 / 80-89 mmHg' };
      case 3: return { label: 'STAGE 2 HTN', color: 'bg-[#FF0055]/20 text-[#FF0055] border-[#FF0055]/40', desc: '>=140 / >=90 mmHg' };
      case 4: return { label: 'CRISIS ALERT', color: 'bg-[#FF0055]/40 text-[#FF0055] border-[#FF0055] animate-pulse', desc: '>180 / >120 mmHg' };
      default: return { label: 'EVALUATED', color: 'bg-[#00F0FF]/20 text-[#00F0FF] border-[#00F0FF]/40', desc: 'Assessed' };
    }
  };

  const getMetabolicCategory = (score: number) => {
    if (score === 0) return { label: 'LOW RISK (0/4)', color: 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/40' };
    if (score === 1) return { label: 'MILD (1/4)', color: 'bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/40' };
    if (score === 2) return { label: 'MODERATE (2/4)', color: 'bg-[#F97316]/20 text-[#F97316] border-[#F97316]/40' };
    return { label: `METABOLIC SYNDROME (${score}/4)`, color: 'bg-[#FF0055]/20 text-[#FF0055] border-[#FF0055]/40' };
  };

  const bmiCat = getBmiCategory(bmi);
  const ppCat = getPpCategory(pulse_pressure);
  const mapCat = getMapCategory(map);
  const ahaCat = getAhaCategory(aha_stage);
  const metCat = getMetabolicCategory(metabolic_syndrome ?? 0);

  return (
    <div className="space-y-4">
      {/* Primary Hemodynamic Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* BMI Card */}
        <div className="bg-[#080d26]/80 border border-[#00F0FF]/30 rounded-lg p-4 space-y-3 relative overflow-hidden backdrop-blur-md shadow-lg flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#00F0FF]" />
          
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono text-[#00F0FF] uppercase flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-[#00F0FF]" /> Body Mass Index
            </span>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-bold ${bmiCat.color}`}>
              {bmiCat.label}
            </span>
          </div>

          <div className="flex items-baseline gap-1.5 my-1">
            <span className="text-3xl font-extrabold text-white font-mono tracking-tight drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
              {bmi}
            </span>
            <span className="text-xs text-[#00F0FF] font-mono">kg/m²</span>
          </div>

          <div className="text-[11px] text-slate-400 pt-2 border-t border-[#00F0FF]/15 flex justify-between font-mono">
            <span>TARGET RANGE:</span>
            <span className="text-[#00F0FF]">18.5 – 24.9</span>
          </div>
        </div>

        {/* Pulse Pressure Card */}
        <div className="bg-[#080d26]/80 border border-[#00F0FF]/30 rounded-lg p-4 space-y-3 relative overflow-hidden backdrop-blur-md shadow-lg flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#00F0FF]" />

          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono text-[#00F0FF] uppercase flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-[#00F0FF]" /> Pulse Pressure
            </span>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-bold ${ppCat.color}`}>
              {ppCat.label}
            </span>
          </div>

          <div className="flex items-baseline gap-1.5 my-1">
            <span className="text-3xl font-extrabold text-white font-mono tracking-tight drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
              {pulse_pressure}
            </span>
            <span className="text-xs text-[#00F0FF] font-mono">mmHg</span>
          </div>

          <div className="text-[11px] text-slate-400 pt-2 border-t border-[#00F0FF]/15 flex justify-between font-mono">
            <span>TARGET RANGE:</span>
            <span className="text-[#00F0FF]">40 – 50 mmHg</span>
          </div>
        </div>

        {/* MAP Card */}
        <div className="bg-[#080d26]/80 border border-[#00F0FF]/30 rounded-lg p-4 space-y-3 relative overflow-hidden backdrop-blur-md shadow-lg flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#00F0FF]" />

          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono text-[#00F0FF] uppercase flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[#00F0FF]" /> Mean Arterial BP
            </span>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-bold ${mapCat.color}`}>
              {mapCat.label}
            </span>
          </div>

          <div className="flex items-baseline gap-1.5 my-1">
            <span className="text-3xl font-extrabold text-white font-mono tracking-tight drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
              {map}
            </span>
            <span className="text-xs text-[#00F0FF] font-mono">mmHg</span>
          </div>

          <div className="text-[11px] text-slate-400 pt-2 border-t border-[#00F0FF]/15 flex justify-between font-mono">
            <span>TARGET RANGE:</span>
            <span className="text-[#00F0FF]">70 – 100 mmHg</span>
          </div>
        </div>
      </div>

      {/* Advanced Clinical Markers Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* AHA Stage Card */}
        <div className="bg-[#080d26]/80 border border-[#00F0FF]/30 rounded-lg p-4 space-y-3 relative overflow-hidden backdrop-blur-md shadow-lg flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#00F0FF]" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono text-[#00F0FF] uppercase flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-[#00F0FF]" /> AHA Clinical Stage
            </span>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-bold ${ahaCat.color}`}>
              {ahaCat.label}
            </span>
          </div>

          <div className="flex items-baseline gap-2 my-1">
            <span className="text-2xl font-extrabold text-white font-mono tracking-tight">
              Stage {aha_stage}
            </span>
            <span className="text-xs text-slate-300 font-mono">({ahaCat.desc})</span>
          </div>

          <div className="text-[11px] text-slate-400 pt-2 border-t border-[#00F0FF]/15 flex justify-between font-mono">
            <span>GUIDELINE:</span>
            <span className="text-[#00F0FF]">ACC / AHA 2017</span>
          </div>
        </div>

        {/* Metabolic Syndrome Card */}
        <div className="bg-[#080d26]/80 border border-[#00F0FF]/30 rounded-lg p-4 space-y-3 relative overflow-hidden backdrop-blur-md shadow-lg flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#00F0FF]" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono text-[#00F0FF] uppercase flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#00F0FF]" /> Metabolic Score
            </span>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-bold ${metCat.color}`}>
              {metCat.label}
            </span>
          </div>

          <div className="flex items-baseline gap-2 my-1">
            <span className="text-3xl font-extrabold text-white font-mono tracking-tight drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
              {metabolic_syndrome ?? 0}
            </span>
            <span className="text-xs text-slate-400 font-mono">/ 4 Criteria Met</span>
          </div>

          <div className="text-[11px] text-slate-400 pt-2 border-t border-[#00F0FF]/15 flex justify-between font-mono">
            <span>NCEP CRITERIA:</span>
            <span className="text-[#00F0FF]">BMI, Gluc, Chol, BP</span>
          </div>
        </div>

        {/* Pulsatility & BSA Card */}
        <div className="bg-[#080d26]/80 border border-[#00F0FF]/30 rounded-lg p-4 space-y-3 relative overflow-hidden backdrop-blur-md shadow-lg flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#00F0FF]" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono text-[#00F0FF] uppercase flex items-center gap-1.5">
              <Waves className="w-3.5 h-3.5 text-[#00F0FF]" /> Vascular Elasticity
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#00F0FF]/40 text-[#00F0FF] font-bold">
              HEMODYNAMICS
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 my-1">
            <div>
              <div className="text-[10px] text-slate-400 font-mono">PULSATILITY INDEX</div>
              <div className="text-xl font-bold font-mono text-white">
                {pulsatility_index !== undefined ? pulsatility_index : (pulse_pressure / Math.max(1, metrics.pulse_pressure + metrics.map)).toFixed(3)}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-mono">BODY SURFACE (BSA)</div>
              <div className="text-xl font-bold font-mono text-white">
                {bsa !== undefined ? `${bsa} m²` : 'N/A'}
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 pt-2 border-t border-[#00F0FF]/15 flex justify-between font-mono">
            <span>AORTIC ELASTICITY:</span>
            <span className="text-[#00F0FF]">PP / Systolic BP</span>
          </div>
        </div>
      </div>
    </div>
  );
};
