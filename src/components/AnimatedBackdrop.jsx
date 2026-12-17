import React from 'react';
import { motion } from 'framer-motion';

const FLOATING_ITEMS = [
  { char: '×', x: '6%', y: '14%', size: 'text-4xl', color: 'text-amber-300/55', dur: 11, dx: 18, dy: -22 },
  { char: '✨', x: '18%', y: '72%', size: 'text-3xl', color: 'text-fuchsia-300/55', dur: 9.5, dx: -14, dy: -26 },
  { char: '10', x: '88%', y: '18%', size: 'text-3xl font-display font-bold', color: 'text-sky-300/50', dur: 12.5, dx: -20, dy: 20 },
  { char: '+', x: '92%', y: '66%', size: 'text-5xl', color: 'text-emerald-300/50', dur: 10, dx: 15, dy: -24 },
  { char: '★', x: '48%', y: '10%', size: 'text-3xl', color: 'text-amber-300/45', dur: 13, dx: 22, dy: 16 },
  { char: '÷', x: '76%', y: '84%', size: 'text-4xl', color: 'text-violet-300/50', dur: 11.5, dx: -16, dy: -18 },
  { char: '100', x: '10%', y: '44%', size: 'text-2xl font-display font-bold', color: 'text-rose-300/45', dur: 14, dx: 20, dy: -14 },
  { char: '🦋', x: '82%', y: '42%', size: 'text-3xl', color: 'opacity-35', dur: 12, dx: -22, dy: -20 }
];

export default function AnimatedBackdrop() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      {/* Drifting soft glowing color orbs */}
      <motion.div
        animate={{ x: [0, 35, 0], y: [0, -25, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-amber-200/30 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-sky-200/25 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, 25, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 left-1/4 w-96 h-96 rounded-full bg-fuchsia-200/25 blur-3xl"
      />

      {/* Floating playful math symbols */}
      {FLOATING_ITEMS.map((item, i) => (
        <motion.div
          key={i}
          style={{ left: item.x, top: item.y }}
          animate={{
            x: [0, item.dx, 0],
            y: [0, item.dy, 0],
            rotate: [-8, 8, -8]
          }}
          transition={{
            duration: item.dur,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4
          }}
          className={`absolute ${item.size} ${item.color}`}
        >
          {item.char}
        </motion.div>
      ))}
    </div>
  );
}
