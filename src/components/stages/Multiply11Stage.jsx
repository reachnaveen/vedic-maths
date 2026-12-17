import React from 'react';
import { motion } from 'framer-motion';

export default function Multiply11Stage({ visual, stepIndex }) {
  const { number, digits = [], middleSum, carry = 0, finalAnswer, mode, preStep, pairs = [] } = visual;

  if (mode === 'multi-digit') {
    return (
      <div className="flex flex-col items-center justify-center py-4 px-2 select-none">
        <div className="text-xs font-extrabold uppercase tracking-wider text-fuchsia-600 mb-3">
          🚂 Prefix a 0 &amp; Add Each Digit to Its Right Neighbor!
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          {digits.map((d, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.6, y: -12, opacity: 0 }}
              animate={{
                scale: stepIndex >= 1 ? [1, 1.07, 1] : 1,
                y: 0,
                opacity: 1
              }}
              transition={{ delay: i * 0.08 }}
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl font-display font-bold text-3xl flex items-center justify-center border-4 shadow-md ${
                i === 0
                  ? 'bg-fuchsia-100 border-fuchsia-400 text-fuchsia-700'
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex flex-wrap justify-center gap-2"
          >
            {pairs.map((p, idx) => (
              <motion.span
                key={idx}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.12, type: 'spring', bounce: 0.5 }}
                className="px-3.5 py-1.5 rounded-xl bg-violet-100 border-2 border-violet-300 font-bold text-sm text-violet-900 shadow-xs"
              >
                {p}
              </motion.span>
            ))}
          </motion.div>
        )}

        {stepIndex >= 3 && (
          <motion.div
            initial={{ scale: 0.5, rotate: -6, opacity: 0 }}
            animate={{ scale: [0.5, 1.1, 1], rotate: 0, opacity: 1 }}
            className="mt-5 px-6 py-3 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white shadow-xl border-b-4 border-purple-800"
          >
            <div className="text-[11px] font-extrabold uppercase text-fuchsia-100 text-center">
              ✨ Result
            </div>
            <div className="font-display font-bold text-4xl tracking-wider">
              {Number(finalAnswer).toLocaleString()}
            </div>
          </motion.div>
        )}
      </div>
    );
  }

  // Two-digit Split & Add Cinema Animation
  const [dLeft, dRight] = digits;
  const splitGap = stepIndex >= 1 ? 76 : 8;

  return (
    <div className="flex flex-col items-center justify-center py-4 px-2 select-none">
      {preStep && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3 px-4 py-1.5 rounded-full bg-amber-100 border-2 border-amber-300 font-bold text-sm text-amber-900"
        >
          ⚡ First Step: {preStep} → Now multiply {number} × 11!
        </motion.div>
      )}

      <div className="relative flex items-center justify-center h-32">
        {/* Glowing Magic Curtain Beam when split open */}
        {stepIndex >= 1 && (
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 0.45 }}
            className="absolute w-16 h-28 rounded-full bg-gradient-to-b from-fuchsia-300 via-amber-200 to-transparent blur-md pointer-events-none"
          />
        )}

        {/* Left Digit */}
        <motion.div
          animate={{
            x: -splitGap / 2,
            scale: stepIndex >= 3 && carry > 0 ? [1, 1.18, 1] : 1
          }}
          transition={{ type: 'spring', stiffness: 180, damping: 15 }}
          className="relative w-16 h-20 sm:w-20 sm:h-24 rounded-2xl bg-amber-100 border-4 border-amber-400 font-display font-bold text-4xl sm:text-5xl text-slate-800 flex items-center justify-center shadow-md"
        >
          {stepIndex >= 3 && carry > 0 ? dLeft + carry : dLeft}

          {/* Flying Rocket +1 Carry */}
          {stepIndex >= 2 && carry > 0 && (
            <motion.span
              initial={{ x: 56, y: 10, opacity: 0, scale: 0.4 }}
              animate={{ x: 0, y: -32, opacity: 1, scale: 1 }}
              transition={{ type: 'spring', bounce: 0.6 }}
              className="absolute -top-2 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-rose-500 to-orange-500 text-white text-xs font-extrabold shadow-md whitespace-nowrap"
            >
              🚀 +1 carry!
            </motion.span>
          )}
        </motion.div>

        {/* Middle Sum Superhero Drop-In */}
        {stepIndex >= 2 && (
          <motion.div
            initial={{ scale: 0, y: -55, rotate: -14 }}
            animate={{ scale: 1, y: 0, rotate: 0 }}
            transition={{ type: 'spring', bounce: 0.6 }}
            className="mx-1 w-16 h-20 sm:w-20 sm:h-24 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-purple-600 border-4 border-fuchsia-200 font-display font-bold text-4xl sm:text-5xl text-white flex flex-col items-center justify-center shadow-xl z-10"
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
          transition={{ type: 'spring', stiffness: 180, damping: 15 }}
          className="w-16 h-20 sm:w-20 sm:h-24 rounded-2xl bg-sky-100 border-4 border-sky-400 font-display font-bold text-4xl sm:text-5xl text-slate-800 flex items-center justify-center shadow-md"
        >
          {dRight}
        </motion.div>
      </div>

      {stepIndex >= 3 && (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: [0.5, 1.12, 1], opacity: 1 }}
          className="mt-4 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-display font-bold text-2xl sm:text-3xl shadow-lg border-b-4 border-teal-700"
        >
          🪄 {Number(finalAnswer).toLocaleString()}!
        </motion.div>
      )}
    </div>
  );
}
