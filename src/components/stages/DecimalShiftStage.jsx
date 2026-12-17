import React from 'react';
import { motion } from 'framer-motion';

export default function DecimalShiftStage({ visual, stepIndex }) {
  const {
    factorA,
    factorB,
    wholeA,
    wholeB,
    wholeResult,
    decimalsA,
    decimalsB,
    totalHops,
    finalAnswer,
    trickNote
  } = visual;

  return (
    <div className="flex flex-col items-center justify-center py-4 px-2 select-none">
      {/* Step 0/1: Original vs Whole */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="px-4 py-2.5 rounded-2xl bg-sky-50 border-3 border-sky-300 text-center">
          <div className="text-[11px] font-extrabold uppercase text-sky-600">Original</div>
          <div className="font-display font-bold text-2xl sm:text-3xl text-slate-800">
            {factorA} × {factorB}
          </div>
          <div className="text-xs font-bold text-sky-700 mt-0.5">
            {decimalsA} + {decimalsB} = {totalHops} decimal {totalHops === 1 ? 'hop' : 'hops'}
          </div>
        </div>

        {stepIndex >= 1 && (
          <>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="font-display font-bold text-2xl text-amber-500"
            >
              →
            </motion.span>
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', bounce: 0.5 }}
              className="px-4 py-2.5 rounded-2xl bg-amber-50 border-3 border-amber-300 text-center"
            >
              <div className="text-[11px] font-extrabold uppercase text-amber-700">
                Hide Dots &amp; Multiply
              </div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-slate-800">
                {wholeA} × {wholeB} = <span className="text-amber-600">{wholeResult}</span>
              </div>
            </motion.div>
          </>
        )}
      </div>

      {trickNote && stepIndex >= 1 && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200"
        >
          💡 {trickNote}
        </motion.div>
      )}

      {/* Animated Frog Hop Lily-Pad Visualization */}
      {stepIndex >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 flex flex-col items-center"
        >
          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 mb-3">
            🐸 Hop the Decimal Point {totalHops} {totalHops === 1 ? 'Place' : 'Places'} Left!
          </div>

          <div className="relative flex items-center gap-1.5 bg-gradient-to-r from-emerald-50 to-teal-50 border-3 border-emerald-300 px-6 py-4 rounded-3xl shadow-md">
            {stepIndex < 3 ? (
              <>
                {String(wholeResult).split('').map((ch, idx) => (
                  <span
                    key={idx}
                    className="w-10 h-12 rounded-xl bg-white border-2 border-emerald-200 font-display font-bold text-3xl text-slate-800 flex items-center justify-center shadow-xs"
                  >
                    {ch}
                  </span>
                ))}
                <motion.div
                  animate={{
                    x: [0, -totalHops * 34, 0],
                    y: [0, -28, 0, -24, 0]
                  }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-3xl ml-1 select-none"
                >
                  🐸
                </motion.div>
              </>
            ) : (
              <motion.div
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', bounce: 0.6 }}
                className="flex items-center gap-1"
              >
                {String(finalAnswer).split('').map((ch, idx) =>
                  ch === '.' ? (
                    <motion.span
                      key={idx}
                      initial={{ y: -36, scale: 2.2 }}
                      animate={{ y: 0, scale: [1, 1.35, 1] }}
                      transition={{
                        y: { type: 'spring', bounce: 0.65 },
                        scale: { duration: 1.3, repeat: Infinity }
                      }}
                      className="font-display font-extrabold text-5xl text-emerald-600 px-1 relative"
                    >
                      .
                      <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-lg">🐸</span>
                    </motion.span>
                  ) : (
                    <span
                      key={idx}
                      className="w-10 h-12 rounded-xl bg-white border-2 border-emerald-300 font-display font-bold text-3xl text-slate-800 flex items-center justify-center shadow-xs"
                    >
                      {ch}
                    </span>
                  )
                )}
              </motion.div>
            )}
          </div>

          {stepIndex >= 3 && (
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-3 px-5 py-1.5 rounded-full bg-emerald-500 text-white font-display font-bold text-lg shadow"
            >
              ✨ Splash! Landed at {finalAnswer}!
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}
