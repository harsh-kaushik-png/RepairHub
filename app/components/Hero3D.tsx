"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import PhoneModel from "./PhoneModel";

export default function Hero3D() {
  return (
    <div className="w-full h-[550px] my-12">
      <Canvas
        camera={{
          position: [0, 0.5, 4],
          fov: 35,
        }}
      >
        {/* Lights */}

        <ambientLight intensity={1.5} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={2}
        />

        <pointLight
          position={[-5, 5, 5]}
          intensity={2}
        />

        <pointLight
          position={[0, -5, 5]}
          intensity={1}
          color="#4f7cff"
        />

        {/* Phone */}

        <PhoneModel />

        {/* Camera Controls */}

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={2}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}