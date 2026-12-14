import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { PredictionResult, PatientInput } from '../types/cardio';
import { Activity, Eye, User, ZoomIn, Heart, Crosshair, Cpu, Radio, ShieldCheck, Sparkles } from 'lucide-react';

interface Props {
  prediction: PredictionResult;
  patientInput?: PatientInput;
}

// Glowing Holographic Pedestal Base & Light Beam (Matching Image 2 Podium)
function PedestalBaseMesh() {
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ring1Ref.current) ring1Ref.current.rotation.y = t * 0.4;
    if (ring2Ref.current) ring2Ref.current.rotation.y = -t * 0.6;
  });

  return (
    <group position={[0, -2.1, 0]}>
      {/* Outer Solid Metallic Base Ring */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[1.5, 1.6, 0.1, 64]} />
        <meshStandardMaterial color="#0B1A30" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Rotating Glowing Hologram Ring 1 */}
      <group ref={ring1Ref} position={[0, 0.02, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.35, 1.45, 64]} />
          <meshBasicMaterial color="#00F0FF" side={THREE.DoubleSide} transparent opacity={0.85} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.95, 1.02, 48]} />
          <meshBasicMaterial color="#3B82F6" side={THREE.DoubleSide} transparent opacity={0.7} />
        </mesh>
      </group>

      {/* Rotating Glowing Hologram Ring 2 */}
      <group ref={ring2Ref} position={[0, 0.04, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.65, 0.72, 36]} />
          <meshBasicMaterial color="#00E5FF" side={THREE.DoubleSide} transparent opacity={0.9} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.3, 0.35, 24]} />
          <meshBasicMaterial color="#60A5FA" side={THREE.DoubleSide} transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Vertical Holographic Beam Cylinder */}
      <mesh position={[0, 2.0, 0]}>
        <cylinderGeometry args={[1.0, 1.3, 4.0, 32, 1, true]} />
        <meshBasicMaterial color="#00F0FF" transparent opacity={0.08} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

