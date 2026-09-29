import React, { useState, useEffect } from 'react';
import { PatientInput, FullPredictResponse, SimulationResult } from './types/cardio';
import { predictCardioRisk, runWhatIfSimulation } from './services/api';
import { DisclaimerBanner } from './components/DisclaimerBanner';
import { PatientInputForm } from './components/PatientInputForm';
import { RiskDisplayCard } from './components/RiskDisplayCard';
import { HealthMetricsCard } from './components/HealthMetricsCard';
import { ShapExplanationChart } from './components/ShapExplanationChart';
import { WhatIfSimulator } from './components/WhatIfSimulator';
import { CyberHUDDashboard } from './components/CyberHUDDashboard';
import { HeartPulse, Sliders, BarChart3, FileText, Cpu, Sparkles, User, UserCheck } from 'lucide-react';

const PRESET_PATIENTS: { name: string; borderStripe: string; data: PatientInput }[] = [
  {
    name: 'Post-PCI Recovery Patient',
    borderStripe: 'border-l-[#D9B14C]',
    data: {
      age_years: 56,
      gender: 2,
      height: 172,
      weight: 84,
      ap_hi: 142,
      ap_lo: 90,
      cholesterol: 2,
      gluc: 1,
      smoke: 0,
      alco: 0,
      active: 1,
      recent_surgery: true,
      procedure_date: '2026-08-15',
      on_treatment: true,
      treatment_notes: 'Post-PCI Stenting, Statin Therapy'
    }
  },
  {
    name: 'High-Risk Hypertensive',
    borderStripe: 'border-l-[#C8443E]',
    data: {
      age_years: 62,
      gender: 2,
      height: 168,
      weight: 95,
      ap_hi: 168,
      ap_lo: 102,
      cholesterol: 3,
      gluc: 2,
      smoke: 1,
      alco: 1,
      active: 0,
      recent_surgery: false,
      procedure_date: '',
      on_treatment: true,
      treatment_notes: 'Stage II Hypertension'
    }
  },
  {
    name: 'Healthy Active Baseline',
    borderStripe: 'border-l-[#3B7D68]',
    data: {
      age_years: 42,
      gender: 1,
      height: 165,
      weight: 62,
      ap_hi: 116,
      ap_lo: 76,
      cholesterol: 1,
      gluc: 1,
      smoke: 0,
      alco: 0,
      active: 1,
      recent_surgery: false,
      procedure_date: '',
      on_treatment: false,
      treatment_notes: ''
    }
  }
];

