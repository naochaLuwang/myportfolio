import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Icosahedron, MeshDistortMaterial, Sphere } from '@react-three/drei';

export default function DeveloperObject() {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Center glowing core */}
      <Sphere args={[1, 32, 32]}>
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={2} toneMapped={false} />
      </Sphere>

      {/* Abstract geometric shell */}
      <Icosahedron args={[1.5, 0]} wireframe>
        <meshStandardMaterial color="#ff003c" wireframe transparent opacity={0.5} />
      </Icosahedron>
      
      {/* Distorted outer aura */}
      <Sphere args={[1.8, 64, 64]}>
        <MeshDistortMaterial 
          color="#8a2be2" 
          transparent 
          opacity={0.3} 
          distort={0.4} 
          speed={2} 
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
      
      {/* Satellites */}
      <mesh position={[2.5, 0, 0]}>
        <boxGeometry args={[0.3, 0.3, 0.3]} />
        <meshStandardMaterial color="#ffffff" metalness={0.8} roughness={0.2} />
      </mesh>
      
      <mesh position={[-2, 1.5, 0]}>
        <octahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1} toneMapped={false} />
      </mesh>
    </group>
  );
}
