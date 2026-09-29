import axios from 'axios';
import {
  PatientInput,
  FullPredictResponse,
  SHAPExplanation,
  FullSimulateResponse
} from '../types/cardio';

const API_BASE_URL = '/api';

export const checkHealth = async () => {
  const res = await axios.get(`${API_BASE_URL}/health`);
  return res.data;
};

export const predictCardioRisk = async (patient: PatientInput): Promise<FullPredictResponse> => {
  const res = await axios.post<FullPredictResponse>(`${API_BASE_URL}/predict`, patient);
  return res.data;
};

export const getSHAPExplanation = async (patient: PatientInput): Promise<SHAPExplanation> => {
  const res = await axios.post<SHAPExplanation>(`${API_BASE_URL}/explanation`, patient);
  return res.data;
};

export const runWhatIfSimulation = async (
  baseline: PatientInput,
  changes: Record<string, any>
): Promise<FullSimulateResponse> => {
  const res = await axios.post<FullSimulateResponse>(`${API_BASE_URL}/simulate`, {
    baseline,
    changes
  });
  return res.data;
};
