export interface PatientInput {
  age_years: number;
  gender: number; // 1 = Female, 2 = Male
  height: number; // cm
  weight: number; // kg
  ap_hi: number; // Systolic BP (mmHg)
  ap_lo: number; // Diastolic BP (mmHg)
  cholesterol: number; // 1=Normal, 2=Above Normal, 3=Well Above Normal
  gluc: number; // 1=Normal, 2=Above Normal, 3=Well Above Normal
  smoke: number; // 0=No, 1=Yes
  alco: number; // 0=No, 1=Yes
  active: number; // 0=Inactive, 1=Active
  
  // Context-only fields (informational display only)
  recent_surgery?: boolean;
  procedure_date?: string;
  on_treatment?: boolean;
  treatment_notes?: string;
}

export interface EngineeredFeatures {
  bmi: number;
  pulse_pressure: number;
  map: number;
  pulsatility_index?: number;
  bsa?: number;
  metabolic_syndrome?: number;
  aha_stage?: number;
}

export interface PatientContext {
  recent_surgery?: boolean;
  procedure_date?: string;
  days_since_procedure?: number | null;
  on_treatment?: boolean;
  treatment_notes?: string;
}

export interface PredictionResult {
  risk_probability: number;
  risk_percentage: number;
  risk_category: 'Low Risk' | 'Moderate Risk' | 'At Risk';
  engineered_features: EngineeredFeatures;
  context: PatientContext;
}

export interface FeatureAttribution {
  feature: string;
  shap_value: number;
}

export interface SHAPExplanation {
  top_positive_features: FeatureAttribution[];
  top_negative_features: FeatureAttribution[];
  all_attributions?: Record<string, number>;
  base_value?: number;
}

export interface DigitalTwinState extends PredictionResult {
  top_positive_features: FeatureAttribution[];
  top_negative_features: FeatureAttribution[];
  model_used: string;
  timestamp: string;
  simulation_state: string;
  disclaimer: string;
}

export interface SimulationResult {
  baseline: PredictionResult;
  simulated: PredictionResult;
  risk_delta_percentage: number;
  risk_direction: 'Decreased' | 'Increased' | 'Unchanged';
  changed_fields: string[];
  applied_changes: Record<string, any>;
}

export interface FullPredictResponse {
  prediction: PredictionResult;
  explanation: SHAPExplanation;
  digital_twin_state: DigitalTwinState;
}

export interface FullSimulateResponse {
  simulation: SimulationResult;
  simulated_explanation: SHAPExplanation;
}
