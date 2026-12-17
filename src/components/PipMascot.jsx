import React from 'react';
import { motion } from 'framer-motion';

export default function PipMascot({ mood = 'happy', message, size = 'md', compact = false }) {
  const dim = size === 'sm' ? 'w-14 h-14' : size === 'lg' ? 'w-24 h-24' : 'w-18 h-18';

  const bounceAnim =
    mood === 'cheering' || mood === 'excited'
      ? { y: [0, -7, 0], rotate: [0, -4, 4, 0] }
      : mood === 'oops'
        ? { x: [0, -4, 4, -3, 0] }
        : { y: [0, -3, 0] };

  const eyeVariant = mood === 'cheering' || mood === 'excited' ? 'happy-arc' : mood === 'oops' ? 'wide' : 'normal';

  return (
    <div className={`flex items-center gap-3 ${compact ? '' : 'w-full'}`}>
      <motion.div
        animate={bounceAnim}
        transition={{
          duration: mood === 'cheering' ? 0.75 : 2.6,
          repeat: mood === 'oops' ? 0 : Infinity,
          ease: 'easeInOut'
        }}
        className={`${dim} shrink-0 relative select-none`}
        aria-label="Pip the Speed-Math Owl"
      >
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* Wizard Hat */}
          <path d="M35 34 L62 4 L88 34 Z" fill="#7B61FF" stroke="#4C1D95" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="61" cy="34" rx="31" ry="7" fill="#5B21B6" />
          <circle cx="62" cy="18" r="3.5" fill="#FFD166" />
          <circle cx="52" cy="26" r="2.2" fill="#FFD166" />
          <circle cx="72" cy="25" r="2.2" fill="#06D6A0" />

          {/* Owl Body */}
          <ellipse cx="60" cy="76" rx="36" ry="34" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
          {/* Belly */}
          <ellipse cx="60" cy="85" rx="22" ry="20" fill="#FEF3C7" />
          <path d="M49 82 Q53 86 57 82 M63 82 Q67 86 71 82 M55 91 Q60 95 65 91" stroke="#F59E0B" strokeWidth="2.4" fill="none" strokeLinecap="round" />

          {/* Left & Right Wings */}
          <motion.path
            d={mood === 'cheering' ? 'M25 68 Q6 45 20 38 Q30 50 32 68 Z' : 'M26 68 Q12 80 24 94 Q32 84 30 68 Z'}
            fill="#D97706"
            stroke="#92400E"
            strokeWidth="2.5"
          />
          <motion.path
            d={mood === 'cheering' ? 'M95 68 Q114 45 100 38 Q90 50 88 68 Z' : 'M94 68 Q108 80 96 94 Q88 84 90 68 Z'}
            fill="#D97706"
            stroke="#92400E"
            strokeWidth="2.5"
          />

          {/* Eye Circles */}
          <circle cx="46" cy="58" r="14" fill="#FFFFFF" stroke="#B45309" strokeWidth="2.5" />
          <circle cx="74" cy="58" r="14" fill="#FFFFFF" stroke="#B45309" strokeWidth="2.5" />

          {/* Pupils */}
          {eyeVariant === 'happy-arc' ? (
            <>
              <path d="M39 59 Q46 51 53 59" stroke="#1E293B" strokeWidth="3.2" fill="none" strokeLinecap="round" />
              <path d="M67 59 Q74 51 81 59" stroke="#1E293B" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="47" cy="58" r={eyeVariant === 'wide' ? 6.5 : 5.5} fill="#1E293B" />
              <circle cx="73" cy="58" r={eyeVariant === 'wide' ? 6.5 : 5.5} fill="#1E293B" />
              <circle cx="49" cy="55.5" r="2" fill="#FFFFFF" />
              <circle cx="75" cy="55.5" r="2" fill="#FFFFFF" />
            </>
          )}

          {/* Beak */}
          <path d="M55 64 L65 64 L60 73 Z" fill="#FF6B6B" stroke="#B91C1C" strokeWidth="2" strokeLinejoin="round" />

          {/* Rosy Cheeks */}
          <ellipse cx="34" cy="68" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.8" />
          <ellipse cx="86" cy="68" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.8" />

          {/* Feet */}
          <path d="M46 108 L42 114 M46 108 L46 115 M46 108 L50 114" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <path d="M74 108 L70 114 M74 108 L74 115 M74 108 L78 114" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </motion.div>

      {message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: 6, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="relative bg-white border-2 border-amber-300 rounded-2xl px-4 py-3 shadow-sm flex-1"
        >
          <div className="hidden sm:block absolute -left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-l-2 border-b-2 border-amber-300 rotate-45" />
          <p className="text-sm sm:text-base font-bold text-slate-700 leading-snug">{message}</p>
        </motion.div>
      )}
    </div>
  );
}
