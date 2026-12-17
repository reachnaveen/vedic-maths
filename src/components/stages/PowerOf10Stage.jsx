import React from 'react';
import { motion } from 'framer-motion';

export default function PowerOf10Stage({ visual, stepIndex }) {
  const { top, leadingDigit = 0, digits = [], targets = [], outputs = [], finalAnswer } = visual;

  return (
    <div className="flex flex-col items-center justify-center py-4 px-2 select-none">
      <div className="mb-3 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-500 via-pink-500 to-amber-500 text-white font-display font-bold text-sm shadow">
        🌈 All from 9, LAST from 10! ({Number(top).toLocaleString()} − {digits.join('')})
      </div>

      <div className="flex items-end justify-center gap-2 sm:gap-4 mt-2">
        {leadingDigit > 0 && (
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-extrabold text-amber-600 mb-1">Front − 1</span>
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-amber-100 border-3 border-amber-400 font-display font-bold text-2xl text-amber-800 flex items-center justify-center">
              {leadingDigit}
            </div>
            <div className="h-6" />
            {stepIndex >= 3 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-12 h-14 sm:w-14 sm:h-16 rounded-2xl bg-amber-500 text-white font-display font-bold text-3xl flex items-center justify-center shadow"
              >
                {leadingDigit}
              </motion.div>
            )}
          </div>
        )}

        {digits.map((d, idx) => {
          const isLast = idx === digits.length - 1;
          const target = targets[idx] ?? (isLast ? 10 : 9);
          const showCalc = isLast ? stepIndex >= 2 : stepIndex >= 1;
          return (
            <div key={idx} className="flex flex-col items-center">
              {/* Target Rainbow Pill */}
              <motion.div
                initial={{ y: -12, opacity: 0 }}
                animate={{ y: 0, opacity: showCalc ? 1 : 0.35 }}
                className={`px-3 py-1 rounded-full font-display font-bold text-sm mb-1.5 shadow-sm ${
                  isLast
                    ? 'bg-amber-400 text-slate-900 border-2 border-amber-600'
                    : 'bg-violet-500 text-white'
                }`}
              >
                {target} −
              </motion.div>

              {/* Subtracted Digit */}
              <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-2xl bg-white border-4 border-slate-300 font-display font-bold text-3xl text-slate-800 flex items-center justify-center shadow-sm">
                {d}
              </div>

              <div className="text-slate-400 font-bold text-lg my-1">↓</div>

              {/* Output Digit */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: showCalc ? 1 : 0 }}
                transition={{ type: 'spring', bounce: 0.55, delay: idx * 0.08 }}
                className={`w-13 h-14 sm:w-16 sm:h-16 rounded-2xl font-display font-bold text-3xl text-white flex items-center justify-center shadow-md ${
                  isLast
                    ? 'bg-gradient-to-br from-amber-500 to-orange-500'
                    : 'bg-gradient-to-br from-teal-400 to-emerald-500'
                }`}
              >
                {outputs[idx]}
              </motion.div>
            </div>
          );
        })}
      </div>

      {stepIndex >= 3 && (
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mt-5 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-display font-bold text-3xl shadow-lg"
        >
          ✨ {Number(finalAnswer).toLocaleString()}!
        </motion.div>
      )}
    </div>
  );
}