// Glowing Holographic 3D DNA Double Helix (Matching Image 2 Top-Left DNA)
function DnaHelixMesh() {
  const helixRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (helixRef.current) {
      helixRef.current.rotation.y = clock.getElapsedTime() * 0.6;
    }
  });

  const basePairs = 14;
  const radius = 0.22;
  const heightStep = 0.16;

  return (
    <group ref={helixRef} position={[1.25, 0.4, 0]}>
      {Array.from({ length: basePairs }).map((_, i) => {
        const angle = (i * Math.PI) / 3.2;
        const y = (i - basePairs / 2) * heightStep;
        const x1 = Math.cos(angle) * radius;
        const z1 = Math.sin(angle) * radius;
        const x2 = Math.cos(angle + Math.PI) * radius;
        const z2 = Math.sin(angle + Math.PI) * radius;

        return (
          <group key={i} position={[0, y, 0]}>
            {/* Strand 1 Glowing Node */}
            <mesh position={[x1, 0, z1]}>
              <sphereGeometry args={[0.032, 16, 16]} />
              <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={1.2} />
            </mesh>
            {/* Strand 2 Glowing Node */}
            <mesh position={[x2, 0, z2]}>
              <sphereGeometry args={[0.032, 16, 16]} />
              <meshStandardMaterial color="#3B82F6" emissive="#3B82F6" emissiveIntensity={1.0} />
            </mesh>
            {/* Base Pair Bar */}
            <mesh position={[(x1 + x2) / 2, 0, (z1 + z2) / 2]} rotation={[0, -angle, 0]}>
              <boxGeometry args={[radius * 1.95, 0.012, 0.012]} />
              <meshBasicMaterial color="#60A5FA" transparent opacity={0.8} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// High-Fidelity Glowing Cyan/Blue Holographic 3D Virtual Human Body Mesh (Matching Image 2)
function HologramVirtualHumanMesh({ 
  isBodyVisible, 
  showVascularTree, 
  showLabels,
  isWireframe
}: { 
  isBodyVisible: boolean; 
  showVascularTree: boolean;
  showLabels: boolean;
  isWireframe: boolean;
}) {
  if (!isBodyVisible) return null;

  const cyanWireframeMaterial = (
    <meshStandardMaterial 
      color="#00F0FF" 
      emissive="#00E5FF" 
      emissiveIntensity={0.6} 
      wireframe={true} 
      transparent={true} 
      opacity={0.85} 
    />
  );

  const cyanInnerMaterial = (
    <meshStandardMaterial 
      color="#0A2540" 
      transparent={true} 
      opacity={0.4} 
      roughness={0.2} 
    />
  );

  return (
    <group position={[0, -0.6, 0]}>
      {/* --- HEAD & CRANIUM CONTOUR --- */}
      {/* Outer Wireframe Head Mesh */}
      <mesh position={[0, 2.05, 0]}>
        <sphereGeometry args={[0.26, 32, 32]} />
        {cyanWireframeMaterial}
      </mesh>
      {/* Inner Translucent Head Solid */}
      <mesh position={[0, 2.05, 0]}>
        <sphereGeometry args={[0.25, 24, 24]} />
        {cyanInnerMaterial}
      </mesh>
      {/* Facial Jaw & Chin Contour */}
      <mesh position={[0, 1.94, 0.05]} rotation={[0.2, 0, 0]}>
        <coneGeometry args={[0.2, 0.28, 24]} />
        {cyanWireframeMaterial}
      </mesh>
      {/* Neck Structure */}
      <mesh position={[0, 1.76, 0]}>
        <cylinderGeometry args={[0.11, 0.13, 0.22, 24]} />
        {cyanWireframeMaterial}
      </mesh>

      {/* --- SHOULDER GIRDLE & CLAVICLES --- */}
      <mesh position={[0, 1.62, 0]}>
        <boxGeometry args={[0.92, 0.09, 0.24]} />
        {cyanWireframeMaterial}
      </mesh>

      {/* --- THORAX & PECTORAL CHEST CONTOUR --- */}
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[0.46, 0.38, 0.75, 32]} />
        {cyanWireframeMaterial}
      </mesh>
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[0.44, 0.36, 0.73, 24]} />
        {cyanInnerMaterial}
      </mesh>

      {/* --- ABDOMEN & PELVIC GIRDLE --- */}
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.38, 0.35, 0.58, 32]} />
        {cyanWireframeMaterial}
      </mesh>
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.35, 0.31, 0.38, 32]} />
        {cyanWireframeMaterial}
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.36, 0.33, 0.85, 24]} />
        {cyanInnerMaterial}
      </mesh>

      {/* --- UPPER EXTREMITIES (ARMS & HANDS) --- */}
      {/* Left Arm */}
      <group position={[-0.52, 1.5, 0]} rotation={[0, 0, 0.16]}>
        {/* Deltoid Cap */}
        <mesh position={[0, -0.05, 0]}>
          <sphereGeometry args={[0.13, 20, 20]} />
          {cyanWireframeMaterial}
        </mesh>
        {/* Upper Arm */}
        <mesh position={[0, -0.38, 0]}>
          <cylinderGeometry args={[0.1, 0.08, 0.58, 20]} />
          {cyanWireframeMaterial}
        </mesh>
        {/* Forearm */}
        <mesh position={[0, -0.9, 0]}>
          <cylinderGeometry args={[0.08, 0.05, 0.55, 20]} />
          {cyanWireframeMaterial}
        </mesh>
      </group>

      {/* Right Arm */}
      <group position={[0.52, 1.5, 0]} rotation={[0, 0, -0.16]}>
        {/* Deltoid Cap */}
        <mesh position={[0, -0.05, 0]}>
          <sphereGeometry args={[0.13, 20, 20]} />
          {cyanWireframeMaterial}
        </mesh>
        {/* Upper Arm */}
        <mesh position={[0, -0.38, 0]}>
          <cylinderGeometry args={[0.1, 0.08, 0.58, 20]} />
          {cyanWireframeMaterial}
        </mesh>
        {/* Forearm */}
        <mesh position={[0, -0.9, 0]}>
          <cylinderGeometry args={[0.08, 0.05, 0.55, 20]} />
          {cyanWireframeMaterial}
        </mesh>
      </group>

      {/* --- LOWER EXTREMITIES (LEGS & FEET) --- */}
      {/* Left Leg */}
      <group position={[-0.21, 0.05, 0]}>
        {/* Thigh */}
        <mesh position={[0, -0.44, 0]}>
          <cylinderGeometry args={[0.15, 0.11, 0.78, 24]} />
          {cyanWireframeMaterial}
        </mesh>
        {/* Knee Joint */}
        <mesh position={[0, -0.85, 0]}>
          <sphereGeometry args={[0.1, 20, 20]} />
          {cyanWireframeMaterial}
        </mesh>
        {/* Calf & Shin */}
        <mesh position={[0, -1.28, 0]}>
          <cylinderGeometry args={[0.1, 0.07, 0.75, 24]} />
          {cyanWireframeMaterial}
        </mesh>
      </group>

      {/* Right Leg */}
      <group position={[0.21, 0.05, 0]}>
        {/* Thigh */}
        <mesh position={[0, -0.44, 0]}>
          <cylinderGeometry args={[0.15, 0.11, 0.78, 24]} />
          {cyanWireframeMaterial}
        </mesh>
        {/* Knee Joint */}
        <mesh position={[0, -0.85, 0]}>
          <sphereGeometry args={[0.1, 20, 20]} />
          {cyanWireframeMaterial}
        </mesh>
        {/* Calf & Shin */}
        <mesh position={[0, -1.28, 0]}>
          <cylinderGeometry args={[0.1, 0.07, 0.75, 24]} />
          {cyanWireframeMaterial}
        </mesh>
      </group>

      {/* --- SYSTEMIC VASCULAR TREE --- */}
      {showVascularTree && (
        <group>
          {/* Glowing Arterial Aorta */}
          <mesh position={[-0.03, 1.22, 0.05]}>
            <cylinderGeometry args={[0.024, 0.02, 0.75, 16]} />
            <meshStandardMaterial color="#FF3366" emissive="#FF0044" emissiveIntensity={1.2} />
          </mesh>
          {/* Vena Cava */}
          <mesh position={[0.04, 0.95, 0.05]}>
            <cylinderGeometry args={[0.024, 0.024, 1.15, 16]} />
            <meshStandardMaterial color="#00F0FF" emissive="#00E5FF" emissiveIntensity={1.0} />
          </mesh>
        </group>
      )}

      {/* Anatomical Overlay Labels */}
      {showLabels && (
        <>
          <Html position={[-0.12, 1.35, 0.12]}>
            <div className="bg-[#0E1116]/95 text-[#00F0FF] text-[10px] font-mono px-2 py-0.5 rounded border border-[#00F0FF]/50 whitespace-nowrap shadow flex items-center gap-1">
              <Crosshair className="w-2.5 h-2.5 text-[#FF3366]" /> Aortic Arch
            </div>
          </Html>
          <Html position={[0.18, 0.75, 0.12]}>
            <div className="bg-[#0E1116]/95 text-[#00F0FF] text-[10px] font-mono px-2 py-0.5 rounded border border-[#00F0FF]/50 whitespace-nowrap shadow flex items-center gap-1">
              <Crosshair className="w-2.5 h-2.5 text-[#00F0FF]" /> Vena Cava
            </div>
          </Html>
        </>
      )}
    </group>
  );
}

