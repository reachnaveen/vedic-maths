import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { soundFX } from '../utils/sound';

const FACES = [
  { label: '×', sub: 'Multiply', bg: 'from-amber-400 to-orange-500', transform: 'translateZ(48px)' },
  { label: '÷', sub: 'Divide', bg: 'from-sky-400 to-indigo-600', transform: 'rotateY(180deg) translateZ(48px)' },
  { label: '+', sub: 'Add', bg: 'from-emerald-400 to-teal-500', transform: 'rotateY(90deg) translateZ(48px)' },
  { label: '−', sub: 'Subtract', bg: 'from-rose-400 to-pink-600', transform: 'rotateY(-90deg) translateZ(48px)' },
  { label: '100', sub: 'Speed!', bg: 'from-violet-500 to-fuchsia-600', transform: 'rotateX(90deg) translateZ(48px)' },
  { label: '⚡', sub: '3D Math', bg: 'from-yellow-400 to-amber-500', transform: 'rotateX(-90deg) translateZ(48px)' }
];

export default function MathCube3D({ onFaceClick }) {
  const [turbo, setTurbo] = useState(false);

  const handleSpinBoost = () => {
    soundFX.playStepJingle();
    setTurbo(true);
    setTimeout(() => setTurbo(false), 1150);
    onFaceClick?.();
  };

  return (
    <div className="flex flex-col items-center justify-center select-none">
      <button
        type="button"
        onClick={handleSpinBoost}
        title="Click the 3D Math Cube to turbo-spin!"
        aria-label="Interactive 3D spinning math cube"
        className="perspective-1000 w-28 h-28 flex items-center justify-center cursor-pointer group focus:outline-none"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="preserve-3d w-24 h-24 relative"
        >
          <div
            className={`preserve-3d w-full h-full relative ${
              turbo ? 'animate-cube-3d-fast' : 'animate-cube-3d'
            }`}
          >
            {FACES.map((face, idx) => (
              <div
                key={idx}
                style={{ transform: face.transform }}
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${face.bg} border-3 border-white/80 shadow-xl flex flex-col items-center justify-center text-white backface-visible`}
              >
                <span className="font-display font-bold text-3xl drop-shadow">{face.label}</span>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-white/90">
                  {face.sub}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </button>
      <span className="text-[11px] font-extrabold text-amber-800/80 mt-1">
        🧊 Click 3D Cube!
      </span>
    </div>
  );
}
