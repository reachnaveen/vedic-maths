import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createFaceTexture } from './textureHelpers';
import WebGLBoundary from './WebGLBoundary';

function StageSparkles({ active }) {
  const ref = useRef();
  const count = 28;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      arr[i * 3] = Math.cos(a) * (1.8 + (i % 3) * 0.7);
      arr[i * 3 + 1] = (((i * 47) % 100) / 100 - 0.5) * 2.4;
      arr[i * 3 + 2] = Math.sin(a) * 1.1;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.65;
    }
  });

  if (!active) return null;
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.16} color="#FDE047" transparent opacity={0.95} />
    </points>
  );
}

function ToyBlock({
  position = [0, 0, 0],
  size = [1.15, 1.15, 0.85],
  text,
  subText = '',
  bgTop = '#FBBF24',
  bgBottom = '#EA580C',
  visible = true,
  pulse = false,
  spin = false,
  bobPhase = 0
}) {
  const meshRef = useRef();

  const material = useMemo(() => {
    const tex = createFaceTexture({ text, subText, bgTop, bgBottom });
    return new THREE.MeshPhysicalMaterial({
      map: tex,
      roughness: 0.22,
      metalness: 0.08,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12
    });
  }, [text, subText, bgTop, bgBottom]);

  const targetPos = useMemo(() => new THREE.Vector3(...position), [position[0], position[1], position[2]]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (!meshRef.current) return;

    const targetScale = visible ? (pulse ? 1 + Math.sin(t * 5) * 0.08 : 1) : 0.001;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), dt * 9);

    const bobY = Math.sin(t * 2.2 + bobPhase) * 0.07;
    const goal = new THREE.Vector3(targetPos.x, targetPos.y + bobY, targetPos.z);
    meshRef.current.position.lerp(goal, dt * 7);

    if (spin && visible) {
      meshRef.current.rotation.y = Math.sin(t * 1.5) * 0.38;
    } else {
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, 0, dt * 6);
    }
  });

  return (
    <mesh ref={meshRef} position={position} material={material}>
      <boxGeometry args={size} />
    </mesh>
  );
}

function ReferenceCircles3DScene({ visual, stepIndex }) {
  const { a, b, ref = 10, diffA, diffB, subtotal, finalAnswer } = visual;
  const aAbove = diffA > 0;
  const bAbove = diffB > 0;
  const fmt = (n) => (n >= 0 ? `+${n}` : `${n}`);

  return (
    <group position={[0, 0.05, 0]}>
      <ToyBlock position={[-3.0, 0.15, 0]} size={[1.05, 1.05, 0.85]} text={ref} subText="REF" bgTop="#8B5CF6" bgBottom="#4F46E5" pulse={stepIndex === 3} bobPhase={0} />
      <ToyBlock position={[-1.35, 0.15, 0]} size={[1.2, 1.2, 0.9]} text={a} bgTop="#FBBF24" bgBottom="#EA580C" pulse={stepIndex === 2} bobPhase={0.6} />
      <ToyBlock position={[-0.2, 0.15, -0.15]} size={[0.6, 0.6, 0.5]} text="×" bgTop="#94A3B8" bgBottom="#475569" bobPhase={1.2} />
      <ToyBlock position={[0.95, 0.15, 0]} size={[1.2, 1.2, 0.9]} text={b} bgTop="#38BDF8" bgBottom="#0284C7" bobPhase={1.8} />

      <ToyBlock
        position={[-1.35, aAbove ? 1.32 : -1.02, 0.25]}
        size={[0.88, 0.88, 0.72]}
        text={fmt(diffA)}
        bgTop={aAbove ? '#34D399' : '#FB7185'}
        bgBottom={aAbove ? '#0D9488' : '#E11D48'}
        visible={stepIndex >= 1}
        pulse={stepIndex === 4}
        bobPhase={0.9}
      />
      <ToyBlock
        position={[0.95, bAbove ? 1.32 : -1.02, 0.25]}
        size={[0.88, 0.88, 0.72]}
        text={fmt(diffB)}
        bgTop={bAbove ? '#34D399' : '#FB7185'}
        bgBottom={bAbove ? '#0D9488' : '#E11D48'}
        visible={stepIndex >= 1}
        pulse={stepIndex === 2 || stepIndex === 4}
        bobPhase={1.5}
      />

      <ToyBlock
        position={[2.7, 0.45, 0.15]}
        size={[1.28, 0.9, 0.78]}
        text={subtotal.toLocaleString()}
        subText={`× ${ref}`}
        bgTop="#A78BFA"
        bgBottom="#6D28D9"
        visible={stepIndex >= 3 && stepIndex < 4}
        pulse={stepIndex === 3}
        bobPhase={2.2}
      />

      <ToyBlock
        position={[2.75, 0.15, 0.35]}
        size={[1.48, 1.35, 1.0]}
        text={finalAnswer.toLocaleString()}
        subText="ANSWER"
        bgTop="#E879F9"
        bgBottom="#7C3AED"
        visible={stepIndex >= 4}
        spin={stepIndex >= 4}
        pulse={stepIndex >= 4}
        bobPhase={2.5}
      />

      <StageSparkles active={stepIndex >= 4} />
    </group>
  );
}

