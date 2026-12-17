import React, { useState, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles as SparkleIcon } from 'lucide-react';
import * as THREE from 'three';
import { createFaceTexture } from './textureHelpers';
import WebGLBoundary from './WebGLBoundary';
import MathCube3D from '../MathCube3D';
import { soundFX } from '../../utils/sound';

// BoxGeometry material order: [+X (right), -X (left), +Y (top), -Y (bottom), +Z (front), -Z (back)]
const CUBE_FACES = [
  { id: 'add', label: '+', sub: 'Add', op: 'add', bgTop: '#34D399', bgBottom: '#0D9488', landX: 0, landY: -Math.PI / 2 },
  { id: 'subtract', label: '−', sub: 'Subtract', op: 'subtract', bgTop: '#FB7185', bgBottom: '#DB2777', landX: 0, landY: Math.PI / 2 },
  { id: 'speed', label: '100', sub: 'Speed', op: 'all', bgTop: '#8B5CF6', bgBottom: '#C026D3', landX: Math.PI / 2, landY: 0 },
  { id: 'surprise', label: '⚡', sub: 'Surprise', op: 'all', bgTop: '#FDE047', bgBottom: '#F59E0B', landX: -Math.PI / 2, landY: 0 },
  { id: 'multiply', label: '×', sub: 'Multiply', op: 'multiply', bgTop: '#FBBF24', bgBottom: '#EA580C', landX: 0, landY: 0 },
  { id: 'divide', label: '÷', sub: 'Divide', op: 'divide', bgTop: '#38BDF8', bgBottom: '#4F46E5', landX: 0, landY: Math.PI }
];

function GoldSparkles({ count = 22, radius = 2.1 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = radius * (0.55 + ((i * 37) % 100) / 140);
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = (((i * 53) % 100) / 100 - 0.5) * 2.2;
      arr[i * 3 + 2] = Math.sin(a) * r * 0.6;
    }
    return arr;
  }, [count, radius]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.35;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.14} color="#FEF08A" transparent opacity={0.9} />
    </points>
  );
}

function SoftGroundShadow({ y = -1.35, scale = 2.4 }) {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
    g.addColorStop(0, 'rgba(15, 23, 42, 0.32)');
    g.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  }, []);

  return (
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[scale, scale]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
}

function ToyboxScene({ targetRot, isIdle, jumpTrigger, onCubeClick }) {
  const cubeRef = useRef();
  const ringRef = useRef();
  const gemRef = useRef();
  const coralRef = useRef();
  const jumpProgress = useRef(1);
  const lastTrigger = useRef(0);
  const [hovered, setHovered] = useState(false);

  const materials = useMemo(() => {
    return CUBE_FACES.map((f) => {
      const tex = createFaceTexture({
        text: f.label,
        subText: f.sub,
        bgTop: f.bgTop,
        bgBottom: f.bgBottom
      });
      return new THREE.MeshPhysicalMaterial({
        map: tex,
        roughness: 0.2,
        metalness: 0.08,
        clearcoat: 0.9,
        clearcoatRoughness: 0.12
      });
    });
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (jumpTrigger !== lastTrigger.current) {
      lastTrigger.current = jumpTrigger;
      jumpProgress.current = 0;
    }

    if (cubeRef.current) {
      if (isIdle) {
        cubeRef.current.rotation.x = Math.sin(t * 0.75) * 0.35 - 0.18;
        cubeRef.current.rotation.y += dt * (hovered ? 1.55 : 0.78);
      } else {
        cubeRef.current.rotation.x = THREE.MathUtils.lerp(cubeRef.current.rotation.x, targetRot.x, dt * 6.5);
        cubeRef.current.rotation.y = THREE.MathUtils.lerp(cubeRef.current.rotation.y, targetRot.y, dt * 6.5);
      }

      const idleBob = Math.sin(t * 2.2) * 0.14;
      if (jumpProgress.current < 1) {
        jumpProgress.current = Math.min(1, jumpProgress.current + dt * 1.85);
        const p = jumpProgress.current;
        const height = Math.sin(p * Math.PI) * 0.92;
        const sc = 1 + Math.sin(p * Math.PI) * 0.22;
        cubeRef.current.position.y = height;
        cubeRef.current.scale.setScalar(sc);
      } else {
        cubeRef.current.position.y = THREE.MathUtils.lerp(cubeRef.current.position.y, idleBob, dt * 7);
        const targetSc = hovered ? 1.09 : 1;
        cubeRef.current.scale.lerp(new THREE.Vector3(targetSc, targetSc, targetSc), dt * 8);
      }
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += dt * 0.95;
      ringRef.current.rotation.x = Math.sin(t * 0.9) * 0.45;
      ringRef.current.position.y = 0.72 + Math.sin(t * 2.5) * 0.16;
    }
    if (gemRef.current) {
      gemRef.current.rotation.y -= dt * 1.3;
      gemRef.current.rotation.x += dt * 0.6;
      gemRef.current.position.y = 0.62 + Math.cos(t * 2.3) * 0.16;
    }
    if (coralRef.current) {
      coralRef.current.position.y = -0.68 + Math.sin(t * 2.8 + 1) * 0.14;
    }
  });

  return (
    <>
      <ambientLight intensity={1.15} />
      <hemisphereLight args={['#FFFBEB', '#C7D2FE', 0.95]} />
      <directionalLight position={[4, 6, 5]} intensity={1.65} color="#FFFFFF" />
      <pointLight position={[-4, 3, 4]} intensity={1.25} color="#FDE047" />
      <pointLight position={[3, -2, 3]} intensity={0.95} color="#F472B6" />

      <mesh
        ref={cubeRef}
        material={materials}
        onClick={(e) => {
          e.stopPropagation();
          onCubeClick();
        }}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <boxGeometry args={[1.65, 1.65, 1.65]} />
      </mesh>

      {/* Orbiting Mint 3D Toy Torus */}
      <mesh ref={ringRef} position={[-1.62, 0.72, -0.35]}>
        <torusGeometry args={[0.26, 0.1, 16, 32]} />
        <meshPhysicalMaterial color="#10B981" roughness={0.2} clearcoat={1} />
      </mesh>

      {/* Orbiting Golden 3D Gem Octahedron */}
      <mesh ref={gemRef} position={[1.62, 0.62, -0.25]}>
        <octahedronGeometry args={[0.28, 0]} />
        <meshPhysicalMaterial color="#FBBF24" metalness={0.55} roughness={0.15} clearcoat={1} />
      </mesh>

      {/* Orbiting Coral 3D Toy Sphere */}
      <mesh ref={coralRef} position={[1.42, -0.68, 0.35]}>
        <sphereGeometry args={[0.21, 24, 24]} />
        <meshPhysicalMaterial color="#FB7185" roughness={0.18} clearcoat={1} />
      </mesh>

      <GoldSparkles count={24} radius={2.0} />
      <SoftGroundShadow y={-1.38} scale={2.8} />
    </>
  );
}

