import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function CrossMesh() {
  const meshRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.7;
      meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.5) * 0.2;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Horizontal Bar */}
      <mesh>
        <boxGeometry args={[0.9, 0.32, 0.32]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.8} wireframe={true} />
      </mesh>
      {/* Vertical Bar */}
      <mesh>
        <boxGeometry args={[0.32, 0.9, 0.32]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.8} wireframe={true} />
      </mesh>
      {/* Inner Glowing Core */}
      <mesh>
        <boxGeometry args={[0.28, 0.28, 0.28]} />
        <meshBasicMaterial color="#BD00FF" />
      </mesh>
      {/* Outer Wireframe Bounding Box */}
      <mesh>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshBasicMaterial color="#00F0FF" wireframe={true} transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

export function MedicalCross3D() {
  return (
    <div className="w-full h-28 relative rounded bg-[#050814]/70 border border-[#00F0FF]/30 flex items-center justify-center">
      <Canvas camera={{ position: [0, 0, 2.2], fov: 45 }}>
        <ambientLight intensity={1} />
        <pointLight position={[3, 3, 3]} color="#00F0FF" intensity={2} />
        <CrossMesh />
      </Canvas>
    </div>
  );
}