// Glowing 3D Cardiac Organ Mesh Component
function AnatomicalCardiacMesh({ riskCategory, isWireframe }: { riskCategory: string; isWireframe: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  
  const getThemeColor = () => {
    switch (riskCategory) {
      case 'Low Risk': return '#00F0FF'; // Cyan Glow
      case 'Moderate Risk': return '#FFD166'; // Amber Glow
      case 'At Risk': default: return '#FF3366'; // Cardiac Crimson Glow
    }
  };

  const themeColor = getThemeColor();

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      const pulseSpeed = riskCategory === 'At Risk' ? 5.5 : riskCategory === 'Moderate Risk' ? 4.2 : 3.2;
      const pulseScale = 1 + Math.sin(t * pulseSpeed) * 0.045 + (Math.sin(t * pulseSpeed * 2) > 0.8 ? 0.02 : 0);
      
      groupRef.current.scale.set(pulseScale, pulseScale, pulseScale);
      groupRef.current.rotation.y = t * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[-0.05, 0.72, 0.08]}>
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.15}>
        {/* Left Ventricle */}
        <mesh position={[-0.15, 0, 0]}>
          <sphereGeometry args={[0.32, 32, 32]} />
          <meshStandardMaterial color={themeColor} emissive={themeColor} emissiveIntensity={0.8} roughness={0.2} wireframe={isWireframe} />
        </mesh>
        {/* Right Ventricle */}
        <mesh position={[0.18, 0.08, 0.05]}>
          <sphereGeometry args={[0.26, 28, 28]} />
          <meshStandardMaterial color={themeColor} emissive={themeColor} emissiveIntensity={0.8} roughness={0.2} wireframe={isWireframe} />
        </mesh>
        {/* Ascending Aorta Conduit */}
        <mesh position={[-0.02, 0.48, 0]} rotation={[0, 0, -0.2]}>
          <cylinderGeometry args={[0.08, 0.09, 0.35, 20]} />
          <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.6} wireframe={isWireframe} />
        </mesh>
      </Float>
    </group>
  );
}

