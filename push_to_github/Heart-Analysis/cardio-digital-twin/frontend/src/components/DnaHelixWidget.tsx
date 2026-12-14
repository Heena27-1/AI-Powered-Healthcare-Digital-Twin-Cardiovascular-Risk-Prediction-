import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function DnaMesh() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.8;
      groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.3) * 0.15;
    }
  });

  const basePairs = 16;
  const radius = 0.55;
  const heightStep = 0.22;

  return (
    <group ref={groupRef}>
      {Array.from({ length: basePairs }).map((_, i) => {
        const angle = (i * Math.PI) / 3.5;
        const y = (i - basePairs / 2) * heightStep;
        const x1 = Math.cos(angle) * radius;
        const z1 = Math.sin(angle) * radius;
        const x2 = Math.cos(angle + Math.PI) * radius;
        const z2 = Math.sin(angle + Math.PI) * radius;

        return (
          <group key={i} position={[0, y, 0]}>
            {/* Strand 1 Node */}
            <mesh position={[x1, 0, z1]}>
              <sphereGeometry args={[0.07, 16, 16]} />
              <meshBasicMaterial color="#00F0FF" />
            </mesh>
            {/* Strand 2 Node */}
            <mesh position={[x2, 0, z2]}>
              <sphereGeometry args={[0.07, 16, 16]} />
              <meshBasicMaterial color="#BD00FF" />
            </mesh>
            {/* Connecting Base Pair Bar */}
            <mesh position={[(x1 + x2) / 2, 0, (z1 + z2) / 2]} rotation={[0, -angle, 0]}>
              <boxGeometry args={[radius * 1.95, 0.025, 0.025]} />
              <meshBasicMaterial color="#3B82F6" transparent opacity={0.7} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function DnaHelixWidget() {
  return (
    <div className="w-full h-36 relative rounded overflow-hidden bg-[#050814]/60 border border-[#00F0FF]/20">
      <Canvas camera={{ position: [0, 0, 3.2], fov: 50 }}>
        <ambientLight intensity={1.5} />
        <pointLight position={[5, 5, 5]} color="#00F0FF" intensity={2} />
        <DnaMesh />
      </Canvas>
      <div className="absolute bottom-1 left-2 text-[9px] font-mono text-[#00F0FF]/80 flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping"></span>
        GENOMIC SEQUENCING :: ACTIVE
      </div>
    </div>
  );
}
