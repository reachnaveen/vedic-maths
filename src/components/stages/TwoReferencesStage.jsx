import React from 'react';
import { motion } from 'framer-motion';

function fmt(n) {
  return n >= 0 ? `+${n}` : `${n}`;
}

export default function TwoReferencesStage({ visual, stepIndex }) {
  const {
    a,
    b,
    baseRef,
    factorLabel,
    secondRef,
    diffA,
    diffB,
    scaledDiffA,
    crossResult,
    subtotal,
    circleProduct,
    finalAnswer
  } = visual;

  return (
    <div className="flex flex-col items-center justify-center py-4 px-2 select-none">
      {/* Linked Reference Pill */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mb-4 px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-display font-bold text-lg shadow-md flex items-center gap-2"
      >
        <span>Two Refs:</span>
        <span className="bg-white/20 px-3 py-0.5 rounded-full">
          ({baseRef} {factorLabel})
        </span>
        <span className="text-indigo-200 text-sm">→ {baseRef} &amp; {secondRef}</span>
      </motion.div>

      <div className="flex items-start justify-center gap-6 sm:gap-10">
        {/* First Number + Two Stacked Circles */}
        <div className="flex flex-col items-center">
          <span className="text-xs font-extrabold text-indigo-500 mb-1">Ref {baseRef}</span>
          <div className="px-5 py-3 rounded-2xl bg-amber-50 border-4 border-amber-300 font-display font-bold text-3xl sm:text-4xl text-slate-800 shadow-sm">
            {a}
          </div>

          {/* First Circle */}
          {stepIndex >= 1 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="mt-3 w-14 h-14 rounded-full bg-rose-500 text-white font-display font-bold text-xl flex items-center justify-center shadow-md border-4 border-rose-200"
            >
              {fmt(diffA)}
            </motion.div>
          )}

          {/* Scaled Second Circle */}
          {stepIndex >= 2 && (
            <motion.div
              initial={{ y: -10, scale: 0 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ type: 'spring', bounce: 0.5 }}
              className="mt-2 flex flex-col items-center"
            >
              <span className="text-[11px] font-extrabold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full mb-1">
                {factorLabel}
              </span>
              <div className="w-15 h-15 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-display font-bold text-xl flex items-center justify-center shadow-lg border-4 border-amber-300">
                {fmt(scaledDiffA)}
              </div>
            </motion.div>
          )}
        </div>

        <div className="pt-10 font-display font-bold text-3xl text-slate-400">×</div>

        {/* Second Number + Circle */}
        <div className="flex flex-col items-center">
          <span className="text-xs font-extrabold text-sky-600 mb-1">Ref {secondRef}</span>
          <motion.div
            animate={stepIndex === 2 ? { scale: [1, 1.07, 1] } : {}}
            className="px-5 py-3 rounded-2xl bg-sky-50 border-4 border-sky-300 font-display font-bold text-3xl sm:text-4xl text-slate-800 shadow-sm"
          >
            {b}
          </motion.div>

          {stepIndex >= 1 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 }}
              className="mt-3 w-14 h-14 rounded-full bg-rose-500 text-white font-display font-bold text-xl flex items-center justify-center shadow-md border-4 border-rose-200"
            >
              {fmt(diffB)}
            </motion.div>
          )}
        </div>
      </div>

      {/* Step Cards */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        {stepIndex >= 2 && (
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-4 py-2.5 rounded-2xl bg-indigo-50 border-2 border-indigo-300 text-center"
          >
            <div className="text-[11px] font-extrabold uppercase text-indigo-600">
              Crossways × {baseRef}
            </div>
            <div className="font-display font-bold text-lg sm:text-xl text-slate-800">
              {b} {scaledDiffA >= 0 ? `+ ${scaledDiffA}` : `− ${Math.abs(scaledDiffA)}`} = {crossResult} × {baseRef} ={' '}
              <span className="text-indigo-700">{subtotal.toLocaleString()}</span>
            </div>
          </motion.div>
        )}

        {stepIndex >= 3 && (
          <>
            <span className="font-display font-bold text-2xl text-slate-400">
              {circleProduct >= 0 ? '+' : '−'}
            </span>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="px-4 py-2.5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-center"
            >
              <div className="text-[11px] font-extrabold uppercase text-emerald-700">
                Original Circles
              </div>
              <div className="font-display font-bold text-lg sm:text-xl text-slate-800">
                {Math.abs(diffA)} × {Math.abs(diffB)} = {Math.abs(circleProduct)}
              </div>
            </motion.div>
            <span className="font-display font-bold text-2xl text-slate-400">=</span>
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', bounce: 0.6 }}
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white shadow-lg border-b-4 border-indigo-800 text-center"
            >
              <div className="text-[11px] font-extrabold uppercase text-indigo-100">Answer</div>
              <div className="font-display font-bold text-3xl">{finalAnswer.toLocaleString()}</div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
