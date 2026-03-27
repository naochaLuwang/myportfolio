import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, PerspectiveCamera, Environment } from '@react-three/drei';
import DeveloperObject from './DeveloperObject';
import { Suspense } from 'react';

export default function HeroScene() {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
      
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#00f0ff" />
      <directionalLight position={[-10, -10, -5]} intensity={1} color="#ff003c" />
      <pointLight position={[0, -5, 0]} intensity={0.5} color="#8a2be2" />
      
      {/* 3D Elements */}
      <Suspense fallback={null}>
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
          <DeveloperObject />
        </Float>
        <Environment preset="city" />
      </Suspense>

      {/* Interactivity */}
      <OrbitControls 
        enableZoom={false} 
        enablePan={false}
        autoRotate 
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2 + 0.3}
        minPolarAngle={Math.PI / 2 - 0.3}
      />
    </Canvas>
  );
}
