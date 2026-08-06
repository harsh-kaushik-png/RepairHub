"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function PhoneModel() {
  const phone = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (phone.current) {
      phone.current.rotation.y += 0.01;

      phone.current.rotation.x =
        Math.sin(state.clock.elapsedTime) * 0.08;

      phone.current.position.y =
        Math.sin(state.clock.elapsedTime * 2) * 0.15;
    }
  });

  return (
    <group ref={phone}>

      {/* Phone Body */}

      <mesh>
        <boxGeometry args={[1.3, 2.6, 0.15]} />
        <meshStandardMaterial
          color="#1d4ed8"
          metalness={1}
          roughness={0.2}
        />
      </mesh>

      {/* Screen */}

      <mesh position={[0, 0, 0.081]}>
        <boxGeometry args={[1.15, 2.35, 0.02]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive="#2563eb"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Camera */}

      <mesh position={[0, 1.08, 0.09]}>
        <sphereGeometry args={[0.05, 32, 32]} />
        <meshStandardMaterial color="black" />
      </mesh>

      {/* Flash */}

      <mesh position={[0.12, 1.08, 0.09]}>
        <sphereGeometry args={[0.02, 16, 16]} />
        <meshStandardMaterial
          emissive="white"
          emissiveIntensity={3}
          color="white"
        />
      </mesh>

    </group>
  );
}