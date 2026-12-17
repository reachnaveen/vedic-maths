import React from 'react';
import { motion } from 'framer-motion';

export default function Multiply11Stage({ visual, stepIndex }) {
  const { number, digits = [], middleSum, carry = 0, resultDigits = [], finalAnswer, mode, preStep, pairs = [] } = visual;

  if (mode === 'multi-digit') {
    return (
      <div className="flex flex-col items-center justify-center py-4 px-2 select-none">
        <div className="text-xs font-extrabold uppercase tracking-wider text-fuchsia-600 mb-2">
          Prefix a 0 &amp; Add Each Digit to Its Right Neighbor!
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          {digits.map((d, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.08 }}
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl font-display font-bold text-3xl flex items-center justify-center border-4 shadow-sm ${
                i === 0
                  ? 'bg-fuchsia-100 border-fuchsia-300 text-fuchsia-700'
                  : 'bg-amber-50 border-amber-300 text-slate-800'
              }`}
            >
              {d}
            </motion.div>
          ))}
          <span className="font-display font-bold text-2xl text-slate-400 ml-2">× 11</span>
        </div>

        {stepIndex >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex flex-wrap justify-center gap-2"
          >
            {pairs.map((p, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-xl bg-violet-100 border-2 border-violet-300 font-bold text-sm text-violet-900"
              >
                {p}
              </span>
            ))}
          </motion.div>
        )}

        {stepIndex >= 3 && (
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', bounce: 0.55 }}
            className="mt-5 px-6 py-3 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white shadow-lg border-b-4 border-purple-800"
          >
            <div className="text-[11px] font-extrabold uppercase text-fuchsia-100 text-center">
              Result
            </div>
            <div className="font-display font-bold text-4xl tracking-wider">
              {Number(finalAnswer).toLocaleString()}
            </div>
          </motion.div>
        )}
      </div>
    );
  }

  // Two-digit Split & Add Animation
  const [dLeft, dRight] = digits;
  const splitGap = stepIndex >= 1 ? 64 : 8;

  return (
    <div className="flex flex-col items-center justify-center py-4 px-2 select-none">
      {preStep && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3 px-4 py-1.5 rounded-full bg-amber-100 border-2 border-amber-300 font-bold text-sm text-amber-900"
        >
          First Step: {preStep} → Now multiply {number} × 11!
        </motion.div>
      )}

      <div className="relative flex items-center justify-center h-28">
        {/* Left Digit */}
        <motion.div
          animate={{ x: -splitGap / 2 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          className="relative w-16 h-20 sm:w-20 sm:h-24 rounded-2xl bg-amber-100 border-4 border-amber-400 font-display font-bold text-4xl sm:text-5xl text-slate-800 flex items-center justify-center shadow-md"
        >
          {stepIndex >= 3 && carry > 0 ? dLeft + carry : dLeft}
          {stepIndex >= 2 && carry > 0 && (
            <motion.span
              initial={{ y: 12, opacity: 0, scale: 0.4 }}
              animate={{ y: -26, opacity: 1, scale: 1 }}
              className="absolute -top-2 px-2.5 py-0.5 rounded-full bg-rose-500 text-white text-xs font-extrabold shadow"
            >
              +1 carry!
            </motion.span>
          )}
        </motion.div>

        {/* Middle Sum Popping In */}
        {stepIndex >= 2 && (
          <motion.div
            initial={{ scale: 0, y: -30 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: 'spring', bounce: 0.6 }}
            className="mx-1 w-16 h-20 sm:w-20 sm:h-24 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-purple-600 border-4 border-fuchsia-200 font-display font-bold text-4xl sm:text-5xl text-white flex flex-col items-center justify-center shadow-lg"
          >
            <span>{stepIndex >= 3 && carry > 0 ? middleSum % 10 : middleSum}</span>
            <span className="text-[10px] font-bold text-fuchsia-100 -mt-1">
              {dLeft}+{dRight}
            </span>
          </motion.div>
        )}

        {/* Right Digit */}
        <motion.div
          animate={{ x: splitGap / 2 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          className="w-16 h-20 sm:w-20 sm:h-24 rounded-2xl bg-sky-100 border-4 border-sky-400 font-display font-bold text-4xl sm:text-5xl text-slate-800 flex items-center justify-center shadow-md"
        >
          {dRight}
        </motion.div>
      </div>

      {stepIndex >= 3 && (
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mt-4 px-6 py-2 rounded-2xl bg-emerald-500 text-white font-display font-bold text-2xl shadow-md"
        >
          ✨ {Number(finalAnswer).toLocaleString()}!
        </motion.div>
      )}
    </div>
  );
}
