import React from 'react';
import { motion } from 'framer-motion';

export default function BonusTrickStage({ visual, stepIndex }) {
  const { mode } = visual;

  if (mode === 'square-5') {
    const { number, front, nextFront, frontProduct, tail, finalAnswer } = visual;
    return (
      <div className="flex flex-col items-center justify-center py-4 px-2 select-none">
        <div className="flex items-center gap-3">
          <div className="px-5 py-3 rounded-2xl bg-amber-100 border-4 border-amber-400 font-display font-bold text-4xl text-slate-800">
            {front}
          </div>
          <span className="text-slate-400 font-bold text-2xl">|</span>
          <div className="px-5 py-3 rounded-2xl bg-rose-100 border-4 border-rose-400 font-display font-bold text-4xl text-rose-700">
            5
          </div>
          <span className="font-display font-bold text-2xl text-slate-400 ml-1">² ({number}²)</span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {stepIndex >= 1 && (
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-4 py-2.5 rounded-2xl bg-violet-100 border-2 border-violet-300 font-display font-bold text-xl text-violet-900"
            >
              Front: {front} × {nextFront} = <span className="text-violet-700">{frontProduct}</span>
            </motion.div>
          )}
          {stepIndex >= 2 && (
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-4 py-2.5 rounded-2xl bg-rose-100 border-2 border-rose-300 font-display font-bold text-xl text-rose-800"
            >
              Tail: 5 × 5 = <span className="text-rose-600">{tail}</span>
            </motion.div>
          )}
          {stepIndex >= 3 && (
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', bounce: 0.6 }}
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 text-white font-display font-bold text-3xl shadow-lg"
            >
              🌟 {Number(finalAnswer).toLocaleString()}!
            </motion.div>
          )}
        </div>
      </div>
    );
  }

  // Divisibility / Strategy / Practice Sheet Stage
  const { problem, number, divisor, rule, chosenTrick, steps = [], finalAnswer } = visual;

  return (
    <div className="flex flex-col items-center justify-center py-4 px-2 select-none w-full">
      <div className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border-3 border-amber-300 text-center">
        <div className="text-xs font-extrabold uppercase text-amber-700">
          {chosenTrick || (divisor ? `Divisibility by ${divisor} X-Ray` : 'Speed Trick')}
        </div>
        <div className="font-display font-bold text-2xl sm:text-3xl text-slate-800">
          {problem || `${number} ÷ ${divisor}?`}
        </div>
        {rule && <div className="text-xs font-bold text-slate-600 mt-1">{rule}</div>}
      </div>

      <div className="mt-4 flex flex-col gap-2 w-full max-w-lg">
        {steps.map((st, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0.25, x: -12 }}
            animate={{
              opacity: stepIndex >= idx + 1 || stepIndex >= 3 ? 1 : 0.25,
              x: stepIndex >= idx + 1 || stepIndex >= 3 ? 0 : -12
            }}
            className="px-4 py-2.5 rounded-2xl bg-white border-2 border-amber-200 font-bold text-sm sm:text-base text-slate-700 shadow-xs flex items-center gap-2.5"
          >
            <span className="w-7 h-7 rounded-full bg-amber-400 text-slate-900 font-display font-bold text-sm flex items-center justify-center shrink-0">
              {idx + 1}
            </span>
            <span>{st}</span>
          </motion.div>
        ))}
      </div>

      {stepIndex >= 3 && (
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', bounce: 0.6 }}
          className="mt-4 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-display font-bold text-2xl sm:text-3xl shadow-lg"
        >
          ✨ {finalAnswer}
        </motion.div>
      )}
    </div>
  );
}