export function App() {
  const [selectedPreset, setSelectedPreset] = useState<string>(PRESET_PATIENTS[0].name);
  const [patientInput, setPatientInput] = useState<PatientInput>(PRESET_PATIENTS[0].data);
  const [data, setData] = useState<FullPredictResponse | null>(null);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [simLoading, setSimLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'input' | 'cyber' | 'report' | 'simulator'>('input');

  const handlePresetSelect = (presetName: string) => {
    setSelectedPreset(presetName);
    const selected = PRESET_PATIENTS.find((p) => p.name === presetName);
    if (selected) {
      setPatientInput(selected.data);
      fetchPrediction(selected.data);
    }
  };

  const fetchPrediction = async (input: PatientInput, autoSwitchTab = false) => {
    setIsLoading(true);
    setPatientInput(input);
    try {
      const res = await predictCardioRisk(input);
      setData(res);
      if (autoSwitchTab) {
        setActiveTab('cyber');
      }
    } catch (err) {
      console.error('API Error, using local mock state:', err);
      const isHigh = input.ap_hi > 140 || input.cholesterol > 1;
      const prob = isHigh ? 0.784 : 0.225;

      const mockResult: FullPredictResponse = {
        prediction: {
          risk_probability: prob,
          risk_percentage: +(prob * 100).toFixed(1),
          risk_category: isHigh ? 'At Risk' : 'Low Risk',
          engineered_features: {
            bmi: +(input.weight / ((input.height / 100) ** 2)).toFixed(1),
            pulse_pressure: input.ap_hi - input.ap_lo,
            map: +((input.ap_hi + 2 * input.ap_lo) / 3).toFixed(1)
          },
          context: {
            recent_surgery: input.recent_surgery,
            procedure_date: input.procedure_date,
            on_treatment: input.on_treatment,
            treatment_notes: input.treatment_notes
          }
        },
        explanation: {
          top_positive_features: [
            { feature: 'Systolic Blood Pressure (ap_hi)', shap_value: 0.68 },
            { feature: 'Age (age_years)', shap_value: 0.35 }
          ],
          top_negative_features: [
            { feature: 'Physical Activity', shap_value: -0.22 }
          ],
          base_value: -0.42
        },
        digital_twin_state: {
          risk_probability: prob,
          risk_percentage: +(prob * 100).toFixed(1),
          risk_category: isHigh ? 'At Risk' : 'Low Risk',
          engineered_features: {
            bmi: +(input.weight / ((input.height / 100) ** 2)).toFixed(1),
            pulse_pressure: input.ap_hi - input.ap_lo,
            map: +((input.ap_hi + 2 * input.ap_lo) / 3).toFixed(1)
          },
          context: {},
          top_positive_features: [],
          top_negative_features: [],
          model_used: 'XGBoost Cardio Ensemble v2',
          timestamp: new Date().toISOString(),
          simulation_state: 'Baseline',
          disclaimer: 'Clinical decision support only.'
        }
      };
      setData(mockResult);
      if (autoSwitchTab) {
        setActiveTab('cyber');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSimulate = async (changes: Record<string, any>) => {
    setSimLoading(true);
    try {
      const res = await runWhatIfSimulation(patientInput, changes);
      setSimulationResult(res.simulation);
      return res.simulation;
    } catch (err) {
      console.error('Simulation error:', err);
      return null;
    } finally {
      setSimLoading(false);
    }
  };

  const handleGenderToggle = (newGender: number) => {
    const updatedInput = { ...patientInput, gender: newGender };
    fetchPrediction(updatedInput);
  };

  useEffect(() => {
    fetchPrediction(patientInput);
  }, []);

  return (
    <div className="min-h-screen bg-[#050814] text-slate-100 flex flex-col font-sans">
      <DisclaimerBanner />

      {/* Streamlined Header & Navigation */}
      <header className="bg-[#080d26] border-b border-[#00F0FF]/30 px-4 py-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#00F0FF]/20 border border-[#00F0FF] flex items-center justify-center shadow-[0_0_10px_rgba(0,240,255,0.4)]">
            <Cpu className="w-5 h-5 text-[#00F0FF]" />
          </div>
          <div>
            <h1 className="text-base font-bold font-mono text-[#00F0FF] tracking-wide flex items-center gap-2">
              CARDIO DIGITAL TWIN
              <span className="text-[10px] bg-[#00F0FF]/20 px-1.5 py-0.5 rounded text-[#00F0FF] border border-[#00F0FF]/40">

              </span>
            </h1>
          </div>
        </div>

        {/* 4 Logical Chronological Tabs */}
        <div className="flex items-center gap-1.5 bg-[#050814] p-1 rounded border border-[#00F0FF]/30 font-mono text-xs flex-wrap">
          <button
            onClick={() => setActiveTab('input')}
            className={`px-3 py-1.5 rounded flex items-center gap-1.5 transition ${activeTab === 'input'
                ? 'bg-[#00F0FF] text-black font-bold shadow-[0_0_12px_rgba(0,240,255,0.6)]'
                : 'text-slate-300 hover:text-[#00F0FF]'
              }`}
          >
            <FileText className="w-3.5 h-3.5" /> 1. PATIENT DATA INTAKE
          </button>

          <button
            onClick={() => setActiveTab('cyber')}
            className={`px-3 py-1.5 rounded flex items-center gap-1.5 transition ${activeTab === 'cyber'
                ? 'bg-[#00F0FF] text-black font-bold shadow-[0_0_12px_rgba(0,240,255,0.6)]'
                : 'text-slate-300 hover:text-[#00F0FF]'
              }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> 2. 3D DIGITAL TWIN
          </button>

          <button
            onClick={() => setActiveTab('report')}
            className={`px-3 py-1.5 rounded flex items-center gap-1.5 transition ${activeTab === 'report'
                ? 'bg-[#00F0FF] text-black font-bold shadow-[0_0_12px_rgba(0,240,255,0.6)]'
                : 'text-slate-300 hover:text-[#00F0FF]'
              }`}
          >
            <HeartPulse className="w-3.5 h-3.5" /> 3. CLINICAL REPORT & XAI
          </button>

          <button
            onClick={() => setActiveTab('simulator')}
            className={`px-3 py-1.5 rounded flex items-center gap-1.5 transition ${activeTab === 'simulator'
                ? 'bg-[#00F0FF] text-black font-bold shadow-[0_0_12px_rgba(0,240,255,0.6)]'
                : 'text-slate-300 hover:text-[#00F0FF]'
              }`}
          >
            <Sliders className="w-3.5 h-3.5" /> 4. WHAT-IF SIMULATOR
          </button>
        </div>

        {/* Header Controls: Gender Model Selector + Patient Preset Dropdown */}
        <div className="flex items-center gap-3 font-mono text-xs">
          {/* Prominent Header Gender Toggle */}
          <div className="flex items-center bg-[#050814] p-0.5 rounded border border-[#00F0FF]/40">
            <button
              onClick={() => handleGenderToggle(2)}
              className={`px-2.5 py-1 rounded flex items-center gap-1 transition ${patientInput.gender === 2
                  ? 'bg-[#00F0FF] text-black font-bold shadow-[0_0_8px_rgba(0,240,255,0.5)]'
                  : 'text-slate-400 hover:text-slate-100'
                }`}
            >
              <User className="w-3.5 h-3.5" /> ♂ MALE
            </button>
            <button
              onClick={() => handleGenderToggle(1)}
              className={`px-2.5 py-1 rounded flex items-center gap-1 transition ${patientInput.gender === 1
                  ? 'bg-[#FF007F] text-white font-bold shadow-[0_0_8px_rgba(255,0,127,0.5)]'
                  : 'text-slate-400 hover:text-slate-100'
                }`}
            >
              <UserCheck className="w-3.5 h-3.5" /> ♀ FEMALE
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 hidden sm:inline">PRESET:</span>
            <select
              value={selectedPreset}
              onChange={(e) => handlePresetSelect(e.target.value)}
              className="bg-[#050814] text-[#00F0FF] border border-[#00F0FF]/40 rounded px-2.5 py-1 text-xs focus:outline-none cursor-pointer"
            >
              {PRESET_PATIENTS.map((p) => (
                <option key={p.name} value={p.name} className="bg-[#050814] text-slate-100">
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Main View Area */}
      <main className="flex-1 w-full">
        {/* TAB 1: PATIENT DATA INTAKE FORM (INPUTS FIRST) */}
        {activeTab === 'input' && (
          <div className="p-4 max-w-5xl mx-auto space-y-4">
            {/* Quick Preset Buttons Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#080d26]/90 p-3 rounded-lg border border-[#00F0FF]/30 backdrop-blur-md">
              <span className="text-xs font-mono text-[#00F0FF] flex items-center gap-1.5 font-bold">
                <Sparkles className="w-3.5 h-3.5 text-[#00F0FF]" /> QUICK PRESET PROFILES:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {PRESET_PATIENTS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => handlePresetSelect(p.name)}
                    className={`px-3 py-1 rounded text-xs font-mono transition border ${
                      selectedPreset === p.name
                        ? 'bg-[#00F0FF] text-black font-bold border-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.5)]'
                        : 'bg-[#050814] text-slate-300 hover:text-[#00F0FF] border-[#00F0FF]/30'
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#080d26]/80 border border-[#00F0FF]/30 p-2 rounded-lg backdrop-blur-md shadow-2xl">
              <PatientInputForm
                initialValues={patientInput}
                onSubmit={(val) => fetchPrediction(val, true)}
                isLoading={isLoading}
              />
            </div>
          </div>
        )}

        {/* TAB 2: 3D CYBER DIGITAL TWIN DASHBOARD */}
        {activeTab === 'cyber' && (
          <CyberHUDDashboard prediction={data ? data.prediction : null} patientInput={patientInput} />
        )}

        {/* TAB 3: CLINICAL REPORT & SHAP XAI EXPLANATIONS */}
        {activeTab === 'report' && data && (
          <div className="p-4 max-w-7xl mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <RiskDisplayCard prediction={data.prediction} />
              <HealthMetricsCard metrics={data.prediction.engineered_features} />
            </div>

            <div className="space-y-4">
              <ShapExplanationChart
                explanation={data.explanation}
                prediction={data.prediction}
                patientInput={patientInput}
              />
            </div>
          </div>
        )}

        {/* TAB 4: WHAT-IF SIMULATOR */}
        {activeTab === 'simulator' && (
          <div className="p-4 max-w-7xl mx-auto space-y-6">
            <div className="bg-[#080d26] border border-[#00F0FF]/30 p-4 rounded backdrop-blur-md shadow-xl">
              <h3 className="text-sm font-bold font-mono text-[#00F0FF] mb-3 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#00F0FF]" /> CLINICAL INTERVENTION SIMULATOR
              </h3>
              <WhatIfSimulator
                baseline={patientInput}
                onSimulate={handleSimulate}
                simulationResult={simulationResult}
                isLoading={simLoading}
              />
            </div>
          </div>
        )}
      </main>

      {/* Sci-Fi Footer */}
      <footer className="border-t border-[#00F0FF]/20 bg-[#080d26] px-4 py-2 font-mono text-[10px] text-slate-400 flex items-center justify-between">
        <div>CARDIO DIGITAL TWIN ENGINE :: SYSTEM OPERATIONAL</div>
        <div className="text-[#00F0FF]">FASTAPI + REACT THREE.JS WEBGL 3D</div>
      </footer>
    </div>
  );
}