function Multiply113DScene({ visual, stepIndex }) {
  const { digits = [], middleSum, carry = 0, finalAnswer, mode } = visual;

  if (mode === 'multi-digit') {
    return (
      <group>
        {digits.map((d, idx) => (
          <ToyBlock
            key={idx}
            position={[-2.2 + idx * 1.1, 0.15, 0]}
            size={[0.92, 1.05, 0.75]}
            text={d}
            bgTop={idx === 0 ? '#E879F9' : '#FBBF24'}
            bgBottom={idx === 0 ? '#9333EA' : '#EA580C'}
            bobPhase={idx * 0.5}
          />
        ))}
        <ToyBlock
          position={[2.3, 0.15, 0.3]}
          size={[1.5, 1.25, 0.95]}
          text={Number(finalAnswer).toLocaleString()}
          subText="× 11"
          bgTop="#34D399"
          bgBottom="#0D9488"
          visible={stepIndex >= 3}
          spin={stepIndex >= 3}
        />
        <StageSparkles active={stepIndex >= 3} />
      </group>
    );
  }

  const [dL, dR] = digits;
  const split = stepIndex >= 1 ? 1.45 : 0.68;

  return (
    <group>
      <ToyBlock
        position={[-split, 0.15, 0]}
        size={[1.2, 1.35, 0.9]}
        text={stepIndex >= 3 && carry > 0 ? dL + carry : dL}
        subText={stepIndex >= 2 && carry > 0 ? '+1' : ''}
        bgTop="#FBBF24"
        bgBottom="#EA580C"
        pulse={stepIndex >= 3 && carry > 0}
        bobPhase={0}
      />
      <ToyBlock
        position={[0, stepIndex >= 2 ? 0.15 : 2.6, 0.22]}
        size={[1.2, 1.35, 0.95]}
        text={stepIndex >= 3 && carry > 0 ? middleSum % 10 : middleSum}
        subText={`${dL}+${dR}`}
        bgTop="#E879F9"
        bgBottom="#9333EA"
        visible={stepIndex >= 2}
        spin={stepIndex >= 3}
        bobPhase={1}
      />
      <ToyBlock
        position={[split, 0.15, 0]}
        size={[1.2, 1.35, 0.9]}
        text={dR}
        bgTop="#38BDF8"
        bgBottom="#0284C7"
        bobPhase={2}
      />
      <StageSparkles active={stepIndex >= 3} />
    </group>
  );
}

function Fraction3DScene({ visual, stepIndex }) {
  const { op, n1, d1, n2, d2, newNum, newDen, simplifiedAnswer } = visual;

  return (
    <group>
      <ToyBlock position={[-2.5, 0.78, 0]} size={[0.95, 0.88, 0.76]} text={n1} bgTop="#FBBF24" bgBottom="#EA580C" bobPhase={0} />
      <mesh position={[-2.5, 0.16, 0]}>
        <boxGeometry args={[1.15, 0.14, 0.6]} />
        <meshPhysicalMaterial color="#334155" roughness={0.3} clearcoat={0.8} />
      </mesh>
      <ToyBlock position={[-2.5, -0.45, 0]} size={[0.95, 0.88, 0.76]} text={d1} bgTop="#E879F9" bgBottom="#9333EA" bobPhase={0.5} />

      <ToyBlock position={[-1.35, 0.16, -0.1]} size={[0.62, 0.62, 0.5]} text={op === '-' ? '−' : op} bgTop="#64748B" bgBottom="#334155" />

      <ToyBlock position={[-0.2, 0.78, 0]} size={[0.95, 0.88, 0.76]} text={n2} bgTop="#E879F9" bgBottom="#9333EA" bobPhase={1} />
      <mesh position={[-0.2, 0.16, 0]}>
        <boxGeometry args={[1.15, 0.14, 0.6]} />
        <meshPhysicalMaterial color="#334155" roughness={0.3} clearcoat={0.8} />
      </mesh>
      <ToyBlock position={[-0.2, -0.45, 0]} size={[0.95, 0.88, 0.76]} text={d2} bgTop="#FBBF24" bgBottom="#EA580C" bobPhase={1.5} />

      <ToyBlock position={[0.95, 0.16, -0.1]} size={[0.58, 0.58, 0.45]} text="=" bgTop="#94A3B8" bgBottom="#475569" visible={stepIndex >= 1} />

      <ToyBlock
        position={[2.2, 0.8, 0.2]}
        size={[1.25, 0.92, 0.88]}
        text={simplifiedAnswer ? simplifiedAnswer.split('/')[0] : newNum}
        subText="TOP"
        bgTop="#34D399"
        bgBottom="#0D9488"
        visible={stepIndex >= 1}
        spin={stepIndex >= 3}
        bobPhase={2}
      />
      {stepIndex >= 2 && (
        <mesh position={[2.2, 0.16, 0.2]}>
          <boxGeometry args={[1.35, 0.16, 0.7]} />
          <meshPhysicalMaterial color="#FBBF24" metalness={0.5} roughness={0.2} clearcoat={1} />
        </mesh>
      )}
      <ToyBlock
        position={[2.2, -0.48, 0.2]}
        size={[1.25, 0.92, 0.88]}
        text={simplifiedAnswer ? simplifiedAnswer.split('/')[1] || '' : newDen}
        subText="BOTTOM"
        bgTop="#38BDF8"
        bgBottom="#2563EB"
        visible={stepIndex >= 2}
        spin={stepIndex >= 3}
        bobPhase={2.5}
      />
      <StageSparkles active={stepIndex >= 3} />
    </group>
  );
}

