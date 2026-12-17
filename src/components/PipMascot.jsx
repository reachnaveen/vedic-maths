import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { soundFX } from '../utils/sound';

const PIP_GIGGLES = [
  'Hoo-hoo! Ready for math magic! ✨',
  'You’re faster than a calculator! ⚡',
  'Tickles! Let’s solve another trick! 🦉',
  'Magic circles for the win! 🎯'
];

export default function PipMascot({
  mood = 'happy',
  message,
  size = 'md',
  compact = false,
  speaking = false,
  onSpeakClick
}) {
  const [pokedMsg, setPokedMsg] = useState(null);
  const [spinSpark, setSpinSpark] = useState(false);

  const dim = size === 'sm' ? 'w-14 h-14' : size === 'lg' ? 'w-24 h-24' : 'w-18 h-18';

  const bounceAnim =
    mood === 'cheering' || mood === 'excited'
      ? { y: [0, -9, 0], rotate: [0, -6, 6, 0], scale: [1, 1.06, 1] }
      : mood === 'oops'
        ? { x: [0, -6, 6, -4, 4, 0] }
        : speaking
          ? { y: [0, -5, 0], rotate: [-2, 2, -2] }
          : { y: [0, -4, 0], rotate: [0, -1.5, 1.5, 0] };

  const eyeVariant =
    mood === 'cheering' || mood === 'excited' || spinSpark
      ? 'happy-arc'
      : mood === 'oops'
        ? 'wide'
        : 'normal';

  const handlePoke = () => {
    soundFX.giggle();
    setSpinSpark(true);
    setPokedMsg(PIP_GIGGLES[Math.floor(Math.random() * PIP_GIGGLES.length)]);
    setTimeout(() => {
      setSpinSpark(false);
      setPokedMsg(null);
    }, 2200);
  };

  const displayMsg = pokedMsg || message;

  return (
    <div className={`flex items-center gap-3 ${compact ? '' : 'w-full'}`}>
      <motion.button
        type="button"
        onClick={handlePoke}
        whileHover={{ scale: 1.1, rotate: [-2, 4, -2, 0] }}
        whileTap={{ scale: 0.9 }}
        animate={bounceAnim}
        transition={{
          duration: mood === 'cheering' ? 0.7 : speaking ? 0.55 : 2.8,
          repeat: mood === 'oops' ? 0 : Infinity,
          ease: 'easeInOut'
        }}
        title="Click Pip for a cheer!"
        className={`${dim} shrink-0 relative select-none cursor-pointer focus:outline-none`}
        aria-label="Pip the Speed-Math Owl"
      >
        {/* Speaking Ripple Halo */}
        {speaking && (
          <motion.div
            animate={{ scale: [0.95, 1.25, 0.95], opacity: [0.55, 0, 0.55] }}
            transition={{ duration: 1.0, repeat: Infinity }}
            className="absolute inset-0 rounded-full border-4 border-sky-400 pointer-events-none"
          />
        )}

        {/* Orbiting Celebration Stars when Cheering or Poked */}
        <AnimatePresence>
          {(mood === 'cheering' || spinSpark) && (
            <>
              <motion.span
                initial={{ opacity: 0, scale: 0, y: 8 }}
                animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.6], y: [-6, -20, -28] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, repeat: Infinity }}
                className="absolute -top-2 -left-1 text-sm pointer-events-none"
              >
                ⭐
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 0, y: 8 }}
                animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.6], y: [-4, -18, -26] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, delay: 0.35, repeat: Infinity }}
                className="absolute -top-2 -right-1 text-sm pointer-events-none"
              >
                ✨
              </motion.span>
            </>
          )}
        </AnimatePresence>

        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md overflow-visible">
          {/* Wizard Hat */}
          <path d="M35 34 L62 4 L88 34 Z" fill="#7B61FF" stroke="#4C1D95" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="61" cy="34" rx="31" ry="7" fill="#5B21B6" />
          <motion.circle
            cx="62"
            cy="18"
            r="3.8"
            fill="#FFD166"
            animate={{ scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <circle cx="52" cy="26" r="2.2" fill="#FFD166" />
          <circle cx="72" cy="25" r="2.2" fill="#06D6A0" />

          {/* Owl Body */}
          <ellipse cx="60" cy="76" rx="36" ry="34" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
          <ellipse cx="60" cy="85" rx="22" ry="20" fill="#FEF3C7" />
          <path d="M49 82 Q53 86 57 82 M63 82 Q67 86 71 82 M55 91 Q60 95 65 91" stroke="#F59E0B" strokeWidth="2.4" fill="none" strokeLinecap="round" />

          {/* Animated Flapping Wings */}
          <motion.path
            d={mood === 'cheering' || spinSpark ? 'M25 68 Q4 42 20 35 Q30 48 32 68 Z' : 'M26 68 Q12 80 24 94 Q32 84 30 68 Z'}
            fill="#D97706"
            stroke="#92400E"
            strokeWidth="2.5"
            animate={mood === 'cheering' || spinSpark ? { rotate: [-8, 12, -8] } : { rotate: [0, -3, 0] }}
            style={{ transformOrigin: '28px 68px' }}
            transition={{ duration: mood === 'cheering' ? 0.35 : 2.4, repeat: Infinity }}
          />
          <motion.path
            d={mood === 'cheering' || spinSpark ? 'M95 68 Q116 42 100 35 Q90 48 88 68 Z' : 'M94 68 Q108 80 96 94 Q88 84 90 68 Z'}
            fill="#D97706"
            stroke="#92400E"
            strokeWidth="2.5"
            animate={mood === 'cheering' || spinSpark ? { rotate: [8, -12, 8] } : { rotate: [0, 3, 0] }}
            style={{ transformOrigin: '92px 68px' }}
            transition={{ duration: mood === 'cheering' ? 0.35 : 2.4, repeat: Infinity }}
          />

          {/* Eye Circles */}
          <circle cx="46" cy="58" r="14" fill="#FFFFFF" stroke="#B45309" strokeWidth="2.5" />
          <circle cx="74" cy="58" r="14" fill="#FFFFFF" stroke="#B45309" strokeWidth="2.5" />

          {/* Pupils with Natural Blink */}
          {eyeVariant === 'happy-arc' ? (
            <>
              <path d="M39 59 Q46 50 53 59" stroke="#1E293B" strokeWidth="3.2" fill="none" strokeLinecap="round" />
              <path d="M67 59 Q74 50 81 59" stroke="#1E293B" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <motion.g
              animate={{ scaleY: [1, 1, 1, 0.1, 1] }}
              style={{ transformOrigin: '60px 58px' }}
              transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.9, 0.94, 0.97, 1] }}
            >
              <circle cx="47" cy="58" r={eyeVariant === 'wide' ? 6.5 : 5.5} fill="#1E293B" />
              <circle cx="73" cy="58" r={eyeVariant === 'wide' ? 6.5 : 5.5} fill="#1E293B" />
              <circle cx="49" cy="55.5" r="2" fill="#FFFFFF" />
              <circle cx="75" cy="55.5" r="2" fill="#FFFFFF" />
            </motion.g>
          )}

          {/* Animated Beak (chatters while speaking!) */}
          <motion.path
            d="M55 64 L65 64 L60 73 Z"
            fill="#FF6B6B"
            stroke="#B91C1C"
            strokeWidth="2"
            strokeLinejoin="round"
            animate={speaking ? { scaleY: [1, 1.38, 0.85, 1.3, 1] } : { scaleY: 1 }}
            style={{ transformOrigin: '60px 64px' }}
            transition={{ duration: 0.32, repeat: speaking ? Infinity : 0 }}
          />

          {/* Rosy Cheeks */}
          <ellipse cx="34" cy="68" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.85" />
          <ellipse cx="86" cy="68" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.85" />

          {/* Feet */}
          <path d="M46 108 L42 114 M46 108 L46 115 M46 108 L50 114" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <path d="M74 108 L70 114 M74 108 L74 115 M74 108 L78 114" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </motion.button>

      {displayMsg && (
        <motion.div
          key={displayMsg}
          initial={{ opacity: 0, y: 6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', bounce: 0.45 }}
          className={`relative bg-white/95 border-2 rounded-2xl px-4 py-3 shadow-sm flex-1 flex items-center justify-between gap-3 ${
            speaking ? 'border-sky-400 ring-2 ring-sky-100' : 'border-amber-300'
          }`}
        >
          <div
            className={`hidden sm:block absolute -left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-l-2 border-b-2 rotate-45 ${
              speaking ? 'border-sky-400' : 'border-amber-300'
            }`}
          />
          <p className="text-sm sm:text-base font-bold text-slate-700 leading-snug">{displayMsg}</p>

          {onSpeakClick && (
            <button
              type="button"
              onClick={onSpeakClick}
              title="Read this step aloud"
              aria-label="Read this step aloud"
              className={`shrink-0 px-2.5 py-1.5 rounded-xl font-extrabold text-xs flex items-center gap-1 cursor-pointer transition-all ${
                speaking
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200'
              }`}
            >
              <Volume2 className={`w-4 h-4 ${speaking ? 'animate-pulse' : ''}`} />
              <span className="hidden sm:inline">{speaking ? 'Speaking...' : 'Hear'}</span>
            </button>
          )}
        </motion.div>
      )}
    </div>
  );
}
