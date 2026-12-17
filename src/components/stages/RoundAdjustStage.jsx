import React from 'react';
import { motion } from 'framer-motion';

export default function RoundAdjustStage({ visual, stepIndex }) {
  const { mode, original, addend, subtrahend, rounded, stepA, stepB, expression, finalAnswer } = visual;

  const isBridge = mode === 'bridge-100';

  return (
    <div className="flex flex-col items-center justify-center py-4 px-2 select-none w-full">
      {/* Bridge 100 special diagram */}
      {isBridge ? (
        <div className="flex items-center justify-center gap-2 sm:gap-4 flex-wrap">
          <div className="px-4 py-2.5 rounded-2xl bg-rose-50 border-3 border-rose-300 font-display font-bold text-2xl sm:text-3xl text-slate-800">
            {subtrahend}
          </div>
          {stepIndex >= 1 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="px-3 py-1 rounded-full bg-amber-400 text-slate-900 font-extrabold text-sm shadow"
            >
              +{rounded - subtrahend} →
            </motion.div>
          )}
          <div className="px-5 py-3 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-display font-bold text-2xl sm:text-3xl shadow-md border-4 border-sky-200">
            🌉 {rounded}
          </div>
          {stepIndex >= 2 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="px-3 py-1 rounded-full bg-emerald-400 text-slate-900 font-extrabold text-sm shadow"
            >
              +{original - rounded} →
            </motion.div>
          )}
          <div className="px-4 py-2.5 rounded-2xl bg-emerald-50 border-3 border-emerald-300 font-display font-bold text-2xl sm:text-3xl text-slate-800">
            {original}
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="px-5 py-3 rounded-2xl bg-amber-50 border-3 border-amber-300 text-center">
            <div className="text-[11px] font-extrabold uppercase text-amber-700">Start</div>
            <div className="font-display font-bold text-2xl sm:text-3xl text-slate-800">
              {original}
              {addend !== undefined && (mode === 'estimate' ? ` × ${addend}` : ` + ${addend}`)}
              {subtrahend !== undefined && ` − ${subtrahend}`}
            </div>
          </div>

          {stepIndex >= 1 && (
            <>
              <span className="font-display font-bold text-2xl text-slate-400">→</span>
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="px-5 py-3 rounded-2xl bg-sky-50 border-3 border-sky-300 text-center"
              >
                <div className="text-[11px] font-extrabold uppercase text-sky-700">
                  Friendly Step
                </div>
                <div className="font-display font-bold text-xl sm:text-2xl text-sky-900">
                  {expression}
                </div>
              </motion.div>
            </>
          )}
        </div>
      )}

      {/* Breakdown Steps */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        {stepIndex >= 1 && stepA && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-4 py-2.5 rounded-2xl bg-violet-50 border-2 border-violet-300 font-bold text-sm sm:text-base text-violet-900"
          >
            Step 1: {stepA}
          </motion.div>
        )}
        {stepIndex >= 2 && stepB && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-4 py-2.5 rounded-2xl bg-teal-50 border-2 border-teal-300 font-bold text-sm sm:text-base text-teal-900"
          >
            Step 2: {stepB}
          </motion.div>
        )}
        {stepIndex >= 3 && (
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', bounce: 0.55 }}
            className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-display font-bold text-2xl sm:text-3xl shadow-lg border-b-4 border-orange-700"
          >
            = {typeof finalAnswer === 'number' ? finalAnswer.toLocaleString() : finalAnswer}
          </motion.div>
        )}
      </div>
    </div>
  );
}
