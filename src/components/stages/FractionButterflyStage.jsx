import React from 'react';
import { motion } from 'framer-motion';

export default function FractionButterflyStage({ visual, stepIndex }) {
  const { op, n1, d1, n2, d2, wingLeft, wingRight, newNum, newDen, finalAnswer, shortcut, flippedN2, flippedD2 } = visual;
  const isDivide = op === '÷';

  return (
    <div className="flex flex-col items-center justify-center py-4 px-2 select-none">
      {shortcut && (
        <div className="mb-3 px-4 py-1 rounded-full bg-emerald-100 border-2 border-emerald-300 font-bold text-xs sm:text-sm text-emerald-800">
          ✨ Unit Shortcut: {shortcut}
        </div>
      )}

      {/* Antennae (Cross-Products) */}
      {!isDivide && (
        <div className="flex items-center justify-center gap-16 sm:gap-24 h-12 mb-1">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: stepIndex >= 1 ? 1 : 0 }}
            transition={{ type: 'spring', bounce: 0.6 }}
            className="px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-white font-display font-bold text-xl shadow-md border-2 border-white"
          >
            {wingLeft}
          </motion.div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: stepIndex >= 1 ? 1 : 0 }}
            transition={{ type: 'spring', bounce: 0.6, delay: 0.15 }}
            className="px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-400 to-pink-500 text-white font-display font-bold text-xl shadow-md border-2 border-white"
          >
            {wingRight}
          </motion.div>
        </div>
      )}

      {/* Fractions + Butterfly Wings SVG Overlay */}
      <div className="relative flex items-center justify-center gap-8 sm:gap-14 px-8 py-4">
        {!isDivide && stepIndex >= 1 && (
          <svg
            viewBox="0 0 240 160"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {/* Left-to-Right Wing (n1 to d2) */}
            <motion.ellipse
              cx="120"
              cy="80"
              rx="92"
              ry="26"
              transform="rotate(38 120 80)"
              fill="rgba(251, 191, 36, 0.22)"
              stroke="#F59E0B"
              strokeWidth="3.5"
              strokeDasharray="6 4"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
            />
            {/* Right-to-Left Wing (n2 to d1) */}
            <motion.ellipse
              cx="120"
              cy="80"
              rx="92"
              ry="26"
              transform="rotate(-38 120 80)"
              fill="rgba(232, 121, 249, 0.22)"
              stroke="#D946EF"
              strokeWidth="3.5"
              strokeDasharray="6 4"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
            />
          </svg>
        )}

        {/* Fraction 1 */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-12 h-12 rounded-xl bg-white border-3 border-amber-400 font-display font-bold text-2xl text-slate-800 flex items-center justify-center shadow-sm">
            {n1}
          </div>
          <div className="w-14 h-1.5 bg-slate-700 rounded-full my-1.5" />
          <div className="w-12 h-12 rounded-xl bg-white border-3 border-fuchsia-400 font-display font-bold text-2xl text-slate-800 flex items-center justify-center shadow-sm">
            {d1}
          </div>
        </div>

        {/* Operator */}
        <div className="relative z-10 font-display font-bold text-4xl text-slate-700">
          {isDivide && stepIndex >= 1 ? '×' : op}
        </div>

        {/* Fraction 2 (flips if divide!) */}
        <motion.div
          animate={isDivide && stepIndex >= 1 ? { rotate: 180 } : { rotate: 0 }}
          transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          className="relative z-10 flex flex-col items-center"
        >
          <motion.div
            animate={isDivide && stepIndex >= 1 ? { rotate: -180 } : { rotate: 0 }}
            className="w-12 h-12 rounded-xl bg-white border-3 border-fuchsia-400 font-display font-bold text-2xl text-slate-800 flex items-center justify-center shadow-sm"
          >
            {isDivide && stepIndex >= 1 ? flippedD2 : n2}
          </motion.div>
          <div className="w-14 h-1.5 bg-slate-700 rounded-full my-1.5" />
          <motion.div
            animate={isDivide && stepIndex >= 1 ? { rotate: -180 } : { rotate: 0 }}
            className="w-12 h-12 rounded-xl bg-white border-3 border-amber-400 font-display font-bold text-2xl text-slate-800 flex items-center justify-center shadow-sm"
          >
            {isDivide && stepIndex >= 1 ? flippedN2 : d2}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Body (Denominator Product) & Final Answer */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
        {stepIndex >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-4 py-2 rounded-2xl bg-sky-50 border-2 border-sky-300 text-sm font-bold text-sky-900"
          >
            {isDivide
              ? `Keep ${n1}/${d1}, Flip to ${flippedN2}/${flippedD2}, Multiply across!`
              : `Top: ${wingLeft} ${op} ${wingRight} = ${newNum}  |  Bottom: ${d1} × ${d2} = ${newDen}`}
          </motion.div>
        )}

        {stepIndex >= 3 && (
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', bounce: 0.6 }}
            className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-display font-bold text-3xl shadow-lg border-b-4 border-teal-700"
          >
            🦋 {finalAnswer}
          </motion.div>
        )}
      </div>
    </div>
  );
}
