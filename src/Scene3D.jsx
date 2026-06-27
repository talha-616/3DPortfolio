import React, { useRef, useEffect, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Environment, Float, Sparkles, Trail } from '@react-three/drei';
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
      tiltRef.current.rotation.x = THREE.MathUtils.damp(tiltRef.current.rotation.x, pointer.current.y * 0.3, 4, delta);
      tiltRef.current.rotation.y = THREE.MathUtils.damp(tiltRef.current.rotation.y, pointer.current.x * 0.3, 4, delta);
    }
    if (groupRef.current) groupRef.current.rotation.z += delta * 0.04;
  });
  return (
    <group ref={groupRef}>
      <group ref={tiltRef}>
        <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.4}>
          <mesh castShadow receiveShadow>
            <icosahedronGeometry args={[1.45, 6]} />
            <MeshDistortMaterial
              ref={materialRef}
              color="#3EC6FF"
              distort={0.35}
              speed={1.6}
              roughness={0.05}
              metalness={0.15}
              transmission={0.92}
              thickness={1.4}
              ior={1.3}
              transparent
              opacity={0.85}
              envMapIntensity={1.2}
            />
          </mesh>
          <mesh ref={wireRef} scale={1.18}>
            <icosahedronGeometry args={[1.45, 1]} />
            <meshBasicMaterial color="#3EC6FF" wireframe transparent opacity={0.35} />
          </mesh>
        </Float>
      </group>
    </group>
  );
}

// Floating orbital rings
function OrbitalRings({ color = '#3EC6FF' }) {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1.current) { ring1.current.rotation.x = t * 0.3; ring1.current.rotation.y = t * 0.2; }
    if (ring2.current) { ring2.current.rotation.x = -t * 0.25; ring2.current.rotation.z = t * 0.35; }
    if (ring3.current) { ring3.current.rotation.y = t * 0.4; ring3.current.rotation.z = -t * 0.2; }
  });
  return (
    <group>
      <mesh ref={ring1}>
        <torusGeometry args={[2.4, 0.008, 8, 80]} />
        <meshBasicMaterial color={color} transparent opacity={0.25} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[2.9, 0.005, 8, 80]} />
        <meshBasicMaterial color="#9D5CFF" transparent opacity={0.2} />
      </mesh>
      <mesh ref={ring3}>
        <torusGeometry args={[3.3, 0.004, 8, 80]} />
        <meshBasicMaterial color={color} transparent opacity={0.15} />
      </mesh>
    </group>
  );
}

// Floating particles background
function Particles() {
  const mesh = useRef();
  const count = 280;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 28;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 28;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 28;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.01;
      mesh.current.rotation.x = state.clock.elapsedTime * 0.005;
    }
  });
  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#3EC6FF" transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

// Secondary smaller orbiting sphere
function OrbitingSphere({ radius = 3.5, speed = 0.6, color = '#9D5CFF', size = 0.12 }) {
  const ref = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed;
    if (ref.current) {
      ref.current.position.x = Math.cos(t) * radius;
      ref.current.position.y = Math.sin(t * 0.7) * 1.2;
      ref.current.position.z = Math.sin(t) * radius;
    }
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 12, 12]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
    </mesh>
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
        <OrbitalRings />
        <Particles />
        <OrbitingSphere radius={3.2} speed={0.5} color="#3EC6FF" size={0.1} />
        <OrbitingSphere radius={2.8} speed={0.8} color="#9D5CFF" size={0.07} />
        <OrbitingSphere radius={3.8} speed={0.35} color="#3EC6FF" size={0.06} />
        <Sparkles count={60} scale={8} size={1.5} speed={0.3} color="#3EC6FF" opacity={0.5} />
      </Suspense>
      <fog attach="fog" args={['#070809', 8, 20]} />
    </Canvas>
  );
}
