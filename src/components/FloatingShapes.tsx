'use client';

import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Torus, Icosahedron, MeshWobbleMaterial } from '@react-three/drei';

function Blob({ position, color, size, speed, distort }: any) {
  return (
    <Float speed={speed} rotationIntensity={2} floatIntensity={2}>
      <mesh position={position}>
        <Sphere args={[size, 64, 64]}>
          <MeshDistortMaterial
            color={color}
            attach="material"
            distort={distort}
            speed={speed}
            roughness={0}
            metalness={1}
            emissive={color}
            emissiveIntensity={0.2}
          />
        </Sphere>
      </mesh>
    </Float>
  );
}

function Ring({ position, color, size, speed }: any) {
  return (
    <Float speed={speed} rotationIntensity={4} floatIntensity={1}>
      <mesh position={position}>
        <Torus args={[size, size * 0.1, 16, 100]}>
          <MeshWobbleMaterial
            color={color}
            speed={speed}
            factor={0.4}
            roughness={0}
            metalness={1}
          />
        </Torus>
      </mesh>
    </Float>
  );
}

function Crystal({ position, color, size, speed }: any) {
  return (
    <Float speed={speed} rotationIntensity={5} floatIntensity={2}>
      <mesh position={position}>
        <Icosahedron args={[size, 0]}>
          <meshStandardMaterial
            color={color}
            wireframe
            transparent
            opacity={0.3}
          />
        </Icosahedron>
      </mesh>
    </Float>
  );
}

export default function FloatingShapes() {
  return (
    <div className="absolute inset-0 -z-10 opacity-60">
      <Canvas camera={{ position: [0, 0, 15], fov: 75 }}>
        <ambientLight intensity={1} />
        <spotLight position={[20, 20, 10]} angle={0.15} penumbra={1} intensity={2} />
        <pointLight position={[-20, -20, -10]} color="#8b5cf6" intensity={2} />
        <pointLight position={[20, 20, 10]} color="#3b82f6" intensity={2} />
        
        <Blob position={[-8, 5, -2]} color="#8b5cf6" size={1.8} speed={2} distort={0.5} />
        <Blob position={[10, -4, -5]} color="#3b82f6" size={2.5} speed={1.5} distort={0.4} />
        <Ring position={[-5, -6, 2]} color="#ffffff" size={1.2} speed={3} />
        <Ring position={[6, 7, -3]} color="#8b5cf6" size={0.8} speed={2} />
        <Crystal position={[0, 0, -10]} color="#3b82f6" size={10} speed={0.5} />
        
        {/* Particle field-like elements */}
        <Crystal position={[-12, -2, 0]} color="#ffffff" size={0.5} speed={4} />
        <Crystal position={[12, 5, 2]} color="#ffffff" size={0.3} speed={3} />
      </Canvas>
    </div>
  );
}
