"use client";

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { Text } from '@react-three/drei';

interface IndustrialMachineProps {
  position: [number, number, number];
  showThermal?: boolean;
}

export default function IndustrialMachine({ position, showThermal = false }: IndustrialMachineProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [temp] = useState(65 + Math.random() * 20);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  const thermalColor = showThermal
    ? temp > 80
      ? '#ff0000'
      : temp > 70
      ? '#ff8800'
      : '#00ff00'
    : '#4a5568';

  return (
    <group position={position}>
      {/* Machine Base */}
      <mesh ref={meshRef} castShadow receiveShadow position={[0, 1, 0]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial
          color={hovered ? '#00d4ff' : thermalColor}
          metalness={0.8}
          roughness={0.2}
          emissive={showThermal ? thermalColor : '#000000'}
          emissiveIntensity={showThermal ? 0.5 : 0}
        />
      </mesh>

      {/* Machine Top */}
      <mesh castShadow receiveShadow position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 1, 32]} />
        <meshStandardMaterial
          color={hovered ? '#7c3aed' : '#2d3748'}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Status Indicator */}
      <mesh position={[0, 3.2, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color="#10b981"
          emissive="#10b981"
          emissiveIntensity={1}
          toneMapped={false}
        />
      </mesh>

      {/* Label */}
      <Text
        position={[0, 3.5, 0]}
        fontSize={0.3}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {showThermal ? `${temp.toFixed(1)}°C` : 'Machine'}
      </Text>

      {/* Interactive hitbox */}
      <mesh
        position={[0, 1, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        visible={false}
      >
        <boxGeometry args={[2.5, 4, 2.5]} />
      </mesh>
    </group>
  );
}
