import React, { useRef, useState, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { RotateCcw, Play, Pause, Eye, ZoomIn, Heart, ShieldAlert, User, UserCheck, Sparkles } from 'lucide-react';
import { PatientInput, PredictionResult } from '../types/cardio';

/**
 * Loads authentic high-density 3D anatomical OBJ models for BOTH Male (male02.obj) and Female (female02.obj)
 * and applies risk-synchronized glowing wireframe materials.
 */
function AuthenticHumanModel({ isFemaleModel, themeColor }: { isFemaleModel: boolean; themeColor: string }) {
  const maleObj = useLoader(OBJLoader, '/models/male02.obj');
  const femaleObj = useLoader(OBJLoader, '/models/female02.obj');

  const processedMale = useMemo(() => {
    const wireGroup = maleObj.clone(true);
    const innerGroup = maleObj.clone(true);

    const wireMat = new THREE.MeshStandardMaterial({
      color: themeColor,
      emissive: themeColor,
      emissiveIntensity: 0.9,
      wireframe: true,
      transparent: true,
      opacity: 0.85
    });

    const innerMat = new THREE.MeshStandardMaterial({
      color: '#061A3A',
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.35
    });

    wireGroup.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = wireMat;
      }
    });

    innerGroup.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = innerMat;
      }
    });

    const box = new THREE.Box3().setFromObject(wireGroup);
    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);

    const scaleFactor = 4.2 / size.y;

    wireGroup.position.set(-center.x * scaleFactor, -center.y * scaleFactor - 0.2, -center.z * scaleFactor);
    wireGroup.scale.set(scaleFactor, scaleFactor, scaleFactor);

    innerGroup.position.set(-center.x * scaleFactor, -center.y * scaleFactor - 0.2, -center.z * scaleFactor);
    innerGroup.scale.set(scaleFactor, scaleFactor, scaleFactor);

    return { wireGroup, innerGroup };
  }, [maleObj, themeColor]);

  const processedFemale = useMemo(() => {
    const wireGroup = femaleObj.clone(true);
    const innerGroup = femaleObj.clone(true);

    const wireMat = new THREE.MeshStandardMaterial({
      color: themeColor,
      emissive: themeColor,
      emissiveIntensity: 0.9,
      wireframe: true,
      transparent: true,
      opacity: 0.85
    });

    const innerMat = new THREE.MeshStandardMaterial({
      color: '#061A3A',
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.35
    });

    wireGroup.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = wireMat;
      }
    });

    innerGroup.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = innerMat;
      }
    });

    const box = new THREE.Box3().setFromObject(wireGroup);
    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);

    const scaleFactor = 4.2 / size.y;

    wireGroup.position.set(-center.x * scaleFactor, -center.y * scaleFactor - 0.2, -center.z * scaleFactor);
    wireGroup.scale.set(scaleFactor, scaleFactor, scaleFactor);

    innerGroup.position.set(-center.x * scaleFactor, -center.y * scaleFactor - 0.2, -center.z * scaleFactor);
    innerGroup.scale.set(scaleFactor, scaleFactor, scaleFactor);

    return { wireGroup, innerGroup };
  }, [femaleObj, themeColor]);

  const current = isFemaleModel ? processedFemale : processedMale;

  return (
    <group position={[0, 0, 0]}>
      <primitive object={current.wireGroup} />
      <primitive object={current.innerGroup} />

      {/* Floating Anatomical Joint Nodes */}
      {[
        { pos: [0, 1.8, 0.05] },
        { pos: [isFemaleModel ? -0.52 : -0.62, 1.2, 0] },
        { pos: [isFemaleModel ? 0.52 : 0.62, 1.2, 0] },
        { pos: [isFemaleModel ? -0.58 : -0.72, 0.45, 0.05] },
        { pos: [isFemaleModel ? 0.58 : 0.72, 0.45, 0.05] },
        { pos: [-0.22, -1.15, 0] },
        { pos: [0.22, -1.15, 0] }
      ].map((node, i) => (
        <mesh key={i} position={node.pos as [number, number, number]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color={themeColor} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Multilayered 3D Cardiac Organ Engine
 * Rendered inside Canvas to satisfy R3F hook scope rules!
 */
function PulsingHeartMesh({
  themeColor,
  heartEmissive,
  pulseSpeed,
  heartRateBpm,
  riskProb
}: {
  themeColor: string;
  heartEmissive: string;
  pulseSpeed: number;
  heartRateBpm: number;
  riskProb: number;
}) {
  const heartCoreRef = useRef<THREE.Group>(null);
  const pulseRing1Ref = useRef<THREE.Mesh>(null);
  const pulseRing2Ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (heartCoreRef.current) {
      const beat = Math.pow(Math.sin(t * pulseSpeed), 4);
      const scale = 1 + beat * 0.22;
      heartCoreRef.current.scale.set(scale, scale, scale);
    }

    if (pulseRing1Ref.current) {
      const ringScale = 1 + ((t * pulseSpeed * 0.3) % 1) * 1.8;
      const opacity = 1 - ((t * pulseSpeed * 0.3) % 1);
      pulseRing1Ref.current.scale.set(ringScale, ringScale, ringScale);
      (pulseRing1Ref.current.material as THREE.MeshBasicMaterial).opacity = opacity * 0.7;
    }

    if (pulseRing2Ref.current) {
      const ringScale = 1 + (((t * pulseSpeed * 0.3) + 0.5) % 1) * 1.8;
      const opacity = 1 - (((t * pulseSpeed * 0.3) + 0.5) % 1);
      pulseRing2Ref.current.scale.set(ringScale, ringScale, ringScale);
      (pulseRing2Ref.current.material as THREE.MeshBasicMaterial).opacity = opacity * 0.7;
    }
  });

  const heartGeo = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(0.16, 3);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      if (y < 0) {
        x *= (1 + y * 1.4);
        z *= (1 + y * 1.4);
      }
      if (y > 0.05 && x > 0) {
        y += 0.08;
        x += 0.04;
      }
      pos.setXYZ(i, x, y, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <group position={[-0.12, 0.95, 0.14]}>
      {/* 3D Cardiac Ventricle Organ Core */}
      <group ref={heartCoreRef}>
        <mesh geometry={heartGeo}>
          <meshStandardMaterial color={heartEmissive} emissive={heartEmissive} emissiveIntensity={3.0} wireframe={true} />
        </mesh>
        <mesh geometry={heartGeo}>
          <meshBasicMaterial color={heartEmissive} transparent opacity={0.65} />
        </mesh>
      </group>

      {/* Dynamic Cardiac Shockwave Pulse Rings */}
      <mesh ref={pulseRing1Ref} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.18, 0.22, 32]} />
        <meshBasicMaterial color={themeColor} side={THREE.DoubleSide} transparent opacity={0.6} />
      </mesh>
      <mesh ref={pulseRing2Ref} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.18, 0.22, 32]} />
        <meshBasicMaterial color={themeColor} side={THREE.DoubleSide} transparent opacity={0.6} />
      </mesh>

      {/* Floating Glassmorphic HUD Badge matching reference layout */}
      <Html position={[0.26, 0.05, 0]}>
        <div
          className="bg-[#050814]/95 border p-2.5 rounded backdrop-blur-md text-slate-100 font-mono text-[10px] min-w-[165px] shadow-2xl"
          style={{ borderColor: themeColor, boxShadow: `0 0 20px ${themeColor}50` }}
        >
          <div className="flex items-center gap-1.5 font-bold border-b border-slate-700 pb-1 mb-1.5" style={{ color: themeColor }}>
            <Heart className="w-4 h-4 fill-current animate-pulse" />
            <span>3D CARDIAC CORE :: {heartRateBpm} BPM</span>
          </div>
          <div className="flex items-center justify-between text-[9px] text-slate-300">
            <span>BP: 142/90 mmHg</span>
            <span className="font-bold px-1.5 py-0.5 rounded text-black" style={{ backgroundColor: themeColor }}>
              {(riskProb * 100).toFixed(1)}% RISK
            </span>
          </div>
        </div>
      </Html>
    </group>
  );
}

