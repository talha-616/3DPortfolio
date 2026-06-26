import React, { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';

export function usePointerParallax() {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const fn = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', fn);
    return () => window.removeEventListener('pointermove', fn);
  }, []);
  return pointer;
}

function CentralObject({ groupRef, materialRef, wireRef, pointer }) {
  const tiltRef = useRef();
  useFrame((_, delta) => {
    if (tiltRef.current) {
      tiltRef.current.rotation.x = THREE.MathUtils.damp(tiltRef.current.rotation.x, pointer.current.y * 0.25, 4, delta);
      tiltRef.current.rotation.y = THREE.MathUtils.damp(tiltRef.current.rotation.y, pointer.current.x * 0.25, 4, delta);
    }
    if (groupRef.current) groupRef.current.rotation.z += delta * 0.04;
  });
  return (
    <group ref={groupRef}>
      <group ref={tiltRef}>
        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[1.45, 6]} />
          <MeshDistortMaterial ref={materialRef} color="#3EC6FF" distort={0.35} speed={1.6} roughness={0.05} metalness={0.15} transmission={0.92} thickness={1.4} ior={1.3} transparent opacity={0.85} envMapIntensity={1.2} />
        </mesh>
        <mesh ref={wireRef} scale={1.18}>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshBasicMaterial color="#3EC6FF" wireframe transparent opacity={0.35} />
        </mesh>
      </group>
    </group>
  );
}

// Floating particles background
function Particles() {
  const mesh = useRef();
  const count = 180;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 22;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 22;
  }
  useFrame((state) => {
    if (mesh.current) mesh.current.rotation.y = state.clock.elapsedTime * 0.012;
  });
  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#3EC6FF" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

export function Scene({ groupRef, materialRef, wireRef, pointLightRef, pointer }) {
  return (
    <Canvas dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }} camera={{ position: [0, 0, 6], fov: 42 }}>
      <color attach="background" args={['#070809']} />
      <ambientLight intensity={0.35} color="#1a1c22" />
      <pointLight ref={pointLightRef} position={[3, 2, 4]} intensity={3.5} color="#3EC6FF" distance={12} />
      <directionalLight position={[-4, -2, -3]} intensity={0.6} color="#9D5CFF" />
      <Suspense fallback={null}>
        <Environment preset="city" />
        <CentralObject groupRef={groupRef} materialRef={materialRef} wireRef={wireRef} pointer={pointer} />
        <Particles />
      </Suspense>
      <fog attach="fog" args={['#070809', 8, 18]} />
    </Canvas>
  );
}
