'use client';

import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT_DESKTOP = 2000;
const PARTICLE_COUNT_MOBILE = 500;
const VIOLET = new THREE.Color('#8B5CF6');
const CYAN = new THREE.Color('#06B6D4');

function ParticleField({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const initialPositions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, [count]);

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = (initialPositions[i * 3 + 1] + 10) / 20;
      const color = VIOLET.clone().lerp(CYAN, t);
      arr[i * 3] = color.r;
      arr[i * 3 + 1] = color.g;
      arr[i * 3 + 2] = color.b;
    }
    return arr;
  }, [count, initialPositions]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const positions = pointsRef.current.geometry.attributes.position
      .array as Float32Array;
    const t = clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] =
        initialPositions[i * 3 + 1] + Math.sin(t * 0.3 + i * 0.01) * 0.15;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={initialPositions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.04} vertexColors transparent opacity={0.8} />
    </points>
  );
}

function FloatingShape({
  geometry,
  position,
  mouse,
}: {
  geometry: THREE.BufferGeometry;
  position: [number, number, number];
  mouse: { x: number; y: number };
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const target = useRef({ x: 0, y: 0 });

  useFrame(() => {
    if (!meshRef.current) return;
    target.current.x += (mouse.x * 0.015 - target.current.x) * 0.05;
    target.current.y += (-mouse.y * 0.015 - target.current.y) * 0.05;
    meshRef.current.rotation.x += 0.003;
    meshRef.current.rotation.y += 0.003;
    meshRef.current.position.x = position[0] + target.current.x;
    meshRef.current.position.y = position[1] + target.current.y;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={position}>
      <meshStandardMaterial
        color="#8B5CF6"
        emissive="#06B6D4"
        emissiveIntensity={0.3}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

function Scene({ isMobile }: { isMobile: boolean }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const violetLightRef = useRef<THREE.PointLight>(null);
  const cyanLightRef = useRef<THREE.PointLight>(null);

  const icosahedron = useMemo(() => new THREE.IcosahedronGeometry(0.8, 0), []);
  const torusKnot = useMemo(() => new THREE.TorusKnotGeometry(0.5, 0.15, 100, 16), []);
  const octahedron = useMemo(() => new THREE.OctahedronGeometry(0.7, 0), []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (violetLightRef.current) {
      violetLightRef.current.position.x = Math.sin(t * 0.5) * 4;
      violetLightRef.current.position.z = Math.cos(t * 0.5) * 4;
    }
    if (cyanLightRef.current) {
      cyanLightRef.current.position.x = Math.cos(t * 0.4) * 3;
      cyanLightRef.current.position.z = Math.sin(t * 0.4) * 3;
    }
  });

  const particleCount = isMobile ? PARTICLE_COUNT_MOBILE : PARTICLE_COUNT_DESKTOP;

  return (
    <>
      <ambientLight color="#1a1a2e" intensity={0.4} />
      <pointLight ref={violetLightRef} color="#8B5CF6" intensity={2} />
      <pointLight ref={cyanLightRef} color="#06B6D4" intensity={1.5} />
      <ParticleField count={particleCount} />
      {!isMobile && (
        <>
          <FloatingShape geometry={icosahedron} position={[-2, 1, 0]} mouse={mouse} />
          <FloatingShape geometry={torusKnot} position={[2, -0.5, -1]} mouse={mouse} />
          <FloatingShape geometry={octahedron} position={[0, 0.5, 1]} mouse={mouse} />
        </>
      )}
    </>
  );
}

export function HeroCanvas() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (isMobile) {
    return <div className="absolute inset-0 hero-mobile-gradient" aria-hidden />;
  }

  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
