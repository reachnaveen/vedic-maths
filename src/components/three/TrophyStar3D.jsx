import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import WebGLBoundary from './WebGLBoundary';

function GoldStarMesh() {
  const starRef = useRef();
  const sparklesRef = useRef();

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const spikes = 5;
    const outerR = 1.05;
    const innerR = 0.48;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / spikes - Math.PI / 2;
      const x = Math.cos(angle) * r;
      const y = -Math.sin(angle) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.08,
      bevelThickness: 0.08
    });
    geo.center();
    return geo;
  }, []);

  const positions = useMemo(() => {
    const count = 18;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      arr[i * 3] = Math.cos(a) * 1.45;
      arr[i * 3 + 1] = Math.sin(a * 2) * 0.9;
      arr[i * 3 + 2] = Math.sin(a) * 0.7;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (starRef.current) {
      starRef.current.rotation.y += dt * 1.5;
      starRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.6) * 0.14;
    }
    if (sparklesRef.current) {
      sparklesRef.current.rotation.y -= dt * 0.8;
    }
  });

  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 5, 5]} intensity={1.85} color="#FFFBEB" />
      <pointLight position={[-3, 2, 3]} intensity={1.4} color="#FDE047" />
      <pointLight position={[3, -2, 3]} intensity={1.0} color="#F472B6" />

      <mesh ref={starRef} geometry={geometry}>
        <meshPhysicalMaterial
          color="#FBBF24"
          emissive="#D97706"
          emissiveIntensity={0.2}
          metalness={0.78}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      <points ref={sparklesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={18} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.13} color="#FEF08A" transparent opacity={0.95} />
      </points>
    </>
  );
}

export default function TrophyStar3D({ className = 'w-24 h-24' }) {
  return (
    <WebGLBoundary fallback={<div className="text-5xl animate-bounce">🏆</div>}>
      <div className={`${className} mx-auto select-none`} aria-hidden="true">
        <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 3.5], fov: 42 }} gl={{ alpha: true, antialias: true }}>
          <GoldStarMesh />
        </Canvas>
      </div>
    </WebGLBoundary>
  );
}
