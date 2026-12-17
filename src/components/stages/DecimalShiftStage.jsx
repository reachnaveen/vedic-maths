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

  const digits = String(finalAnswer).replace('.', '').split('');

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
            <span className="font-display font-bold text-2xl text-slate-400">→</span>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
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
        <div className="mt-2 text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
          💡 {trickNote}
        </div>
      )}

      {/* Frog Hop Visualization */}
      {stepIndex >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 flex flex-col items-center"
        >
          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 mb-2">
            🐸 Hop the Decimal Point {totalHops} {totalHops === 1 ? 'Place' : 'Places'} Left!
          </div>

          <div className="flex items-center gap-1.5 bg-emerald-50 border-3 border-emerald-300 px-5 py-3 rounded-2xl shadow-sm">
            {stepIndex < 3 ? (
              <>
                {String(wholeResult).split('').map((ch, idx) => (
                  <span key={idx} className="font-display font-bold text-3xl sm:text-4xl text-slate-800 px-1">
                    {ch}
                  </span>
                ))}
                <motion.span
                  animate={{ y: [0, -14, 0] }}
                  transition={{ repeat: Infinity, duration: 0.9 }}
                  className="text-3xl font-extrabold text-emerald-600"
                >
                  ●🐸
                </motion.span>
              </>
            ) : (
              <motion.div
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', bounce: 0.55 }}
                className="flex items-center gap-0.5"
              >
                {String(finalAnswer).split('').map((ch, idx) =>
                  ch === '.' ? (
                    <motion.span
                      key={idx}
                      initial={{ y: -24, scale: 1.8 }}
                      animate={{ y: 0, scale: 1 }}
                      transition={{ type: 'spring', bounce: 0.65 }}
                      className="font-display font-extrabold text-4xl sm:text-5xl text-emerald-600 px-0.5"
                    >
                      .
                    </motion.span>
                  ) : (
                    <span
                      key={idx}
                      className="font-display font-bold text-3xl sm:text-4xl text-slate-800 px-0.5"
                    >
                      {ch}
                    </span>
                  )
                )}
              </motion.div>
            )}
          </div>
          {digits.length > 0 && stepIndex >= 3 && (
            <div className="mt-2 text-sm font-extrabold text-emerald-700">
              ✨ Landed cleanly at {finalAnswer}!
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
