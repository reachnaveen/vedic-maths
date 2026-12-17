import React from 'react';
import { motion } from 'framer-motion';

export default function DivisionStage({ visual, stepIndex }) {
  const { dividend, divisor, helper, steps = [], quotient, remainder, decimalAnswer } = visual;

  return (
    <div className="flex flex-col items-center justify-center py-4 px-2 select-none w-full">
      {/* Division Header Bar */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
        <div className="px-4 py-2 rounded-2xl bg-teal-50 border-3 border-teal-300 font-display font-bold text-2xl sm:text-3xl text-slate-800">
          {Number(dividend).toLocaleString()} ÷ {divisor}
        </div>
        {helper && (
          <span className="px-3.5 py-1.5 rounded-full bg-indigo-100 border-2 border-indigo-300 font-bold text-sm text-indigo-800">
            Helper: {helper}
          </span>
        )}
      </div>

      {/* Step-by-Step Animated Tiles */}
      <div className="flex flex-wrap items-stretch justify-center gap-3 w-full max-w-2xl">
        {steps.map((st, idx) => {
          const visible = stepIndex >= idx + 1 || stepIndex >= 3;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0.25, y: 12, scale: 0.92 }}
              animate={{
                opacity: visible ? 1 : 0.25,
                y: visible ? 0 : 12,
                scale: visible ? 1 : 0.92
              }}
              transition={{ type: 'spring', bounce: 0.4 }}
              className={`flex-1 min-w-[140px] p-3.5 rounded-2xl border-3 text-center transition-colors ${
                visible
                  ? 'bg-white border-teal-400 shadow-md'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="text-xs font-extrabold uppercase text-teal-600">{st.chunk}</div>
              <div className="mt-1 flex items-center justify-center gap-2">
                <span className="font-display font-bold text-3xl text-slate-800">{st.q}</span>
                {st.r !== '' && st.r !== undefined && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800 font-extrabold text-xs">
                    r {st.r}
                  </span>
                )}
              </div>
              <div className="mt-1.5 text-xs font-bold text-slate-500">{st.note}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Final Quotient + Remainder Banner */}
      {stepIndex >= 3 && (
        <motion.div
          initial={{ scale: 0.65, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', bounce: 0.55 }}
          className="mt-5 px-6 py-3 rounded-2xl bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-lg border-b-4 border-blue-800 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="font-display font-bold text-2xl sm:text-3xl">
            Answer: {quotient}
            {remainder && remainder !== '0' ? ` r${remainder}` : ''}
          </span>
          {decimalAnswer && (
            <span className="px-3 py-1 rounded-full bg-white/20 font-bold text-sm">
              = {decimalAnswer}
            </span>
          )}
        </motion.div>
      )}
    </div>
  );
}
