import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';
import { soundFX } from '../utils/sound';

const FACES = [
  {
    id: 'multiply',
    label: '×',
    sub: 'Multiply',
    op: 'multiply',
    bg: 'from-amber-400 to-orange-500',
    transform: 'translateZ(48px)',
    landX: 0,
    landY: 0
  },
  {
    id: 'divide',
    label: '÷',
    sub: 'Divide',
    op: 'divide',
    bg: 'from-sky-400 to-indigo-600',
    transform: 'rotateY(180deg) translateZ(48px)',
    landX: 0,
    landY: 180
  },
  {
    id: 'add',
    label: '+',
    sub: 'Add',
    op: 'add',
    bg: 'from-emerald-400 to-teal-500',
    transform: 'rotateY(90deg) translateZ(48px)',
    landX: 0,
    landY: -90
  },
  {
    id: 'subtract',
    label: '−',
    sub: 'Subtract',
    op: 'subtract',
    bg: 'from-rose-400 to-pink-600',
    transform: 'rotateY(-90deg) translateZ(48px)',
    landX: 0,
    landY: 90
  },
  {
    id: 'speed',
    label: '100',
    sub: 'Speed!',
    op: 'all',
    bg: 'from-violet-500 to-fuchsia-600',
    transform: 'rotateX(90deg) translateZ(48px)',
    landX: -90,
    landY: 0
  },
  {
    id: 'surprise',
    label: '⚡',
    sub: 'Surprise!',
    op: 'all',
    bg: 'from-yellow-400 to-amber-500',
    transform: 'rotateX(-90deg) translateZ(48px)',
    landX: 90,
    landY: 0
  }
];

export default function MathCube3D({ onRollOperation, onPlaySurprise }) {
  const [rollCount, setRollCount] = useState(0);
  const [rotation, setRotation] = useState({ x: -18, y: 24 });
  const [isRolling, setIsRolling] = useState(false);
  const [rolledFace, setRolledFace] = useState(null);
  const [burstKey, setBurstKey] = useState(0);
  const btnRef = useRef(null);

  const handleRoll = () => {
    const nextIdx = (rollCount + 1 + Math.floor(Math.random() * (FACES.length - 1))) % FACES.length;
    const face = FACES[nextIdx];
    const nextRoll = rollCount + 1;

    setRollCount(nextRoll);
    setIsRolling(true);
    setBurstKey((k) => k + 1);

    // Add full 360-degree spins on top of target face angle so every click visibly tumbles!
    const spinsX = Math.floor(rotation.x / 360) * 360 + 360;
    const spinsY = Math.floor(rotation.y / 360) * 360 + 360;
    setRotation({
      x: spinsX + face.landX - 10,
      y: spinsY + face.landY + 12
    });

    soundFX.playSuccessJingle();

    // Shoot confetti right from the cube's exact screen coordinates!
    try {
      const rect = btnRef.current?.getBoundingClientRect();
      const origin = rect
        ? {
            x: (rect.left + rect.width / 2) / window.innerWidth,
            y: (rect.top + rect.height / 2) / window.innerHeight
          }
        : { x: 0.75, y: 0.3 };
      confetti({
        particleCount: 40,
        spread: 65,
        startVelocity: 26,
        origin
      });
    } catch {
      // Ignore confetti errors in headless mode
    }

    setTimeout(() => {
      setIsRolling(false);
      setRolledFace(face);
      onRollOperation?.(face.op, face);
    }, 620);
  };

  return (
    <div className="flex flex-col items-center justify-center select-none relative">
      {/* Floating sparkle ring on click */}
      <AnimatePresence>
        {burstKey > 0 && (
          <motion.div
            key={burstKey}
            initial={{ scale: 0.5, opacity: 0.9 }}
            animate={{ scale: 1.9, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65 }}
            className="pointer-events-none absolute top-4 w-24 h-24 rounded-full border-4 border-amber-400"
          />
        )}
      </AnimatePresence>

      <button
        ref={btnRef}
        type="button"
        onClick={handleRoll}
        title="Click to roll the 3D Math Cube!"
        aria-label="Roll interactive 3D math cube"
        className="perspective-1000 w-32 h-32 flex items-center justify-center cursor-pointer group focus:outline-none"
      >
        <motion.div
          animate={
            isRolling
              ? { y: [0, -30, 0], scale: [1, 1.24, 1] }
              : { y: [0, -7, 0], scale: 1 }
          }
          transition={
            isRolling
              ? { duration: 0.62, ease: 'easeOut' }
              : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
          }
          className="preserve-3d w-24 h-24 relative"
        >
          {rollCount === 0 ? (
            <div className="preserve-3d w-full h-full relative animate-cube-3d group-hover:scale-105 transition-transform">
              {FACES.map((face) => (
                <div
                  key={face.id}
                  style={{ transform: face.transform }}
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${face.bg} border-3 border-white/85 shadow-xl flex flex-col items-center justify-center text-white backface-visible`}
                >
                  <span className="font-display font-bold text-3xl drop-shadow">{face.label}</span>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-white/95">
                    {face.sub}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <motion.div
              animate={{ rotateX: rotation.x, rotateY: rotation.y }}
              transition={{ type: 'spring', stiffness: 95, damping: 14 }}
              className="preserve-3d w-full h-full relative"
            >
              {FACES.map((face) => (
                <div
                  key={face.id}
                  style={{ transform: face.transform }}
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${face.bg} border-3 border-white/85 shadow-xl flex flex-col items-center justify-center text-white backface-visible`}
                >
                  <span className="font-display font-bold text-3xl drop-shadow">{face.label}</span>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-white/95">
                    {face.sub}
                  </span>
                </div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </button>

      {/* Live Feedback Pill + Quick Surprise Launcher */}
      <AnimatePresence mode="wait">
        {rolledFace ? (
          <motion.div
            key={`${rolledFace.id}-${rollCount}`}
            initial={{ opacity: 0, y: 6, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="mt-1 flex flex-col items-center gap-1.5"
          >
            <span className="px-3 py-1 rounded-full bg-white/95 border-2 border-amber-400 text-amber-900 font-extrabold text-xs shadow-sm flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Rolled: {rolledFace.label} {rolledFace.sub.replace(/!$/, '')}!
            </span>
            {onPlaySurprise && (
              <button
                type="button"
                onClick={() => {
                  soundFX.click();
                  onPlaySurprise(rolledFace.op);
                }}
                className="btn-3d px-3 py-1 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-display font-bold text-xs border-b-2 border-violet-900 shadow cursor-pointer"
              >
                🚀 Play Random {rolledFace.op === 'all' ? 'Math' : rolledFace.sub} Trick!
              </button>
            )}
          </motion.div>
        ) : (
          <motion.span
            key="prompt"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-extrabold text-amber-900 bg-white/75 px-3 py-1 rounded-full border border-amber-300 mt-1 shadow-xs"
          >
            🎲 Click Cube to Roll!
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
