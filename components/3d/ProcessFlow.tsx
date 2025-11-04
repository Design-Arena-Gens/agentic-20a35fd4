"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

export default function ProcessFlow() {
  const flowRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (flowRef.current) {
      flowRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          child.position.x = -5 + ((state.clock.elapsedTime * 2 + i * 0.5) % 10);
        }
      });
    }
  });

  const flowPath1 = [
    new THREE.Vector3(-5, 1.5, 0),
    new THREE.Vector3(0, 1.5, 0),
    new THREE.Vector3(5, 1.5, 0),
  ];

  const flowPath2 = [
    new THREE.Vector3(-5, 1, 0.5),
    new THREE.Vector3(0, 1, 0.5),
    new THREE.Vector3(5, 1, 0.5),
  ];

  return (
    <group ref={flowRef}>
      {/* Flow Lines */}
      <Line
        points={flowPath1}
        color="#00d4ff"
        lineWidth={2}
        dashed
        dashScale={2}
        dashSize={0.2}
        gapSize={0.1}
      />
      <Line
        points={flowPath2}
        color="#7c3aed"
        lineWidth={2}
        dashed
        dashScale={2}
        dashSize={0.2}
        gapSize={0.1}
      />

      {/* Flow Particles */}
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[-5, 1.5, 0]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshBasicMaterial color="#00d4ff" />
        </mesh>
      ))}

      {/* Flow Arrows */}
      <mesh position={[0, 1.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.2, 0.4, 8]} />
        <meshBasicMaterial color="#00d4ff" />
      </mesh>
    </group>
  );
}
