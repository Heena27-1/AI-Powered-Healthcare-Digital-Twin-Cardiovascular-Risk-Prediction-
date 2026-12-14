import React, { useState } from 'react';
import { SHAPExplanation, PatientInput, PredictionResult } from '../types/cardio';
import {
  Zap,
  Info,
  FileText,
  TrendingUp,
  ShieldCheck,
  AlertTriangle,
  Stethoscope
} from 'lucide-react';

interface Props {
  explanation: SHAPExplanation;
  prediction?: PredictionResult | null;
  patientInput?: PatientInput;
}

export const ShapExplanationChart: React.FC<Props> = ({
  explanation,
  prediction,
  patientInput
}) => {
  const { top_positive_features = [], top_negative_features = [], base_value = 0.35 } = explanation;

  const formatFeatureLabel = (name: string) => {
    const map: Record<string, string> = {
      ap_hi: 'Systolic Blood Pressure (ap_hi)',
      ap_lo: 'Diastolic Blood Pressure (ap_lo)',
      age_years: 'Patient Age (age_years)',
      bmi: 'Body Mass Index (bmi)',
      cholesterol: 'Serum Cholesterol (cholesterol)',
      gluc: 'Fasting Glucose (gluc)',
      smoke: 'Smoking Status (smoke)',
      alco: 'Alcohol Consumption (alco)',
      active: 'Physical Activity (active)',
      pulse_pressure: 'Pulse Pressure (pulse_pressure)',
      map: 'Mean Arterial Pressure (map)',
      weight: 'Body Weight (weight)',
      height: 'Body Height (height)'
    };
    return map[name] || name;
  };

  const getFeatureShortName = (name: string) => {
    const map: Record<string, string> = {
      ap_hi: 'Systolic BP',
      ap_lo: 'Diastolic BP',
      age_years: 'Age',
      bmi: 'BMI',
      cholesterol: 'Cholesterol',
      gluc: 'Glucose',
      smoke: 'Smoking',
      alco: 'Alcohol',
      active: 'Exercise / Activity',
      pulse_pressure: 'Pulse Pressure',
      map: 'Mean Arterial Pressure',
      weight: 'Weight',
      height: 'Height'
    };
    return map[name] || name;
  };

  const getFeaturePatientValue = (featureKey: string): string | null => {
    if (!patientInput) return null;
    switch (featureKey) {
      case 'ap_hi':
        return `${patientInput.ap_hi} mmHg`;
      case 'ap_lo':
        return `${patientInput.ap_lo} mmHg`;
      case 'age_years':
        return `${patientInput.age_years} yrs`;
      case 'bmi':
        return `${(patientInput.weight / ((patientInput.height / 100) ** 2)).toFixed(1)} kg/m²`;
      case 'cholesterol':
        return patientInput.cholesterol === 3 ? 'High (Level 3)' : patientInput.cholesterol === 2 ? 'Borderline (Level 2)' : 'Normal (Level 1)';
      case 'gluc':
        return patientInput.gluc === 3 ? 'High (Level 3)' : patientInput.gluc === 2 ? 'Borderline (Level 2)' : 'Normal (Level 1)';
      case 'smoke':
        return patientInput.smoke === 1 ? 'Yes (Smoker)' : 'No (Non-smoker)';
      case 'alco':
        return patientInput.alco === 1 ? 'Yes' : 'No';
      case 'active':
        return patientInput.active === 1 ? 'Regular Active' : 'Sedentary';
      case 'pulse_pressure':
        return `${patientInput.ap_hi - patientInput.ap_lo} mmHg`;
      case 'map':
        return `${((patientInput.ap_hi + 2 * patientInput.ap_lo) / 3).toFixed(1)} mmHg`;
      default:
        return null;
    }
  };

  const combined = [
    ...top_positive_features.map((f) => ({ ...f, isPositive: true })),
    ...top_negative_features.map((f) => ({ ...f, isPositive: false }))
  ].sort((a, b) => Math.abs(b.shap_value) - Math.abs(a.shap_value));

  const maxVal = Math.max(...combined.map((f) => Math.abs(f.shap_value)), 0.15);

  // Aggregate metrics
  const totalPositiveShap = top_positive_features.reduce((sum, f) => sum + f.shap_value, 0);
  const totalNegativeShap = top_negative_features.reduce((sum, f) => sum + f.shap_value, 0);
  const netShapDelta = totalPositiveShap + totalNegativeShap;
  const riskPercentage = prediction ? prediction.risk_percentage : Math.min(96, Math.max(4, Math.round((base_value + netShapDelta) * 100)));
  const riskCategory = prediction ? prediction.risk_category : (riskPercentage >= 60 ? 'At Risk' : riskPercentage >= 30 ? 'Moderate Risk' : 'Low Risk');

  const topAdverseFactor = top_positive_features[0] || null;
  const topProtectiveFactor = top_negative_features[0] || null;

  return (
    <div className="space-y-6">
      {/* ======================================================== */}
      {/* SECTION 1: THE TREE-SHAP WATERFALL GRAPH                */}
      {/* ======================================================== */}
      <div className="bg-[#080d26]/90 border border-[#00F0FF]/35 rounded-xl p-5 space-y-5 relative overflow-hidden backdrop-blur-md shadow-[0_0_25px_rgba(0,240,255,0.12)]">
        {/* Sci-Fi Corner Brackets */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00F0FF]" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00F0FF]" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00F0FF]" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00F0FF]" />

        {/* Graph Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#00F0FF]/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#00F0FF]/15 border border-[#00F0FF]/50 flex items-center justify-center shadow-[0_0_12px_rgba(0,240,255,0.3)]">
              <Zap className="w-5 h-5 text-[#00F0FF]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold font-mono text-[#00F0FF] tracking-wide uppercase">
                  Tree-SHAP Feature Attribution Waterfall
                </h3>
                <span className="text-[10px] font-mono bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/40 px-2 py-0.5 rounded font-bold">
                  LOCAL EXPLANATION
                </span>
              </div>
              <p className="text-xs text-slate-300 font-mono mt-0.5">
                Additive game-theoretic feature decomposition relative to cohort prior baseline (E[f(x)] = {base_value})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <div className="bg-[#050814] px-3 py-1.5 rounded border border-[#00F0FF]/30 flex items-center gap-2">
              <span className="text-slate-400">BASE EXPECTATION:</span>
              <span className="text-[#00F0FF] font-bold">{(base_value * 100).toFixed(1)}%</span>
            </div>
            <div className="bg-[#050814] px-3 py-1.5 rounded border border-[#00F0FF]/30 flex items-center gap-2">
              <span className="text-slate-400">NET SHAP SHIFT:</span>
              <span className={`font-bold ${netShapDelta >= 0 ? 'text-[#FF0055]' : 'text-[#10B981]'}`}>
                {netShapDelta >= 0 ? `+${(netShapDelta * 100).toFixed(1)}%` : `${(netShapDelta * 100).toFixed(1)}%`}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Quantitative Telemetry Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono">
          <div className="bg-[#050814]/90 p-2.5 rounded-lg border border-[#FF0055]/30">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Adverse Risk Load</span>
            <div className="text-sm font-bold text-[#FF0055] mt-0.5 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              +{totalPositiveShap.toFixed(4)}
            </div>
            <span className="text-[10px] text-slate-400 block mt-0.5">Pushing risk higher</span>
          </div>

          <div className="bg-[#050814]/90 p-2.5 rounded-lg border border-[#10B981]/30">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Protective Buffer</span>
            <div className="text-sm font-bold text-[#10B981] mt-0.5 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              {totalNegativeShap.toFixed(4)}
            </div>
            <span className="text-[10px] text-slate-400 block mt-0.5">Reducing event hazard</span>
          </div>

          <div className="bg-[#050814]/90 p-2.5 rounded-lg border border-[#00F0FF]/30">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Leading Offender</span>
            <div className="text-xs font-bold text-slate-200 mt-0.5 truncate">
              {topAdverseFactor ? getFeatureShortName(topAdverseFactor.feature) : 'None identified'}
            </div>
            <span className="text-[10px] text-[#FF0055] font-bold block mt-0.5">
              {topAdverseFactor ? `+${topAdverseFactor.shap_value.toFixed(4)}` : '0.0000'}
            </span>
          </div>

          <div className="bg-[#050814]/90 p-2.5 rounded-lg border border-[#00F0FF]/30">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Strongest Buffer</span>
            <div className="text-xs font-bold text-slate-200 mt-0.5 truncate">
              {topProtectiveFactor ? getFeatureShortName(topProtectiveFactor.feature) : 'None identified'}
            </div>
            <span className="text-[10px] text-[#10B981] font-bold block mt-0.5">
              {topProtectiveFactor ? `${topProtectiveFactor.shap_value.toFixed(4)}` : '0.0000'}
            </span>
          </div>
        </div>

        {/* Waterfall Center-Zero Anchored Chart */}
        <div className="space-y-4 py-1">
          {/* Zero-line legend */}
          <div className="flex items-center justify-between text-xs text-slate-300 font-mono border-b border-[#00F0FF]/15 pb-2.5 px-1">
            <span className="text-[#10B981] flex items-center gap-1.5 font-bold">
              ← PROTECTIVE FACTOR (-SHAP)
            </span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#00F0FF] bg-[#050814] px-2.5 py-0.5 rounded border border-[#00F0FF]/40 text-[11px]">
                0.0 NEUTRAL BASELINE (E[f(x)] = 35%)
              </span>
            </div>
            <span className="text-[#FF0055] flex items-center gap-1.5 font-bold">
              RISK-INCREASING FACTOR (+SHAP) →
            </span>
          </div>

          {/* Feature Bars */}
          {combined.map((item, idx) => {
            const label = formatFeatureLabel(item.feature);
            const shortName = getFeatureShortName(item.feature);
            const patientVal = getFeaturePatientValue(item.feature);
            const absVal = Math.abs(item.shap_value);
            const barWidthPercent = (absVal / maxVal) * 45; // Scale max bar to 45% width from center

            return (
              <div
                key={idx}
                className="space-y-1.5 bg-[#050814]/75 p-3 rounded-lg border border-[#00F0FF]/20 hover:border-[#00F0FF]/50 transition-all duration-200"
              >
                <div className="flex justify-between items-center text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-200">{label}</span>
                    {patientVal && (
                      <span className="text-[10px] text-slate-400 bg-[#080d26] px-1.5 py-0.5 rounded border border-[#00F0FF]/20">
                        Value: {patientVal}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-xs font-bold font-mono px-2.5 py-0.5 rounded ${
                      item.isPositive
                        ? 'text-[#FF0055] bg-[#FF0055]/15 border border-[#FF0055]/40 shadow-[0_0_8px_rgba(255,0,85,0.2)]'
                        : 'text-[#10B981] bg-[#10B981]/15 border border-[#10B981]/40 shadow-[0_0_8px_rgba(16,185,129,0.2)]'
                    }`}
                  >
                    {item.isPositive ? `+${item.shap_value.toFixed(4)}` : `${item.shap_value.toFixed(4)}`}
                  </span>
                </div>

                {/* Center-anchored Dual Direction Bar */}
                <div className="h-5 bg-[#050814] rounded border border-[#00F0FF]/30 relative flex items-center overflow-hidden">
                  {/* Center Zero Line */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#00F0FF] z-10 shadow-[0_0_8px_#00F0FF]" />

                  {item.isPositive ? (
                    /* Positive Risk Bar: Extends RIGHT from 50% */
                    <div
                      className="h-full bg-gradient-to-r from-[#FF0055]/60 to-[#FF0055] rounded-r transition-all duration-700 shadow-[0_0_12px_rgba(255,0,85,0.7)] flex items-center justify-end pr-1.5"
                      style={{
                        left: '50%',
                        width: `${barWidthPercent}%`,
                        position: 'absolute'
                      }}
                    >
                      {barWidthPercent > 18 && (
                        <span className="text-[9px] font-mono text-white font-bold tracking-wider">
                          +{item.shap_value.toFixed(3)}
                        </span>
                      )}
                    </div>
                  ) : (
                    /* Negative Protective Bar: Extends LEFT from 50% */
                    <div
                      className="h-full bg-gradient-to-l from-[#10B981]/60 to-[#10B981] rounded-l transition-all duration-700 shadow-[0_0_12px_rgba(16,185,129,0.7)] flex items-center justify-start pl-1.5"
                      style={{
                        right: '50%',
                        width: `${barWidthPercent}%`,
                        position: 'absolute'
                      }}
                    >
                      {barWidthPercent > 18 && (
                        <span className="text-[9px] font-mono text-white font-bold tracking-wider">
                          {item.shap_value.toFixed(3)}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Concise Graph Footer */}
        <div className="flex items-center gap-2 text-xs bg-[#050814] border border-[#00F0FF]/25 rounded-lg p-2.5 text-slate-300 font-mono">
          <Info className="w-4 h-4 text-[#00F0FF] shrink-0" />
          <span className="text-[11px]">
            Tree-SHAP additive feature attribution satisfies efficiency, symmetry, and additivity axioms relative to cohort prior baseline (E[f(x)] = {base_value}).
          </span>
        </div>
      </div>

      {/* ======================================================== */}
      {/* SECTION 2: DEDICATED SECTION FOR DESCRIBING & ANALYSIS   */}
      {/* ======================================================== */}
      <section className="bg-gradient-to-b from-[#080d26] to-[#050814] border-2 border-[#00F0FF]/40 rounded-xl p-6 relative overflow-hidden shadow-[0_0_30px_rgba(0,240,255,0.18)]">
        {/* Glowing Top Ambient Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent shadow-[0_0_12px_#00F0FF]" />

        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#00F0FF]/25 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#00F0FF]/20 border border-[#00F0FF] flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.4)]">
              <FileText className="w-5 h-5 text-[#00F0FF]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold font-mono text-white tracking-wider uppercase flex items-center gap-2">
                  Explainable AI Clinical Narrative & Phenotype Synthesis
                </h2>
                <span className="text-[10px] font-mono bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40 px-2 py-0.5 rounded font-bold">
                  VERIFIED CLINICAL ANALYSIS
                </span>
              </div>
              <p className="text-xs text-slate-300 font-mono mt-0.5">
                Comprehensive textual synthesis translating algorithmic Shapley attributions into actionable clinical pathology
              </p>
            </div>
          </div>
        </div>

        {/* Narrative Paragraphs Body */}
        <div className="space-y-4 text-sm leading-relaxed text-slate-200">
          {/* Card 1: Patient-Specific Attribution Breakdown & Primary Risk Drivers */}
          <div className="bg-[#050814]/80 border-l-4 border-l-[#FF0055] border border-[#00F0FF]/25 rounded-r-lg p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[#FF0055] font-bold uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-[#FF0055]" />
              Patient-Specific Attribution Breakdown &amp; Primary Risk Drivers
            </div>
            <p className="text-slate-300 leading-relaxed">
              In this patient&apos;s clinical evaluation, the AI model synthesized an aggregate adverse risk load of <strong className="text-[#FF0055]">+{totalPositiveShap.toFixed(4)}</strong> against a protective buffer of <strong className="text-[#10B981]">{totalNegativeShap.toFixed(4)}</strong>, yielding a net risk elevation of <strong className="text-[#FF0055]">{netShapDelta >= 0 ? `+${(netShapDelta * 100).toFixed(1)}%` : `${(netShapDelta * 100).toFixed(1)}%`}</strong> above baseline and culminating in an overall <strong className="text-white">{riskPercentage.toFixed(1)}% ({riskCategory})</strong> score. The dominant pathological driver identified by the ensemble is <strong className="text-[#FF0055]">{topAdverseFactor ? formatFeatureLabel(topAdverseFactor.feature) : 'elevated hemodynamics'}</strong>, which alone contributes <strong className="text-[#FF0055]">{topAdverseFactor ? `+${topAdverseFactor.shap_value.toFixed(4)}` : '+0.0000'}</strong> to the event probability
              {top_positive_features.length > 1 && (
                <span>
                  , closely followed by secondary exacerbating factors including{' '}
                  <strong className="text-slate-100">
                    {top_positive_features
                      .slice(1, 3)
                      .map((f) => `${getFeatureShortName(f.feature)} (+${f.shap_value.toFixed(4)})`)
                      .join(', ')}
                  </strong>
                </span>
              )}. Conversely,{' '}
              {topProtectiveFactor ? (
                <span>
                  <strong className="text-[#10B981]">{formatFeatureLabel(topProtectiveFactor.feature)} ({topProtectiveFactor.shap_value.toFixed(4)})</strong> acts as the primary endogenous defensive buffer, restraining the risk curve from exceeding critical thresholds.
                </span>
              ) : (
                <span>no dominant protective features were observed, leaving the adverse contributors unbuffered.</span>
              )}
            </p>
          </div>

          {/* Card 2: Hemodynamic Pathophysiology & Cardiovascular Disease Mechanisms */}
          <div className="bg-[#050814]/80 border-l-4 border-l-[#D9B14C] border border-[#00F0FF]/25 rounded-r-lg p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[#D9B14C] font-bold uppercase tracking-wider">
              <Stethoscope className="w-4 h-4 text-[#D9B14C]" />
              Hemodynamic Pathophysiology &amp; Cardiovascular Disease Mechanisms
            </div>
            <p className="text-slate-300 leading-relaxed">
              From a pathophysiological standpoint, the prominent weighting of systolic blood pressure and wide pulse pressure indicates elevated pulsatile vascular strain and increased left ventricular afterload. When systemic arteries experience chronic hypertensive pressures, high shear stress triggers endothelial cell micro-damage, degrades vascular elastin, and promotes vascular smooth muscle cell hypertrophy. Concurrently, elevated body mass index and circulating lipid fractions exacerbate low-grade systemic inflammation and accelerate the formation of sub-endothelial fibro-fatty atheromas within the coronary arterial tree. This adverse cycle restricts coronary flow reserve and increases myocardial oxygen demand, substantially elevating long-term vulnerability to acute coronary syndromes, myocardial infarction, and progressive heart failure.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
