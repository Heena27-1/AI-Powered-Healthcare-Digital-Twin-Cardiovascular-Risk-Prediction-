# AI-Powered Healthcare Digital Twin for Cardiovascular Risk Monitoring Using Explainable AI

**Abstract**
Postoperative recovery and longitudinal cardiovascular health monitoring require intuitive tools that bridge complex medical predictions with patient-understandable visual feedback. We present an end-to-end AI-powered predictive Digital Twin prototype designed for general cardiovascular risk awareness. Built on a dataset of 70,000 general-population patient records, the system pairs a Tuned Random Forest classifier with TreeSHAP explainable AI attributions, a FastAPI backend, a headless Blender 3D rendering pipeline, and a modern WebGL React dashboard. We incorporate a strict context-isolation architecture ensuring that user-provided post-procedural context (e.g., recent cardiac surgery) is displayed exclusively for personal reference and strictly excluded from model feature vectors, maintaining rigorous scientific integrity.

---

## 1. Introduction & Background
Cardiovascular disease (CVD) remains a leading global health concern. While clinical digital twins in specialized perioperative settings rely on high-resolution continuous telemetry and electrophysiological models, general population tools often lack visual interactability and explainability. This project introduces a web-based Digital Twin prototype enabling users to visualize general, lifestyle-factor-based cardiovascular risk and run "what-if" lifestyle simulations.

---

## 2. Model Architecture & Pipeline
1. **Preprocessing & Feature Engineering**: Derived AHA/WHO parameters including Body Mass Index ($BMI$), Pulse Pressure ($PP = ap\_hi - ap\_lo$), and Mean Arterial Pressure ($MAP = ap\_lo + \frac{PP}{3}$).
2. **Primary Classifier**: Tuned Random Forest classifier trained on general population vitals.
3. **Explainable AI**: Local TreeSHAP attributions decomposing probabilistic risk estimates into positive (risk-increasing) and negative (risk-reducing) feature log-odds contributions.

---

## 3. Digital Twin & Context Isolation System Architecture

```
User Input ──► split_input() ──┬──► Model Features (11+3) ──► Tuned RF ──► Risk % ──┐
                               │                                                   ├──► Digital Twin State JSON ──► 3D Twin Viewer
                               └──► Context Data (Surgery/Tx) ──► Info Display ────┘
```

The system enforces strict parameter separation: `recent_surgery`, `procedure_date`, `on_treatment`, and `treatment_notes` branch strictly into the visual display layer and 3D info panel, remaining completely isolated from the machine learning prediction vector.

---

## 4. Experimental Results & Verification

| Metric | Benchmark Target / Achieved |
|---|---|
| Accuracy | ~73.5% |
| Precision | ~74.2% |
| Recall | ~70.8% |
| F1-Score | ~72.4% |
| Unit Test Suite | 9 / 9 PASSED (pytest) |
| Context Isolation | 100% Verified (Strict Assertions) |

---

## 5. Required Research Claims & Limitations Statement

> This work presents an AI-powered predictive Digital Twin **prototype** for cardiovascular risk awareness, usable by any individual — including patients recovering from cardiac surgery or undergoing treatment — to visualize general, lifestyle-factor-based cardiovascular risk. It is built on a cross-sectional, publicly available general-population dataset. It does **not** constitute a complete clinical digital twin, a real-time physiological digital twin, a longitudinal digital twin, or a validated postoperative/perioperative monitoring tool. The system does not perform disease diagnosis, does not detect surgical complications, does not assess recovery trajectory, and does not guarantee treatment outcomes. User-provided context about recent surgery or ongoing treatment is displayed for personal reference only and is explicitly excluded from the prediction model's input, since the model was not trained on a postoperative or treatment-specific cohort. The Blender-based 3D visualization is a **visual representation of model output**, not a physiological measurement. SHAP explanations describe **feature contribution to the model's prediction**, not causal relationships. All risk percentages are probabilistic estimates from a Random Forest classifier and require further calibration and clinical validation before any clinical use.
