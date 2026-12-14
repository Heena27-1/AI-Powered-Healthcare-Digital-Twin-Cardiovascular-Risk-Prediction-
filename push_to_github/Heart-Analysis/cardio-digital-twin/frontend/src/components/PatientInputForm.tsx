import React, { useState, useEffect } from 'react';
import { PatientInput } from '../types/cardio';
import { Activity, User, FileText, Cpu, Heart, CheckCircle2 } from 'lucide-react';

interface Props {
  initialValues: PatientInput;
  onSubmit: (values: PatientInput) => void;
  isLoading: boolean;
}

export const PatientInputForm: React.FC<Props> = ({ initialValues, onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<PatientInput>(initialValues);
  const [activeTab, setActiveTab] = useState<'vitals' | 'lifestyle' | 'history'>('vitals');

  useEffect(() => {
    setFormData(initialValues);
  }, [initialValues]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      const numValue = ['age_years', 'gender', 'height', 'weight', 'ap_hi', 'ap_lo', 'cholesterol', 'gluc', 'smoke', 'alco', 'active'].includes(name)
        ? Number(value)
        : value;
      setFormData(prev => ({ ...prev, [name]: numValue }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#080d26]/80 border border-[#00F0FF]/30 rounded-lg p-5 space-y-5 relative overflow-hidden backdrop-blur-md shadow-[0_0_20px_rgba(0,240,255,0.15)]">
      {/* Sci-Fi Corner Brackets */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00F0FF]" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00F0FF]" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00F0FF]" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00F0FF]" />

      {/* EHR Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#00F0FF]/20 pb-4 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#00F0FF]" />
            <h2 className="text-sm font-bold font-mono text-[#00F0FF] tracking-wider uppercase">
              Patient Vitals & Biometric Telemetry Entry
            </h2>
            <span className="text-[10px] font-mono bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/40 px-2 py-0.5 rounded font-bold">
              MRN #884-209-X
            </span>
          </div>
          <p className="text-[11px] text-slate-400 font-mono mt-0.5">Input physical measurements, laboratory panels, and historical context</p>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="bg-[#00F0FF] hover:bg-[#70F8FF] text-black font-bold font-mono text-xs px-5 py-2 rounded transition disabled:opacity-50 cursor-pointer shadow-[0_0_12px_rgba(0,240,255,0.5)] flex items-center justify-center gap-2"
        >
          <Activity className="w-4 h-4 text-black" />
          {isLoading ? 'COMPUTING MODEL...' : 'RE-CALCULATE MODEL RISK'}
        </button>
      </div>

      {/* Segmented Tab Navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#00F0FF]/20 pb-3 font-mono text-xs">
        <button
          type="button"
          onClick={() => setActiveTab('vitals')}
          className={`px-3.5 py-1.5 rounded transition flex items-center gap-1.5 font-bold ${
            activeTab === 'vitals'
              ? 'bg-[#00F0FF] text-black shadow-[0_0_10px_rgba(0,240,255,0.5)]'
              : 'bg-[#050814] text-slate-300 border border-[#00F0FF]/30 hover:border-[#00F0FF]'
          }`}
        >
          <Heart className="w-3.5 h-3.5" /> 1. Hemodynamics & Biometrics
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('lifestyle')}
          className={`px-3.5 py-1.5 rounded transition flex items-center gap-1.5 font-bold ${
            activeTab === 'lifestyle'
              ? 'bg-[#00F0FF] text-black shadow-[0_0_10px_rgba(0,240,255,0.5)]'
              : 'bg-[#050814] text-slate-300 border border-[#00F0FF]/30 hover:border-[#00F0FF]'
          }`}
        >
          <Activity className="w-3.5 h-3.5" /> 2. Lifestyle Factors
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('history')}
          className={`px-3.5 py-1.5 rounded transition flex items-center gap-1.5 font-bold ${
            activeTab === 'history'
              ? 'bg-[#00F0FF] text-black shadow-[0_0_10px_rgba(0,240,255,0.5)]'
              : 'bg-[#050814] text-slate-300 border border-[#00F0FF]/30 hover:border-[#00F0FF]'
          }`}
        >
          <FileText className="w-3.5 h-3.5" /> 3. Clinical Context Notes
        </button>
      </div>

      {/* TAB 1: Hemodynamics & Lab Biometrics */}
      {activeTab === 'vitals' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          <div className="bg-[#050814]/80 p-3 rounded border border-[#00F0FF]/25 space-y-1">
            <label className="block font-bold text-slate-300 flex justify-between">
              <span>Systolic BP (ap_hi)</span>
              <span className="text-[#00F0FF]">mmHg</span>
            </label>
            <input
              type="number"
              name="ap_hi"
              value={formData.ap_hi}
              onChange={handleChange}
              min="70"
              max="240"
              required
              className="w-full bg-[#080d26] border border-[#00F0FF]/40 rounded px-3 py-1.5 text-xs text-[#00F0FF] font-bold font-mono focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]"
            />
          </div>

          <div className="bg-[#050814]/80 p-3 rounded border border-[#00F0FF]/25 space-y-1">
            <label className="block font-bold text-slate-300 flex justify-between">
              <span>Diastolic BP (ap_lo)</span>
              <span className="text-[#00F0FF]">mmHg</span>
            </label>
            <input
              type="number"
              name="ap_lo"
              value={formData.ap_lo}
              onChange={handleChange}
              min="40"
              max="160"
              required
              className="w-full bg-[#080d26] border border-[#00F0FF]/40 rounded px-3 py-1.5 text-xs text-[#00F0FF] font-bold font-mono focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]"
            />
          </div>

          <div className="bg-[#050814]/80 p-3 rounded border border-[#00F0FF]/25 space-y-1">
            <label className="block font-bold text-slate-300 flex justify-between">
              <span>Age (years)</span>
              <span className="text-[#00F0FF]">years</span>
            </label>
            <input
              type="number"
              name="age_years"
              value={formData.age_years}
              onChange={handleChange}
              min="18"
              max="100"
              step="0.5"
              required
              className="w-full bg-[#080d26] border border-[#00F0FF]/40 rounded px-3 py-1.5 text-xs text-[#00F0FF] font-bold font-mono focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]"
            />
          </div>

          <div className="bg-[#050814]/80 p-3 rounded border border-[#00F0FF]/25 space-y-1">
            <label className="block font-bold text-slate-300">Biological Sex</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full bg-[#080d26] border border-[#00F0FF]/40 rounded px-3 py-1.5 text-xs text-[#00F0FF] font-bold font-mono focus:outline-none focus:border-[#00F0FF]"
            >
              <option value={1} className="bg-[#050814] text-slate-100">Female (1)</option>
              <option value={2} className="bg-[#050814] text-slate-100">Male (2)</option>
            </select>
          </div>

          <div className="bg-[#050814]/80 p-3 rounded border border-[#00F0FF]/25 space-y-1">
            <label className="block font-bold text-slate-300 flex justify-between">
              <span>Height (cm)</span>
              <span className="text-[#00F0FF]">cm</span>
            </label>
            <input
              type="number"
              name="height"
              value={formData.height}
              onChange={handleChange}
              min="100"
              max="250"
              required
              className="w-full bg-[#080d26] border border-[#00F0FF]/40 rounded px-3 py-1.5 text-xs text-[#00F0FF] font-bold font-mono focus:outline-none focus:border-[#00F0FF]"
            />
          </div>

          <div className="bg-[#050814]/80 p-3 rounded border border-[#00F0FF]/25 space-y-1">
            <label className="block font-bold text-slate-300 flex justify-between">
              <span>Weight (kg)</span>
              <span className="text-[#00F0FF]">kg</span>
            </label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              min="30"
              max="250"
              step="0.5"
              required
              className="w-full bg-[#080d26] border border-[#00F0FF]/40 rounded px-3 py-1.5 text-xs text-[#00F0FF] font-bold font-mono focus:outline-none focus:border-[#00F0FF]"
            />
          </div>

          <div className="bg-[#050814]/80 p-3 rounded border border-[#00F0FF]/25 space-y-1">
            <label className="block font-bold text-slate-300">Serum Cholesterol</label>
            <select
              name="cholesterol"
              value={formData.cholesterol}
              onChange={handleChange}
              className="w-full bg-[#080d26] border border-[#00F0FF]/40 rounded px-3 py-1.5 text-xs text-[#00F0FF] font-bold font-mono focus:outline-none focus:border-[#00F0FF]"
            >
              <option value={1} className="bg-[#050814] text-slate-100">Normal (&lt;200 mg/dL)</option>
              <option value={2} className="bg-[#050814] text-slate-100">Above Normal (200-239)</option>
              <option value={3} className="bg-[#050814] text-slate-100">Well Above Normal (≥240)</option>
            </select>
          </div>

          <div className="bg-[#050814]/80 p-3 rounded border border-[#00F0FF]/25 space-y-1">
            <label className="block font-bold text-slate-300">Fasting Glucose</label>
            <select
              name="gluc"
              value={formData.gluc}
              onChange={handleChange}
              className="w-full bg-[#080d26] border border-[#00F0FF]/40 rounded px-3 py-1.5 text-xs text-[#00F0FF] font-bold font-mono focus:outline-none focus:border-[#00F0FF]"
            >
              <option value={1} className="bg-[#050814] text-slate-100">Normal (&lt;100 mg/dL)</option>
              <option value={2} className="bg-[#050814] text-slate-100">Above Normal (100-125)</option>
              <option value={3} className="bg-[#050814] text-slate-100">Well Above Normal (≥126)</option>
            </select>
          </div>
        </div>
      )}

      {/* TAB 2: Lifestyle Factors */}
      {activeTab === 'lifestyle' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
          <div className="bg-[#050814]/80 p-3.5 rounded border border-[#00F0FF]/25 space-y-1.5">
            <label className="block font-bold text-slate-300">Smoking Status</label>
            <select
              name="smoke"
              value={formData.smoke}
              onChange={handleChange}
              className="w-full bg-[#080d26] border border-[#00F0FF]/40 rounded px-3 py-1.5 text-xs text-[#00F0FF] font-bold font-mono focus:outline-none focus:border-[#00F0FF]"
            >
              <option value={0} className="bg-[#050814] text-slate-100">Non-Smoker (0)</option>
              <option value={1} className="bg-[#050814] text-slate-100">Active Tobacco Smoker (1)</option>
            </select>
          </div>

          <div className="bg-[#050814]/80 p-3.5 rounded border border-[#00F0FF]/25 space-y-1.5">
            <label className="block font-bold text-slate-300">Alcohol Consumption</label>
            <select
              name="alco"
              value={formData.alco}
              onChange={handleChange}
              className="w-full bg-[#080d26] border border-[#00F0FF]/40 rounded px-3 py-1.5 text-xs text-[#00F0FF] font-bold font-mono focus:outline-none focus:border-[#00F0FF]"
            >
              <option value={0} className="bg-[#050814] text-slate-100">No Regular Intake (0)</option>
              <option value={1} className="bg-[#050814] text-slate-100">Regular Alcohol Consumer (1)</option>
            </select>
          </div>

          <div className="bg-[#050814]/80 p-3.5 rounded border border-[#00F0FF]/25 space-y-1.5">
            <label className="block font-bold text-slate-300">Physical Activity</label>
            <select
              name="active"
              value={formData.active}
              onChange={handleChange}
              className="w-full bg-[#080d26] border border-[#00F0FF]/40 rounded px-3 py-1.5 text-xs text-[#00F0FF] font-bold font-mono focus:outline-none focus:border-[#00F0FF]"
            >
              <option value={1} className="bg-[#050814] text-slate-100">Regular Activity (≥150 min/wk)</option>
              <option value={0} className="bg-[#050814] text-slate-100">Sedentary / Low Activity</option>
            </select>
          </div>
        </div>
      )}

      {/* TAB 3: Clinical Context Notes */}
      {activeTab === 'history' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="bg-[#050814]/80 border border-[#00F0FF]/30 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="recent_surgery"
                  name="recent_surgery"
                  checked={formData.recent_surgery || false}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-[#00F0FF]/50 text-[#00F0FF] bg-[#080d26] focus:ring-[#00F0FF]"
                />
                <label htmlFor="recent_surgery" className="text-xs font-bold text-[#00F0FF] cursor-pointer">
                  Recent Cardiac Procedure / Surgical Intervention
                </label>
              </div>
              <span className="text-[10px] font-mono bg-[#00F0FF]/15 text-[#00F0FF] px-2 py-0.5 rounded border border-[#00F0FF]/30">
                EHR RECORD KEEPING
              </span>
            </div>

            {formData.recent_surgery && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#00F0FF]/20">
                <div>
                  <label className="block text-xs text-slate-300 mb-1 font-mono">Procedure Date</label>
                  <input
                    type="date"
                    name="procedure_date"
                    value={formData.procedure_date || ''}
                    onChange={handleChange}
                    className="w-full bg-[#080d26] border border-[#00F0FF]/40 rounded px-3 py-1.5 text-xs text-[#00F0FF] font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-300 mb-1 font-mono">Treatment Notes</label>
                  <input
                    type="text"
                    name="treatment_notes"
                    value={formData.treatment_notes || ''}
                    onChange={handleChange}
                    placeholder="e.g. Post-PCI follow-up, ongoing statin therapy"
                    className="w-full bg-[#080d26] border border-[#00F0FF]/40 rounded px-3 py-1.5 text-xs text-[#00F0FF] font-mono"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </form>
  );
};