export default function HeroToybox3D({ onRollOperation, onPlaySurprise }) {
  const [rollCount, setRollCount] = useState(0);
  const [targetRot, setTargetRot] = useState({ x: 0, y: 0 });
  const [rolledFace, setRolledFace] = useState(null);
  const wrapRef = useRef(null);

  const handleRoll = () => {
    const nextIdx = (rollCount + 1 + Math.floor(Math.random() * (CUBE_FACES.length - 1))) % CUBE_FACES.length;
    const face = CUBE_FACES[nextIdx];
    const nextRoll = rollCount + 1;

    setRollCount(nextRoll);
    const fullSpin = Math.PI * 2;
    setTargetRot((prev) => ({
      x: Math.floor(prev.x / fullSpin) * fullSpin + fullSpin + face.landX - 0.14,
      y: Math.floor(prev.y / fullSpin) * fullSpin + fullSpin + face.landY + 0.16
    }));

    soundFX.playSuccessJingle();

    try {
      const rect = wrapRef.current?.getBoundingClientRect();
      const origin = rect
        ? {
            x: (rect.left + rect.width / 2) / window.innerWidth,
            y: (rect.top + rect.height / 2) / window.innerHeight
          }
        : { x: 0.75, y: 0.3 };
      confetti({ particleCount: 45, spread: 70, startVelocity: 26, origin });
    } catch {
      // Ignore confetti error in headless environment
    }

    setTimeout(() => {
      setRolledFace(face);
      onRollOperation?.(face.op, face);
    }, 450);
  };

  return (
    <WebGLBoundary fallback={<MathCube3D onRollOperation={onRollOperation} onPlaySurprise={onPlaySurprise} />}>
      <div ref={wrapRef} className="flex flex-col items-center justify-center select-none">
        <div
          className="w-52 h-44 sm:w-56 sm:h-48 relative cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label="Roll interactive 3D WebGL math cube"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleRoll();
            }
          }}
        >
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0.35, 4.4], fov: 40 }}
            gl={{ alpha: true, antialias: true }}
          >
            <ToyboxScene
              targetRot={targetRot}
              isIdle={rollCount === 0}
              jumpTrigger={rollCount}
              onCubeClick={handleRoll}
            />
          </Canvas>
        </div>

        <AnimatePresence mode="wait">
          {rolledFace ? (
            <motion.div
              key={`${rolledFace.id}-${rollCount}`}
              initial={{ opacity: 0, y: 6, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="-mt-2 flex flex-col items-center gap-1.5"
            >
              <span className="px-3 py-1 rounded-full bg-white/95 border-2 border-amber-400 text-amber-900 font-extrabold text-xs shadow-sm flex items-center gap-1">
                <SparkleIcon className="w-3.5 h-3.5 text-amber-500" />
                Rolled: {rolledFace.label} {rolledFace.sub}!
              </span>
              {onPlaySurprise && (
                <button
                  type="button"
                  onClick={() => {
                    soundFX.click();
                    onPlaySurprise(rolledFace.op);
                  }}
                  className="btn-3d px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-display font-bold text-xs border-b-2 border-violet-900 shadow cursor-pointer"
                >
                  🚀 Play Random {rolledFace.op === 'all' ? 'Math' : rolledFace.sub} Trick!
                </button>
              )}
            </motion.div>
          ) : (
            <button
              type="button"
              onClick={handleRoll}
              className="btn-3d -mt-2 text-xs font-extrabold text-amber-900 bg-white/85 hover:bg-white px-3.5 py-1.5 rounded-full border-2 border-amber-300 shadow-xs cursor-pointer"
            >
              🎲 Click 3D Toy Cube to Roll!
            </button>
          )}
        </AnimatePresence>
      </div>
    </WebGLBoundary>
  );
}
