import React from 'react';
import { motion } from 'framer-motion';
import { getThemeById } from '../utils/themes';

const POSITIONS = [
  { x: '6%', y: '14%', size: 'text-4xl', dur: 11, dx: 18, dy: -22 },
  { x: '18%', y: '72%', size: 'text-3xl', dur: 9.5, dx: -14, dy: -26 },
  { x: '88%', y: '18%', size: 'text-3xl font-display font-bold', dur: 12.5, dx: -20, dy: 20 },
  { x: '92%', y: '66%', size: 'text-5xl', dur: 10, dx: 15, dy: -24 },
  { x: '48%', y: '10%', size: 'text-3xl', dur: 13, dx: 22, dy: 16 },
  { x: '76%', y: '84%', size: 'text-4xl', dur: 11.5, dx: -16, dy: -18 },
  { x: '10%', y: '44%', size: 'text-2xl font-display font-bold', dur: 14, dx: 20, dy: -14 },
  { x: '82%', y: '42%', size: 'text-3xl', dur: 12, dx: -22, dy: -20 }
];

export default function AnimatedBackdrop({
  themeId = 'meadow',
  customBgTop = '#BAE6FD',
  customBgBottom = '#FBCFE8'
}) {
  const theme = getThemeById(themeId);
  const bgStyle =
    theme.id === 'custom'
      ? `linear-gradient(180deg, ${customBgTop} 0%, ${customBgBottom} 100%)`
      : theme.pageBg;

  return (
    <div
      style={{ background: bgStyle }}
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none transition-all duration-500"
      aria-hidden="true"
    >
      {/* Twinkling starfield dots for Outer Space theme */}
      {theme.id === 'space' && (
        <div
          className="absolute inset-0 opacity-65"
          style={{
            backgroundImage:
              'radial-gradient(#FEF08A 1.5px, transparent 1.5px), radial-gradient(#FFFFFF 1px, transparent 1px)',
            backgroundSize: '90px 90px, 55px 55px',
            backgroundPosition: '0 0, 27px 27px'
          }}
        />
      )}

      {/* Drifting soft glowing color orbs */}
      <motion.div
        animate={{ x: [0, 35, 0], y: [0, -25, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        style={{ backgroundColor: theme.orbs[0] }}
        className="absolute -top-24 -left-24 w-80 h-80 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        style={{ backgroundColor: theme.orbs[1] }}
        className="absolute top-1/3 -right-24 w-96 h-96 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ x: [0, 25, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{ backgroundColor: theme.orbs[2] }}
        className="absolute -bottom-24 left-1/4 w-96 h-96 rounded-full blur-3xl"
      />

      {/* Floating themed math symbols & icons */}
      {POSITIONS.map((pos, i) => (
        <motion.div
          key={`${theme.id}-${i}`}
          style={{ left: pos.x, top: pos.y }}
          animate={{
            x: [0, pos.dx, 0],
            y: [0, pos.dy, 0],
            rotate: [-8, 8, -8]
          }}
          transition={{
            duration: pos.dur,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4
          }}
          className={`absolute ${pos.size} ${theme.floatColor}`}
        >
          {theme.floating[i % theme.floating.length]}
        </motion.div>
      ))}
    </div>
  );
}