// Fallback Loader
function ModelLoaderFallback() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-2 bg-[#050814]/95 border border-[#00F0FF] p-4 rounded text-[#00F0FF] font-mono text-xs shadow-[0_0_20px_rgba(0,240,255,0.4)]">
        <Sparkles className="w-6 h-6 animate-spin text-[#00F0FF]" />
        <span>LOADING HIGH-PRECISION 3D ANATOMICAL MESH...</span>
      </div>
    </Html>
  );
}

// Hologram Ring Podium Base
function HologramPodium({ ringColor }: { ringColor: string }) {
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ring1Ref.current) ring1Ref.current.rotation.y = t * 0.4;
    if (ring2Ref.current) ring2Ref.current.rotation.y = -t * 0.7;
  });

  return (
    <group position={[0, -2.4, 0]}>
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[2.0, 2.1, 0.12, 64]} />
        <meshStandardMaterial color="#070C1E" roughness={0.2} metalness={0.9} />
      </mesh>

      <group ref={ring1Ref} position={[0, 0.02, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.7, 1.85, 64]} />
          <meshBasicMaterial color={ringColor} side={THREE.DoubleSide} transparent opacity={0.85} />
        </mesh>
      </group>

      <group ref={ring2Ref} position={[0, 0.05, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.25, 1.35, 48]} />
          <meshBasicMaterial color="#BD00FF" side={THREE.DoubleSide} transparent opacity={0.75} />
        </mesh>
      </group>

      <mesh position={[0, 2.4, 0]}>
        <cylinderGeometry args={[1.3, 1.8, 4.8, 32, 1, true]} />
        <meshBasicMaterial color={ringColor} transparent opacity={0.06} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