function GenericProblem3DScene({ problem, answer, stepIndex, maxSteps }) {
  const done = stepIndex >= maxSteps;
  return (
    <group>
      <ToyBlock position={[-1.35, 0.15, 0]} size={[2.45, 1.3, 0.9]} text={problem} subText="PROBLEM" bgTop="#38BDF8" bgBottom="#4F46E5" bobPhase={0} />
      <ToyBlock position={[0.45, 0.15, -0.1]} size={[0.65, 0.65, 0.5]} text="=" bgTop="#94A3B8" bgBottom="#475569" visible={stepIndex >= 1} />
      <ToyBlock
        position={[2.1, 0.15, 0.25]}
        size={[1.85, 1.35, 0.95]}
        text={done ? answer : '?'}
        subText={done ? 'SOLVED!' : `STEP ${stepIndex + 1}`}
        bgTop={done ? '#34D399' : '#FBBF24'}
        bgBottom={done ? '#0D9488' : '#EA580C'}
        spin={done}
        pulse={done}
        bobPhase={1.2}
      />
      <StageSparkles active={done} />
    </group>
  );
}

function DraggableStageRig({ rotX, rotY, children }) {
  const rigRef = useRef();
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (rigRef.current) {
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, rotX, dt * 8);
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, rotY, dt * 8);
    }
  });
  return <group ref={rigRef}>{children}</group>;
}

export default function ToyBlockStage3D({ visualEngine, visual, stepIndex, problem, answer, maxSteps = 3 }) {
  const [rot, setRot] = useState({ x: 0.08, y: 0 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });

  const handlePointerDown = (e) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    setRot((r) => ({
      x: Math.max(-0.45, Math.min(0.45, r.x + dy * 0.008)),
      y: Math.max(-0.9, Math.min(0.9, r.y + dx * 0.009))
    }));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <WebGLBoundary fallback={null}>
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onDoubleClick={() => setRot({ x: 0.08, y: 0 })}
        className="w-full h-56 sm:h-64 rounded-2xl bg-gradient-to-b from-sky-50/90 via-white/75 to-amber-50/85 border-2 border-violet-200/80 relative overflow-hidden mb-3 shadow-inner cursor-grab active:cursor-grabbing select-none"
      >
        <span className="absolute top-2.5 left-3 z-10 px-2.5 py-0.5 rounded-full bg-white/85 border border-violet-200 text-[10px] font-extrabold uppercase text-violet-700 pointer-events-none">
          🧊 Drag to Spin 3D Blocks
        </span>

        <Canvas dpr={[1, 2]} camera={{ position: [0, 0.35, 6.4], fov: 40 }} gl={{ alpha: true, antialias: true }}>
          <ambientLight intensity={1.15} />
          <hemisphereLight args={['#FFFBEB', '#C7D2FE', 0.95]} />
          <directionalLight position={[5, 7, 6]} intensity={1.65} color="#FFFFFF" />
          <pointLight position={[-4, 3, 4]} intensity={1.15} color="#FDE047" />
          <pointLight position={[4, -2, 3]} intensity={0.9} color="#F472B6" />

          <DraggableStageRig rotX={rot.x} rotY={rot.y}>
            {visualEngine === 'reference-circles' && visual ? (
              <ReferenceCircles3DScene visual={visual} stepIndex={stepIndex} />
            ) : visualEngine === 'multiply-11' && visual ? (
              <Multiply113DScene visual={visual} stepIndex={stepIndex} />
            ) : visualEngine === 'fraction-butterfly' && visual ? (
              <Fraction3DScene visual={visual} stepIndex={stepIndex} />
            ) : (
              <GenericProblem3DScene
                problem={problem}
                answer={answer}
                stepIndex={stepIndex}
                maxSteps={maxSteps}
              />
            )}
          </DraggableStageRig>
        </Canvas>
      </div>
    </WebGLBoundary>
  );
}
