import React from 'react';
import { motion } from 'framer-motion';

function fmtDiff(n) {
  return n >= 0 ? `+${n}` : `${n}`;
}

export default function ReferenceCirclesStage({ visual, stepIndex }) {
  const {
    a,
    b,
    ref = 10,
    diffA,
    diffB,
    crossResult,
    subtotal,
    circleProduct,
    finalAnswer,
    showRef = true,
    nested
  } = visual;

  const aAbove = diffA > 0;
  const bAbove = diffB > 0;

  return (
    <div className="flex flex-col items-center justify-center py-4 px-2 select-none">
      {/* Main Diagram Row */}
      <div className="flex items-center justify-center gap-4 sm:gap-8 relative">
        {/* Reference Number Badge */}
        {showRef && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center"
          >
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-violet-500 mb-1">
              Ref
            </span>
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white font-display font-bold text-xl sm:text-2xl flex items-center justify-center shadow-lg border-4 border-violet-200">
              {ref}
            </div>
          </motion.div>
        )}

        {/* Factor A Column */}
        <div className="flex flex-col items-center relative">
          {/* Balloon Above if positive */}
          <div className="h-16 flex items-center justify-center">
            {aAbove && stepIndex >= 1 && (
              <motion.div
                initial={{ y: 20, scale: 0 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ type: 'spring', bounce: 0.55 }}
                className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white font-display font-bold text-xl flex items-center justify-center shadow-md border-4 border-emerald-100"
              >
                {fmtDiff(diffA)}
              </motion.div>
            )}
          </div>

          {/* Factor A Number */}
          <motion.div
            animate={stepIndex === 2 ? { scale: [1, 1.09, 1], borderColor: '#F59E0B' } : {}}
            className="px-5 py-3 rounded-2xl bg-amber-50 border-4 border-amber-300 font-display font-bold text-3xl sm:text-5xl text-slate-800 shadow-sm min-w-[78px] text-center"
          >
            {a}
          </motion.div>

          {/* Circle Below if negative */}
          <div className="h-16 flex items-center justify-center">
            {!aAbove && stepIndex >= 1 && (
              <motion.div
                initial={{ y: -18, scale: 0 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ type: 'spring', bounce: 0.55 }}
                className="w-14 h-14 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 text-white font-display font-bold text-xl flex items-center justify-center shadow-md border-4 border-rose-100"
              >
                {showRef ? fmtDiff(diffA) : Math.abs(diffA)}
              </motion.div>
            )}
          </div>
        </div>

        {/* Multiply Symbol + Diagonal Crossways Indicator */}
        <div className="flex flex-col items-center justify-center relative w-12 sm:w-16">
          <span className="font-display font-bold text-3xl sm:text-4xl text-slate-400">×</span>
          {stepIndex >= 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-1 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-900 font-extrabold text-xs shadow-sm whitespace-nowrap"
            >
              {diffB >= 0 ? '↗ Add!' : '↘ Sub!'}
            </motion.div>
          )}
        </div>

        {/* Factor B Column */}
        <div className="flex flex-col items-center relative">
          {/* Balloon Above if positive */}
          <div className="h-16 flex items-center justify-center">
            {bAbove && stepIndex >= 1 && (
              <motion.div
                initial={{ y: 20, scale: 0 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ type: 'spring', bounce: 0.55, delay: 0.12 }}
                className={`w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white font-display font-bold text-xl flex items-center justify-center shadow-md border-4 ${
                  stepIndex === 2 ? 'border-amber-300 ring-4 ring-amber-200' : 'border-emerald-100'
                }`}
              >
                {fmtDiff(diffB)}
              </motion.div>
            )}
          </div>

          {/* Factor B Number */}
          <div className="px-5 py-3 rounded-2xl bg-sky-50 border-4 border-sky-300 font-display font-bold text-3xl sm:text-5xl text-slate-800 shadow-sm min-w-[78px] text-center">
            {b}
          </div>

          {/* Circle Below if negative */}
          <div className="h-16 flex items-center justify-center">
            {!bAbove && stepIndex >= 1 && (
              <motion.div
                initial={{ y: -18, scale: 0 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ type: 'spring', bounce: 0.55, delay: 0.12 }}
                className={`w-14 h-14 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 text-white font-display font-bold text-xl flex items-center justify-center shadow-md border-4 ${
                  stepIndex === 2 ? 'border-amber-300 ring-4 ring-amber-200' : 'border-rose-100'
                }`}
              >
                {showRef ? fmtDiff(diffB) : Math.abs(diffB)}
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Nested Double Multiplication Callout */}
      {nested && stepIndex >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 px-4 py-2.5 rounded-2xl bg-fuchsia-50 border-2 border-fuchsia-300 text-fuchsia-900 text-sm font-bold flex flex-wrap items-center justify-center gap-2 shadow-sm"
        >
          <span className="px-2 py-0.5 rounded-full bg-fuchsia-500 text-white text-xs">
            Double Bubble (Ref {nested.ref})
          </span>
          <span>
            {nested.a} ({fmtDiff(nested.diffA)}) × {nested.b} ({fmtDiff(nested.diffB)}) ={' '}
            <span className="text-fuchsia-700 font-extrabold text-base">{nested.result}</span>
          </span>
        </motion.div>
      )}

      {/* Calculation Ribbon */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3 w-full">
        {stepIndex >= 2 && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-4 py-2.5 rounded-2xl bg-amber-100 border-2 border-amber-300 text-center"
          >
            <div className="text-[11px] font-extrabold uppercase text-amber-700">
              1. Crossways {showRef ? `× ${ref}` : ''}
            </div>
            <div className="font-display font-bold text-xl text-slate-800">
              {a} {diffB >= 0 ? `+ ${diffB}` : `- ${Math.abs(diffB)}`} = {crossResult}
              {showRef && <span className="text-violet-700"> → {subtotal.toLocaleString()}</span>}
            </div>
          </motion.div>
        )}

        {stepIndex >= 3 && (
          <>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="font-display font-bold text-2xl text-slate-500"
            >
              {circleProduct >= 0 ? '+' : '−'}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className={`px-4 py-2.5 rounded-2xl border-2 text-center ${
                circleProduct >= 0
                  ? 'bg-emerald-100 border-emerald-300'
                  : 'bg-rose-100 border-rose-300'
              }`}
            >
              <div className="text-[11px] font-extrabold uppercase text-slate-600">
                2. Multiply Circles
              </div>
              <div className="font-display font-bold text-xl text-slate-800">
                {Math.abs(diffA)} × {Math.abs(diffB)} ={' '}
                <span className={circleProduct >= 0 ? 'text-emerald-700' : 'text-rose-700'}>
                  {circleProduct >= 0 ? circleProduct : `${circleProduct}`}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15 }}
              className="font-display font-bold text-2xl text-slate-500"
            >
              =
            </motion.div>

            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', bounce: 0.6, delay: 0.2 }}
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg border-b-4 border-violet-700 text-center"
            >
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-violet-100">
                Magic Answer!
              </div>
              <div className="font-display font-bold text-3xl">
                {finalAnswer.toLocaleString()}
              </div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
