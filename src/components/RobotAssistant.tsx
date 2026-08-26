'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, ContactShadows, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';

function RobotCore() {
  const coreRef = useRef<THREE.Mesh>(null!);
  const ring1Ref = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);
  const scanRingRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    // Core floating & pulse
    coreRef.current.position.y = Math.sin(t * 0.5) * 0.2;
    const pulse = 1 + Math.sin(t * 2) * 0.05;
    coreRef.current.scale.set(pulse, pulse, pulse);

    // Orbital rings rotation
    ring1Ref.current.rotation.z = t * 0.5;
    ring1Ref.current.rotation.x = t * 0.2;
    ring2Ref.current.rotation.y = t * 0.4;
    ring2Ref.current.rotation.z = t * 0.3;

    // Scan ring animation
    scanRingRef.current.position.y = Math.sin(t * 1.5) * 1.5;
    scanRingRef.current.rotation.x = Math.PI / 2;
    
    // Mouse follow interaction
    const mouse = state.mouse;
    coreRef.current.rotation.y = THREE.MathUtils.lerp(coreRef.current.rotation.y, mouse.x * 0.8, 0.1);
    coreRef.current.rotation.x = THREE.MathUtils.lerp(coreRef.current.rotation.x, -mouse.y * 0.8, 0.1);
  });

  return (
    <group scale={1.8}>
      {/* Central Neural Core */}
      <Sphere ref={coreRef} args={[1, 100, 100]} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
        <MeshDistortMaterial
          color={hovered ? "#a78bfa" : "#8b5cf6"}
          attach="material"
          distort={0.4}
          speed={3}
          roughness={0}
          metalness={1}
          emissive={hovered ? "#8b5cf6" : "#4c1d95"}
          emissiveIntensity={2}
        />
      </Sphere>

      {/* Primary Orbital Ring */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2, 0.02, 16, 100]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={5} transparent opacity={0.6} />
      </mesh>
      
      {/* Secondary Orbital Ring */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.5, 0.01, 16, 100]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={3} transparent opacity={0.4} />
      </mesh>

      {/* Dynamic Scan Ring */}
      <mesh ref={scanRingRef}>
        <torusGeometry args={[2.2, 0.005, 16, 100]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={10} transparent opacity={0.8} />
      </mesh>

      {/* Inner Energy Aura */}
      <Sphere args={[1.1, 32, 32]}>
        <meshStandardMaterial
          color="#8b5cf6"
          transparent
          opacity={0.05}
          wireframe
        />
      </Sphere>

      {/* Distant Particle Field - Deterministic to avoid hydration mismatch */}
      {[...Array(20)].map((_, i) => (
        <mesh key={i} position={[((i * 7) % 6) - 3, ((i * 13) % 6) - 3, ((i * 3) % 6) - 3]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} transparent opacity={0.3} />
        </mesh>
      ))}
    </group>
  );
}

export default function RobotAssistant() {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }} gl={{ alpha: true }}>
        <ambientLight intensity={1} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={10} />
        <pointLight position={[-10, -10, -10]} color="#8b5cf6" intensity={5} />
        <PresentationControls 
          global 
          config={{ mass: 2, tension: 500 }} 
          snap={{ mass: 4, tension: 1500 }} 
          rotation={[0, 0.3, 0]} 
          polar={[-Math.PI / 3, Math.PI / 3]} 
          azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
        >
          <Float speed={3} rotationIntensity={2} floatIntensity={2}>
            <RobotCore />
          </Float>
        </PresentationControls>
        <ContactShadows position={[0, -4, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
      </Canvas>
    </div>
  );
}
