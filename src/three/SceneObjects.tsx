import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

export function HeroBlob() {
  const mesh = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;
    m.rotation.y += delta * 0.15;
    m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, pointer.y * 0.35, 0.05);
    m.rotation.z = THREE.MathUtils.lerp(m.rotation.z, pointer.x * 0.15, 0.05);
    m.position.x = THREE.MathUtils.lerp(m.position.x, pointer.x * 0.4, 0.04);
    m.position.y = THREE.MathUtils.lerp(m.position.y, pointer.y * 0.25 + Math.sin(state.clock.elapsedTime * 0.6) * 0.12, 0.04);
  });

  return (
    <mesh ref={mesh} scale={1.35}>
      <icosahedronGeometry args={[1, 64]} />
      <MeshDistortMaterial
        color="#7C3AED"
        emissive="#4C1D95"
        emissiveIntensity={0.25}
        roughness={0.12}
        metalness={0.1}
        distort={0.45}
        speed={2.2}
        clearcoat={1}
        clearcoatRoughness={0.15}
      />
    </mesh>
  );
}

export function Orbiters() {
  const group = useRef<THREE.Group>(null);
  const items = useMemo(
    () => [
      { radius: 2.4, speed: 0.5, size: 0.16, color: '#E879F9' },
      { radius: 2.8, speed: -0.35, size: 0.12, color: '#A855F7' },
      { radius: 2.1, speed: 0.7, size: 0.1, color: '#C4B5FD' },
      { radius: 3.1, speed: -0.25, size: 0.14, color: '#7C3AED' },
      { radius: 2.6, speed: 0.42, size: 0.09, color: '#F0ABFC' },
    ],
    []
  );

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.12;
    g.children.forEach((child, i) => {
      const it = items[i];
      const t = state.clock.elapsedTime * it.speed + (i * Math.PI * 2) / items.length;
      child.position.set(Math.cos(t) * it.radius, Math.sin(t * 1.3) * 0.6, Math.sin(t) * it.radius);
    });
  });

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <mesh key={i}>
          <octahedronGeometry args={[it.size, 0]} />
          <meshStandardMaterial
            color={it.color}
            emissive={it.color}
            emissiveIntensity={0.9}
            roughness={0.3}
            metalness={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

export function ParticleField({ count = 900, spread = 16 }: { count?: number; spread?: number }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      arr[i] = (Math.random() - 0.5) * spread;
    }
    return arr;
  }, [count, spread]);

  useFrame((state, delta) => {
    const p = points.current;
    if (!p) return;
    p.rotation.y += delta * 0.02;
    p.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.08;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#A855F7" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}
