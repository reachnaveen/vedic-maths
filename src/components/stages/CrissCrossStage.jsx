import React from 'react';
import { motion } from 'framer-motion';

export default function CrissCrossStage({ visual, stepIndex }) {
  const { mode } = visual;

  if (mode === 'split' || mode === 'negative-split') {
    const { a, b, roundB, negB, tensPart, onesPart, finalAnswer } = visual;
    return (
      <div className="flex flex-col items-center justify-center py-4 px-2 select-none">
        <div className="px-5 py-3 rounded-2xl bg-rose-50 border-3 border-rose-300 font-display font-bold text-3xl text-slate-800">
          {a} × {b}{' '}
          {stepIndex >= 1 && (
            <span className="text-rose-600 text-2xl">
              = {a} × ({mode === 'negative-split' ? `${roundB} − ${Math.abs(negB)}` : `${Math.floor(b / 10) * 10} + ${b % 10}`})
            </span>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {stepIndex >= 1 && (
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-5 py-3 rounded-2xl bg-amber-100 border-2 border-amber-400 font-display font-bold text-2xl text-amber-900"
            >
              {tensPart.toLocaleString()}
            </motion.div>
          )}
          {stepIndex >= 2 && (
            <>
              <span className="font-display font-bold text-2xl text-slate-500">
                {onesPart >= 0 ? '+' : '−'}
              </span>
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="px-5 py-3 rounded-2xl bg-sky-100 border-2 border-sky-400 font-display font-bold text-2xl text-sky-900"
              >
                {Math.abs(onesPart)}
              </motion.div>
            </>
          )}
          {stepIndex >= 3 && (
            <>
              <span className="font-display font-bold text-2xl text-slate-500">=</span>
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', bounce: 0.55 }}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 text-white font-display font-bold text-3xl shadow-lg"
              >
                {finalAnswer.toLocaleString()}
              </motion.div>
            </>
          )}
        </div>
      </div>
    );
  }

  // Classic Criss-Cross |  X  |
  const { aTens, aOnes, bTens, bOnes, step1Val, step1Digit, carry1, step2Val, step2Digit, carry2, step3Val, finalAnswer } = visual;

  return (
    <div className="flex flex-col items-center justify-center py-4 px-2 select-none">
      {/* Stacked 2-Digit Numbers + SVG Lightning Strokes */}
      <div className="relative bg-white border-4 border-rose-200 rounded-3xl px-10 py-5 shadow-sm">
        <svg viewBox="0 0 180 120" className="absolute inset-0 w-full h-full pointer-events-none">
          {/* Stroke 1: Right Vertical */}
          {stepIndex >= 1 && (
            <motion.line
              x1="128" y1="26" x2="128" y2="94"
              stroke="#F59E0B" strokeWidth="6" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            />
          )}
          {/* Stroke 2: Criss-Cross X */}
          {stepIndex >= 2 && (
            <>
              <motion.line
                x1="54" y1="26" x2="128" y2="94"
                stroke="#8B5CF6" strokeWidth="5" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              />
              <motion.line
                x1="128" y1="26" x2="54" y2="94"
                stroke="#EC4899" strokeWidth="5" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              />
            </>
          )}
          {/* Stroke 3: Left Vertical */}
          {stepIndex >= 3 && (
            <motion.line
              x1="54" y1="26" x2="54" y2="94"
              stroke="#10B981" strokeWidth="6" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            />
          )}
        </svg>

        <div className="relative z-10 grid grid-cols-2 gap-x-10 gap-y-4 font-display font-bold text-4xl text-slate-800 text-center">
          <div className="w-12 h-12 rounded-xl bg-amber-50/90 flex items-center justify-center">{aTens}</div>
          <div className="w-12 h-12 rounded-xl bg-amber-50/90 flex items-center justify-center">{aOnes}</div>
          <div className="w-12 h-12 rounded-xl bg-sky-50/90 flex items-center justify-center">{bTens}</div>
          <div className="w-12 h-12 rounded-xl bg-sky-50/90 flex items-center justify-center">{bOnes}</div>
        </div>
      </div>

      {/* Three Stroke Summary Pills */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
        {stepIndex >= 1 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="px-3.5 py-2 rounded-2xl bg-amber-100 border-2 border-amber-300 text-xs sm:text-sm font-bold text-amber-900">
            1. Right | : {aOnes}×{bOnes} = {step1Val} → write <b>{step1Digit}</b> (c{carry1})
          </motion.div>
        )}
        {stepIndex >= 2 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="px-3.5 py-2 rounded-2xl bg-violet-100 border-2 border-violet-300 text-xs sm:text-sm font-bold text-violet-900">
            2. Cross ✕ : +{carry1} = {step2Val} → write <b>{step2Digit}</b> (c{carry2})
          </motion.div>
        )}
        {stepIndex >= 3 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="px-3.5 py-2 rounded-2xl bg-emerald-100 border-2 border-emerald-300 text-xs sm:text-sm font-bold text-emerald-900">
            3. Left | : {aTens}×{bTens}+{carry2} = <b>{step3Val}</b> → <span className="text-base text-emerald-700">{Number(finalAnswer).toLocaleString()}!</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
