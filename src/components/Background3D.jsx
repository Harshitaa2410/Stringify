import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';

function FloatingShape({ position, geometry, color, speed = 1, scale = 1, wireframe = false }) {
  const meshRef = useRef(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.18 * speed;
    meshRef.current.rotation.y += delta * 0.24 * speed;
    const t = state.clock.getElapsedTime();
    meshRef.current.position.y = position[1] + Math.sin(t * speed * 0.8 + position[0]) * 0.25;
  });

  return (
    <Float speed={1.5 * speed} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {geometry === 'icosahedron' && <icosahedronGeometry args={[1, 0]} />}
        {geometry === 'torusKnot' && <torusKnotGeometry args={[0.75, 0.22, 100, 16]} />}
        {geometry === 'octahedron' && <octahedronGeometry args={[1, 0]} />}
        {geometry === 'torus' && <torusGeometry args={[0.9, 0.25, 16, 48]} />}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={wireframe ? 0.55 : 0.25}
          roughness={0.2}
          metalness={0.8}
          wireframe={wireframe}
          transparent
          opacity={wireframe ? 0.45 : 0.3}
        />
      </mesh>
    </Float>
  );
}

function Scene({ isDark }) {
  const groupRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const targetX = state.pointer.x * 0.35;
    const targetY = state.pointer.y * 0.25;
    groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.03;
    groupRef.current.rotation.x += (-targetY - groupRef.current.rotation.x) * 0.03;
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.45 : 0.75} />
      <pointLight position={[8, 8, 8]} intensity={1.8} color="#a855f7" />
      <pointLight position={[-8, -6, 6]} intensity={1.5} color="#06b6d4" />
      <pointLight position={[0, 6, -6]} intensity={1.2} color="#3b82f6" />

      <group ref={groupRef}>
        <FloatingShape
          position={[-4.2, 2.1, -3.5]}
          geometry="icosahedron"
          color="#a855f7"
          speed={0.9}
          scale={1.3}
          wireframe
        />
        <FloatingShape
          position={[4.5, -1.6, -4]}
          geometry="torusKnot"
          color="#06b6d4"
          speed={0.7}
          scale={0.95}
          wireframe
        />
        <FloatingShape
          position={[-3.2, -2.5, -2.5]}
          geometry="octahedron"
          color="#3b82f6"
          speed={1.1}
          scale={1.0}
        />
        <FloatingShape
          position={[3.6, 2.4, -5]}
          geometry="torus"
          color="#8b5cf6"
          speed={0.8}
          scale={1.1}
          wireframe
        />
        <FloatingShape
          position={[0.4, -3.0, -5.5]}
          geometry="icosahedron"
          color="#22d3ee"
          speed={0.65}
          scale={1.15}
          wireframe
        />
      </group>

      <Sparkles
        count={isDark ? 90 : 50}
        scale={[14, 10, 10]}
        size={isDark ? 2.2 : 1.6}
        speed={0.35}
        opacity={isDark ? 0.55 : 0.3}
        color={isDark ? '#38bdf8' : '#7c3aed'}
      />
    </>
  );
}

export default function Background3D({ isDark }) {
  return (
    <div className="bg-3d-wrapper" aria-hidden="true">
      <div className="bg-gradient-orbs">
        <div className="orb orb-purple" />
        <div className="orb orb-cyan" />
        <div className="orb orb-blue" />
      </div>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene isDark={isDark} />
      </Canvas>
    </div>
  );
}