// Canvas-based ECG Waveform Generator
function EcgWaveformCanvas({ riskCategory }: { riskCategory: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let offset = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = riskCategory === 'At Risk' ? '#FF3366' : riskCategory === 'Moderate Risk' ? '#FFD166' : '#00F0FF';
      ctx.lineWidth = 1.8;
      ctx.beginPath();

      const width = canvas.width;
      const height = canvas.height;
      const midY = height / 2;

      offset += riskCategory === 'At Risk' ? 2.4 : 1.8;
      if (offset > width) offset = 0;

      for (let x = 0; x < width; x++) {
        const cycle = ((x + offset) % 120);
        let y = midY;

        if (cycle > 30 && cycle < 36) y = midY - 4;
        else if (cycle >= 36 && cycle < 40) y = midY + 2;
        else if (cycle >= 40 && cycle < 43) y = midY + 6;
        else if (cycle >= 43 && cycle < 49) y = midY - 20;
        else if (cycle >= 49 && cycle < 53) y = midY + 10;
        else if (cycle >= 53 && cycle < 65) y = midY;
        else if (cycle >= 65 && cycle < 78) y = midY - 6;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.stroke();
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [riskCategory]);

  return <canvas ref={canvasRef} width={280} height={36} className="w-full h-9 opacity-90" />;
}

export const TwinViewer: React.FC<Props> = ({ prediction, patientInput }) => {
  const [isWireframe, setIsWireframe] = useState(true);
  const [showBodyMesh, setShowBodyMesh] = useState(true);
  const [showVascularTree, setShowVascularTree] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [showDna, setShowDna] = useState(true);
  const [isSplitView, setIsSplitView] = useState(true);
  const [viewPreset, setViewPreset] = useState<'full_body' | 'cardiac_focus' | 'vascular_focus'>('full_body');
  
  const { risk_category, engineered_features } = prediction;

  const ageYears = patientInput?.age_years || 54;
  const apHi = patientInput?.ap_hi || 140;
  const apLo = patientInput?.ap_lo || 90;
  const heightCm = patientInput?.height || 165;
  const weightKg = patientInput?.weight || 75;

  const getBpm = () => {
    switch (risk_category) {
      case 'At Risk': return 92;
      case 'Moderate Risk': return 82;
      default: return 72;
    }
  };

  const getCameraPosition = (): [number, number, number] => {
    switch (viewPreset) {
      case 'cardiac_focus': return [0, 0.7, 1.7];
      case 'vascular_focus': return [0, 0.3, 2.8];
      case 'full_body': default: return [0, 0.1, 4.4];
    }
  };

  return (
    <div className="clinical-card rounded-xl p-5 space-y-4">
      {/* Component Header */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-200 pb-3 gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold text-[#0E1116] tracking-tight">3D Hologram Human Digital Twin Viewport</h3>
            <span className="text-xs font-mono bg-[#13294B] text-[#00F0FF] border border-[#00F0FF]/40 px-2.5 py-0.5 rounded flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#00F0FF]" /> Hologram Active
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">High-Fidelity 3D Anatomical Wireframe Mesh & Pedestal Sync</p>
        </div>

        {/* View Presets & Mode Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsSplitView(!isSplitView)}
            className={`text-xs px-2.5 py-1.5 rounded border font-medium flex items-center gap-1.5 transition ${
              isSplitView
                ? 'bg-[#13294B] text-white border-[#13294B]'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Radio className="w-3.5 h-3.5 text-[#3B7D68]" />
            {isSplitView ? 'Split Twin Mode On' : 'Single 3D Mode'}
          </button>

          <div className="inline-flex rounded-md shadow-sm border border-slate-300 bg-white p-0.5">
            <button
              onClick={() => setViewPreset('full_body')}
              className={`text-xs px-2.5 py-1 rounded font-medium transition ${
                viewPreset === 'full_body'
                  ? 'bg-[#13294B] text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              Full Body
            </button>
            <button
              onClick={() => setViewPreset('cardiac_focus')}
              className={`text-xs px-2.5 py-1 rounded font-medium transition flex items-center gap-1 ${
                viewPreset === 'cardiac_focus'
                  ? 'bg-[#13294B] text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Heart className="w-3 h-3 text-[#FF3366]" /> Cardiac Focus
            </button>
            <button
              onClick={() => setViewPreset('vascular_focus')}
              className={`text-xs px-2.5 py-1 rounded font-medium transition ${
                viewPreset === 'vascular_focus'
                  ? 'bg-[#13294B] text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              Vascular Tree
            </button>
          </div>

          <button
            onClick={() => setShowDna(!showDna)}
            className={`text-xs px-2.5 py-1.5 rounded border transition font-medium ${
              showDna
                ? 'bg-slate-100 text-slate-800 border-slate-400'
                : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
            }`}
            title="Toggle DNA Double Helix Biomarker"
          >
            DNA Helix
          </button>

          <button
            onClick={() => setIsWireframe(!isWireframe)}
            className={`text-xs px-2.5 py-1.5 rounded border transition flex items-center gap-1 font-medium ${
              isWireframe
                ? 'bg-slate-100 text-slate-800 border-slate-400'
                : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-slate-500" />
            {isWireframe ? 'Wireframe' : 'Solid'}
          </button>
        </div>
      </div>

      {/* Main Viewport Container */}
      <div className={`grid ${isSplitView ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'} gap-4`}>
        {/* Left Side: Physical Wearable Patient Sync Panel */}
        {isSplitView && (
          <div className="lg:col-span-4 bg-[#13294B] text-white rounded-lg p-4 flex flex-col justify-between border border-slate-700">
            <div>
              <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#3B7D68]" /> Physical Patient Feed
                </span>
                <span className="text-[10px] font-mono bg-[#3B7D68] text-white px-2 py-0.5 rounded font-bold">
                  LIVE SENSOR
                </span>
              </div>

              <div className="bg-[#0E1116] rounded-md p-3 border border-slate-700 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1E293B] border border-slate-600 flex items-center justify-center">
                    <User className="w-6 h-6 text-slate-300" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Eleanor Vance</div>
                    <div className="text-[11px] text-slate-400 font-mono">Age {ageYears} · Female · MRN #884-209-X</div>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-2 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Wearable Device:</span>
                    <span className="font-mono text-slate-200">CardioPulse Band v4</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Resting Blood Pressure:</span>
                    <span className="font-mono font-bold text-white">{apHi}/{apLo} mmHg</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">BMI / Height / Weight:</span>
                    <span className="font-mono text-slate-200">{weightKg}kg · {heightCm}cm</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Biomarker Risk Profile:</span>
                    <span className="font-mono text-[#3B7D68] flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Encoded
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 bg-[#0E1116] rounded-md p-3 border border-slate-700 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-slate-400 font-mono uppercase">Optical Heart Sensor</div>
                <div className="text-lg font-mono font-bold text-white flex items-baseline gap-1">
                  {getBpm()} <span className="text-xs text-slate-400 font-normal">BPM</span>
                </div>
              </div>
              <div className="p-2 rounded-full bg-[#FF3366]/20 text-[#FF3366] animate-pulse">
                <Heart className="w-5 h-5 fill-current" />
              </div>
            </div>
          </div>
        )}

        {/* Right Side: 3D Hologram Digital Twin Viewport (Matching Image 2) */}
        <div className={`${isSplitView ? 'lg:col-span-8' : 'col-span-1'} h-[420px] w-full bg-[#050B14] rounded-lg overflow-hidden border border-slate-800 shadow-2xl relative`}>
          <Canvas camera={{ position: getCameraPosition(), fov: 45 }}>
            <ambientLight intensity={1.4} />
            <directionalLight position={[5, 8, 5]} intensity={2.0} color="#00F0FF" />
            <directionalLight position={[-5, 4, -5]} intensity={1.0} color="#3B82F6" />
            <pointLight position={[0, -1.8, 0]} intensity={2.5} color="#00E5FF" />

            {/* Glowing Hologram Pedestal Base & Light Beam (Matching Image 2) */}
            <PedestalBaseMesh />

            {/* Glowing 3D DNA Double Helix Strand (Matching Image 2) */}
            {showDna && <DnaHelixMesh />}

            {/* High-Fidelity Cyan/Blue Holographic 3D Virtual Human Mesh (Matching Image 2) */}
            <HologramVirtualHumanMesh 
              isBodyVisible={showBodyMesh} 
              showVascularTree={showVascularTree}
              showLabels={showLabels}
              isWireframe={isWireframe}
            />
            
            {/* Glowing Pulsating 4-Chamber Heart Organ */}
            <AnatomicalCardiacMesh riskCategory={risk_category} isWireframe={isWireframe} />

            <OrbitControls enableZoom={true} autoRotate={false} />
          </Canvas>

          {/* Viewport Overlay Info */}
          <div className="absolute top-2.5 left-2.5 bg-[#0E1116]/95 text-[#00F0FF] text-[11px] font-mono px-3 py-1 rounded border border-[#00F0FF]/40 flex items-center gap-2 shadow">
            <Crosshair className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span>Target: {viewPreset.replace('_', ' ').toUpperCase()}</span>
          </div>

          <div className="absolute top-2.5 right-2.5 bg-[#0E1116]/90 text-[#00F0FF] text-[10px] font-mono px-2.5 py-1 rounded border border-[#00F0FF]/40">
            3D HOLOGRAM MODEL
          </div>
        </div>
      </div>

      {/* Solid Telemetry Metrics Strip BELOW the Viewport */}
      <div className="bg-[#13294B] text-white rounded-lg p-4 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        <div>
          <div className="text-[11px] text-slate-300 uppercase tracking-wider font-semibold">Simulated Rhythm</div>
          <div className="text-xl font-mono font-bold text-white mt-0.5 flex items-baseline gap-1.5">
            {getBpm()} <span className="text-xs font-normal text-slate-300">BPM</span>
          </div>
        </div>

        <div>
          <div className="text-[11px] text-slate-300 uppercase tracking-wider font-semibold">Mean Arterial BP (MAP)</div>
          <div className="text-xl font-mono font-bold text-white mt-0.5 flex items-baseline gap-1.5">
            {engineered_features.map} <span className="text-xs font-normal text-slate-300">mmHg</span>
          </div>
        </div>

        <div>
          <div className="text-[11px] text-slate-300 uppercase tracking-wider font-semibold">Pulse Pressure</div>
          <div className="text-xl font-mono font-bold text-white mt-0.5 flex items-baseline gap-1.5">
            {engineered_features.pulse_pressure} <span className="text-xs font-normal text-slate-300">mmHg</span>
          </div>
        </div>

        <div className="bg-[#0E1116] rounded p-2 border border-slate-700 flex flex-col justify-center">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 mb-1">
            <Activity className="w-3 h-3 text-[#3B7D68]" />
            <span>ECG Lead II Trace</span>
          </div>
          <EcgWaveformCanvas riskCategory={risk_category} />
        </div>
      </div>
    </div>
  );
};