// Particle Atmosphere
function ParticleDust({ color }: { color: string }) {
  const count = 150;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 4.5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 5.0;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
    }
    return pos;
  }, []);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.06;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color={color} transparent opacity={0.65} sizeAttenuation={true} />
    </points>
  );
}

interface Props {
  prediction?: PredictionResult | null;
  patientInput?: PatientInput;
}

export function CyberTwin3D({ prediction, patientInput }: Props) {
  const isFemaleDefault = patientInput ? patientInput.gender === 1 : false;
  const [isFemaleModel, setIsFemaleModel] = useState<boolean>(isFemaleDefault);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const controlsRef = useRef<any>(null);

  React.useEffect(() => {
    if (patientInput) {
      setIsFemaleModel(patientInput.gender === 1);
    }
  }, [patientInput]);

  const riskProb = prediction ? prediction.risk_probability : 0.742;
  const { themeColor, heartEmissive, pulseSpeed, riskLabel } = useMemo(() => {
    if (riskProb >= 0.65) {
      return {
        themeColor: '#FF0055', // Crimson High Risk
        heartEmissive: '#FF0055',
        pulseSpeed: 11.0,
        riskLabel: 'CRITICAL HIGH RISK'
      };
    } else if (riskProb >= 0.40) {
      return {
        themeColor: '#F59E0B', // Amber Moderate Risk
        heartEmissive: '#F59E0B',
        pulseSpeed: 8.0,
        riskLabel: 'MODERATE RISK'
      };
    } else {
      return {
        themeColor: '#00F0FF', // Cyan Low Risk
        heartEmissive: '#00F0FF',
        pulseSpeed: 5.5,
        riskLabel: 'LOW RISK / NORMAL'
      };
    }
  }, [riskProb]);

  const resetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  const heartRateBpm = patientInput ? Math.round(patientInput.ap_hi * 0.95 + 15) : 148;

  return (
    <div className="w-full h-full relative min-h-[560px] bg-gradient-to-b from-[#080d26] via-[#050814] to-[#02040a] rounded border border-[#00F0FF]/30 overflow-hidden flex flex-col">
      
      {/* Top Header HUD Bar */}
      <div className="absolute top-2 left-3 right-3 z-10 flex items-center justify-between pointer-events-none bg-[#050814]/85 px-3 py-1.5 rounded border border-[#00F0FF]/30 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full animate-ping" style={{ backgroundColor: themeColor }}></span>
          <span className="font-mono text-sm text-[#00F0FF] tracking-widest font-bold glow-text-cyan flex items-center gap-2">
            HUMAN DIGITAL TWIN :: {isFemaleModel ? 'FEMALE (3D)' : 'MALE (3D)'}
          </span>
        </div>

        {/* Gender Model Selector & Risk Indicator */}
        <div className="flex items-center gap-2 pointer-events-auto font-mono text-[10px]">
          <div className="flex items-center bg-[#050814] p-0.5 rounded border border-[#00F0FF]/40">
            <button
              onClick={() => setIsFemaleModel(false)}
              className={`px-2 py-0.5 rounded flex items-center gap-1 transition ${
                !isFemaleModel ? 'bg-[#00F0FF] text-black font-bold' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              <User className="w-3 h-3" /> MALE ♂
            </button>
            <button
              onClick={() => setIsFemaleModel(true)}
              className={`px-2 py-0.5 rounded flex items-center gap-1 transition ${
                isFemaleModel ? 'bg-[#FF007F] text-white font-bold' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              <UserCheck className="w-3 h-3" /> FEMALE ♀
            </button>
          </div>

          <div
            className="px-2.5 py-1 rounded border font-semibold flex items-center gap-1"
            style={{ backgroundColor: `${themeColor}20`, borderColor: themeColor, color: themeColor }}
          >
            <ShieldAlert className="w-3.5 h-3.5" /> {riskLabel}
          </div>
        </div>
      </div>

      {/* 3D Canvas Viewport */}
      <div className="flex-1 w-full h-full relative pt-8">
        <Canvas camera={{ position: [0, 0.2, 5.2], fov: 42 }}>
          <ambientLight intensity={1.8} />
          <pointLight position={[5, 5, 5]} color={themeColor} intensity={3.5} />
          <pointLight position={[-5, -5, -5]} color="#BD00FF" intensity={2.5} />

          <ParticleDust color={themeColor} />
          <HologramPodium ringColor={themeColor} />

          <Suspense fallback={<ModelLoaderFallback />}>
            <AuthenticHumanModel isFemaleModel={isFemaleModel} themeColor={themeColor} />
          </Suspense>

          <PulsingHeartMesh
            themeColor={themeColor}
            heartEmissive={heartEmissive}
            pulseSpeed={pulseSpeed}
            heartRateBpm={heartRateBpm}
            riskProb={riskProb}
          />

          <OrbitControls
            ref={controlsRef}
            autoRotate={autoRotate}
            autoRotateSpeed={1.0}
            enablePan={true}
            enableZoom={true}
            minDistance={3.0}
            maxDistance={8.0}
            maxPolarAngle={Math.PI / 2 + 0.1}
          />
        </Canvas>
      </div>

      {/* Bottom Viewport Controls */}
      <div className="absolute bottom-2 left-3 right-3 z-10 flex items-center justify-between bg-[#050814]/90 p-2 rounded border border-[#00F0FF]/30 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className="px-2.5 py-1 rounded bg-[#00F0FF]/10 hover:bg-[#00F0FF]/25 border border-[#00F0FF]/40 text-[#00F0FF] font-mono text-[11px] flex items-center gap-1.5 transition"
          >
            {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {autoRotate ? 'PAUSE ROTATION' : 'AUTO SPIN'}
          </button>
          <button
            onClick={resetCamera}
            className="px-2.5 py-1 rounded bg-[#00F0FF]/10 hover:bg-[#00F0FF]/25 border border-[#00F0FF]/40 text-[#00F0FF] font-mono text-[11px] flex items-center gap-1.5 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> RESET VIEW
          </button>
        </div>

        <div className="flex items-center gap-3 text-[11px] font-mono text-[#00F0FF]/80">
          <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> 360° ROTATION</span>
          <span className="flex items-center gap-1"><ZoomIn className="w-3.5 h-3.5" /> {isFemaleModel ? 'FEMALE ANATOMY (female02.obj)' : 'MALE ANATOMY (male02.obj)'}</span>
        </div>
      </div>
    </div>
  );
}
