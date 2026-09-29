import React, { useState, useEffect } from 'react';
import { PatientInput, SimulationResult } from '../types/cardio';
import { Sliders, RefreshCw, Zap, TrendingDown, TrendingUp, Activity } from 'lucide-react';

interface Props {
  baseline: PatientInput;
  onSimulate: (changes: Record<string, any>) => Promise<SimulationResult | null>;
  simulationResult: SimulationResult | null;
  isLoading: boolean;
}

export const WhatIfSimulator: React.FC<Props> = ({
  baseline,
  onSimulate,
  simulationResult,
  isLoading
}) => {
  const [targetSbp, setTargetSbp] = useState<number>(baseline.ap_hi);
  const [targetDbp, setTargetDbp] = useState<number>(baseline.ap_lo);
  const [targetWeight, setTargetWeight] = useState<number>(baseline.weight);
  const [targetActive, setTargetActive] = useState<number>(baseline.active);
  const [targetSmoke, setTargetSmoke] = useState<number>(baseline.smoke);
  const [targetChol, setTargetChol] = useState<number>(baseline.cholesterol);

  useEffect(() => {
    setTargetSbp(baseline.ap_hi);
    setTargetDbp(baseline.ap_lo);
    setTargetWeight(baseline.weight);
    setTargetActive(baseline.active);
    setTargetSmoke(baseline.smoke);
    setTargetChol(baseline.cholesterol);
  }, [baseline]);

  const handleRunSimulation = () => {
    const changes: Record<string, any> = {};
    if (targetSbp !== baseline.ap_hi) changes.ap_hi = targetSbp;
    if (targetDbp !== baseline.ap_lo) changes.ap_lo = targetDbp;
    if (targetWeight !== baseline.weight) changes.weight = targetWeight;
    if (targetActive !== baseline.active) changes.active = targetActive;
    if (targetSmoke !== baseline.smoke) changes.smoke = targetSmoke;
    if (targetChol !== baseline.cholesterol) changes.cholesterol = targetChol;

    onSimulate(changes);
  };

  const handleReset = () => {
    setTargetSbp(baseline.ap_hi);
    setTargetDbp(baseline.ap_lo);
    setTargetWeight(baseline.weight);
    setTargetActive(baseline.active);
    setTargetSmoke(baseline.smoke);
    setTargetChol(baseline.cholesterol);
  };

  return (
    <div className="bg-[#080d26]/80 border border-[#00F0FF]/30 rounded-lg p-5 space-y-5 relative overflow-hidden backdrop-blur-md shadow-[0_0_20px_rgba(0,240,255,0.15)]">
      {/* Sci-Fi Corner Brackets */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00F0FF]" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00F0FF]" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00F0FF]" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00F0FF]" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#00F0FF]/20 pb-3 gap-3">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-[#00F0FF]" />
          <div>
            <h3 className="text-sm font-bold font-mono text-[#00F0FF] tracking-wider uppercase">
              What-If Counterfactual Intervention Matrix
            </h3>
            <p className="text-[11px] text-slate-400 font-mono">
              Simulate modifiable lifestyle & hemodynamic parameters to compute model risk delta
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono">
          <button
            onClick={handleReset}
            className="text-xs text-slate-300 bg-[#050814] border border-[#00F0FF]/30 hover:border-[#00F0FF] px-3 py-1.5 rounded transition flex items-center gap-1 font-bold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#00F0FF]" />
            RESET BASELINE
          </button>
          <button
            onClick={handleRunSimulation}
            disabled={isLoading}
            className="flex items-center gap-1.5 bg-[#00F0FF] hover:bg-[#70F8FF] text-black font-bold font-mono text-xs px-4 py-1.5 rounded transition disabled:opacity-50 cursor-pointer shadow-[0_0_12px_rgba(0,240,255,0.5)]"
          >
            <Zap className="w-4 h-4 fill-black" />
            {isLoading ? 'COMPUTING SIMULATION...' : 'RUN SIMULATION'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sliders Input Column */}
        <div className="space-y-4 bg-[#050814]/80 border border-[#00F0FF]/30 p-4 rounded-lg">
          <div className="text-xs font-bold font-mono text-[#00F0FF] border-b border-[#00F0FF]/20 pb-2 uppercase tracking-wider flex items-center justify-between">
            <span>Intervention Parameter Controls</span>
            <span className="text-[10px] text-slate-400">REAL-TIME ADJUST</span>
          </div>

          {/* SBP Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Systolic BP (ap_hi)</span>
              <span className="text-[#00F0FF] font-bold bg-[#050814] px-2 py-0.5 rounded border border-[#00F0FF]/30">{targetSbp} mmHg</span>
            </div>
            <input
              type="range"
              min="90"
              max="200"
              value={targetSbp}
              onChange={e => setTargetSbp(Number(e.target.value))}
              className="w-full h-2 bg-[#080d26] rounded-lg appearance-none cursor-pointer accent-[#00F0FF]"
            />
          </div>

          {/* DBP Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Diastolic BP (ap_lo)</span>
              <span className="text-[#00F0FF] font-bold bg-[#050814] px-2 py-0.5 rounded border border-[#00F0FF]/30">{targetDbp} mmHg</span>
            </div>
            <input
              type="range"
              min="60"
              max="130"
              value={targetDbp}
              onChange={e => setTargetDbp(Number(e.target.value))}
              className="w-full h-2 bg-[#080d26] rounded-lg appearance-none cursor-pointer accent-[#00F0FF]"
            />
          </div>

          {/* Weight Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Body Weight (weight)</span>
              <span className="text-[#00F0FF] font-bold bg-[#050814] px-2 py-0.5 rounded border border-[#00F0FF]/30">{targetWeight} kg</span>
            </div>
            <input
              type="range"
              min="45"
              max="140"
              value={targetWeight}
              onChange={e => setTargetWeight(Number(e.target.value))}
              className="w-full h-2 bg-[#080d26] rounded-lg appearance-none cursor-pointer accent-[#00F0FF]"
            />
          </div>

          {/* Selectors */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Physical Activity</label>
              <select
                value={targetActive}
                onChange={e => setTargetActive(Number(e.target.value))}
                className="w-full bg-[#050814] border border-[#00F0FF]/40 rounded px-2.5 py-1.5 text-xs text-[#00F0FF] font-mono focus:outline-none focus:border-[#00F0FF]"
              >
                <option value={1} className="bg-[#050814] text-slate-100">Active (≥150 min/wk)</option>
                <option value={0} className="bg-[#050814] text-slate-100">Sedentary</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Smoking Status</label>
              <select
                value={targetSmoke}
                onChange={e => setTargetSmoke(Number(e.target.value))}
                className="w-full bg-[#050814] border border-[#00F0FF]/40 rounded px-2.5 py-1.5 text-xs text-[#00F0FF] font-mono focus:outline-none focus:border-[#00F0FF]"
              >
                <option value={0} className="bg-[#050814] text-slate-100">Non-Smoker</option>
                <option value={1} className="bg-[#050814] text-slate-100">Active Smoker</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Matrix Column */}
        <div className="bg-[#050814]/80 border border-[#00F0FF]/30 p-4 rounded-lg space-y-4 flex flex-col justify-between">
          <div className="text-xs font-bold font-mono text-[#00F0FF] border-b border-[#00F0FF]/20 pb-2 uppercase tracking-wider flex items-center justify-between">
            <span>Counterfactual Telemetry Matrix</span>
            <span className="text-[10px] text-slate-400">MODEL SHIFT</span>
          </div>

          {simulationResult ? (
            <div className="space-y-4 flex-1 flex flex-col justify-center py-2">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-[#080d26] border border-[#00F0FF]/25 rounded-lg p-3 space-y-1">
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Baseline Risk</div>
                  <div className="text-2xl font-extrabold text-white font-mono drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
                    {simulationResult.baseline.risk_percentage.toFixed(1)}%
                  </div>
                </div>

                <div className="bg-[#080d26] border border-[#00F0FF]/25 rounded-lg p-3 space-y-1">
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Simulated Risk</div>
                  <div className="text-2xl font-extrabold text-[#00F0FF] font-mono drop-shadow-[0_0_8px_rgba(0,240,255,0.6)]">
                    {simulationResult.simulated.risk_percentage.toFixed(1)}%
                  </div>
                </div>
              </div>

              {/* Delta Box */}
              <div className="bg-[#080d26] border border-[#00F0FF]/30 rounded-lg p-3 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#00F0FF]" /> Net Risk Shift (Delta):
                </span>
                <span className={`text-base font-extrabold font-mono px-3 py-1 rounded flex items-center gap-1 ${
                  simulationResult.risk_delta_percentage < 0
                    ? 'text-[#10B981] bg-[#10B981]/20 border border-[#10B981]/50 shadow-[0_0_10px_rgba(16,185,129,0.4)]'
                    : 'text-[#FF0055] bg-[#FF0055]/20 border border-[#FF0055]/50 shadow-[0_0_10px_rgba(255,0,85,0.4)]'
                }`}>
                  {simulationResult.risk_delta_percentage < 0 ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                  {simulationResult.risk_delta_percentage < 0
                    ? `${simulationResult.risk_delta_percentage.toFixed(1)}%`
                    : `+${simulationResult.risk_delta_percentage.toFixed(1)}%`}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 text-slate-400 flex-1 flex flex-col items-center justify-center font-mono">
              <Sliders className="w-8 h-8 text-[#00F0FF] mb-2 animate-pulse" />
              <p className="text-xs text-slate-300">Adjust intervention parameters above and click "RUN SIMULATION".</p>
            </div>
          )}

          <div className="text-[11px] text-slate-400 font-mono border-t border-[#00F0FF]/15 pt-2">
            Counterfactual simulations estimate non-causal marginal model probability shifts under parameter perturbations.
          </div>
        </div>
      </div>
    </div>
  );
};


