import React from 'react';
import { motion } from 'framer-motion';

export default function CastingNinesStage({ visual, stepIndex }) {
  const {
    operation = '×',
    leftNum,
    rightNum,
    claimedAnswer,
    leftSub,
    rightSub,
    combinedSub,
    answerSub,
    isCorrect,
    castPairs = []
  } = visual;

  const opLabel = operation === '-' ? '+' : operation === '÷' ? '×' : operation;

  return (
    <div className="flex flex-col items-center justify-center py-4 px-2 select-none">
      {/* Original Equation */}
      <div className="flex flex-wrap items-center justify-center gap-3 text-center">
        <div className="flex flex-col items-center">
          <div className="px-4 py-2.5 rounded-2xl bg-amber-50 border-3 border-amber-300 font-display font-bold text-2xl sm:text-3xl text-slate-800">
            {leftNum}
          </div>
          {stepIndex >= 1 && (
            <motion.div
              initial={{ scale: 0, y: -8 }}
              animate={{ scale: 1, y: 0 }}
              className="mt-2 w-12 h-12 rounded-full bg-amber-400 text-slate-900 font-display font-bold text-xl flex items-center justify-center shadow border-3 border-white"
            >
              {leftSub}
            </motion.div>
          )}
        </div>

        <span className="font-display font-bold text-3xl text-slate-400">{opLabel}</span>

        <div className="flex flex-col items-center">
          <div className="px-4 py-2.5 rounded-2xl bg-sky-50 border-3 border-sky-300 font-display font-bold text-2xl sm:text-3xl text-slate-800">
            {rightNum}
          </div>
          {stepIndex >= 1 && (
            <motion.div
              initial={{ scale: 0, y: -8 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-2 w-12 h-12 rounded-full bg-sky-400 text-white font-display font-bold text-xl flex items-center justify-center shadow border-3 border-white"
            >
              {rightSub}
            </motion.div>
          )}
        </div>

        <span className="font-display font-bold text-3xl text-slate-400">=</span>

        <div className="flex flex-col items-center">
          <div className="px-4 py-2.5 rounded-2xl bg-violet-50 border-3 border-violet-300 font-display font-bold text-2xl sm:text-3xl text-slate-800">
            {claimedAnswer}
          </div>
          {stepIndex >= 3 && (
            <motion.div
              initial={{ scale: 0, y: -8 }}
              animate={{ scale: 1, y: 0 }}
              className={`mt-2 w-12 h-12 rounded-full font-display font-bold text-xl flex items-center justify-center shadow border-3 border-white text-white ${
                isCorrect ? 'bg-emerald-500' : 'bg-rose-500'
              }`}
            >
              {answerSub}
            </motion.div>
          )}
        </div>
      </div>

      {/* Zapped Nines Chips */}
      {castPairs.length > 0 && stepIndex >= 1 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-2"
        >
          <span className="text-xs font-extrabold uppercase text-rose-500">💥 Zapped Nines:</span>
          {castPairs.map((pair, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-full bg-rose-100 text-rose-700 font-bold text-sm line-through decoration-2 decoration-rose-500"
            >
              {pair}
            </span>
          ))}
        </motion.div>
      )}

      {/* Detective Verdict Banner */}
      {stepIndex >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-3"
        >
          <div className="px-4 py-2.5 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-lg text-slate-800">
            Left Clue: {leftSub} {opLabel} {rightSub} →{' '}
            <span className="text-violet-700 text-2xl">{combinedSub}</span>
          </div>

          {stepIndex >= 3 && (
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', bounce: 0.55 }}
              className={`px-5 py-2.5 rounded-2xl font-display font-bold text-lg text-white shadow-md flex items-center gap-2 ${
                isCorrect
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                  : 'bg-gradient-to-r from-rose-500 to-red-600'
              }`}
            >
              <span>{isCorrect ? '🕵️ MATCH!' : '🚨 BUG CAUGHT!'}</span>
              <span className="bg-white/25 px-2.5 py-0.5 rounded-full">
                {combinedSub} {isCorrect ? '=' : '≠'} {answerSub}
              </span>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}
