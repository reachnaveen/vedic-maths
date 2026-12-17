import React from 'react';
import { motion } from 'framer-motion';

export default function FractionButterflyStage({ visual, stepIndex }) {
  const { op, n1, d1, n2, d2, wingLeft, wingRight, newNum, newDen, finalAnswer, shortcut, flippedN2, flippedD2 } = visual;
  const isDivide = op === '÷';

  // DEDICATED CRYSTAL-CLEAR ANIMATION FOR UNIT FRACTION SHORTCUT (1/a + 1/b)
  if (shortcut && n1 === 1 && n2 === 1 && !isDivide) {
    return (
      <div className="flex flex-col items-center justify-center py-4 px-2 select-none w-full">
        {/* Rule Banner */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-5 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-display font-bold text-xs sm:text-sm shadow-sm"
        >
          ✨ Both tops are 1! Just ADD the bottoms for Top &amp; MULTIPLY the bottoms for Bottom!
        </motion.div>

        {/* Visual Transformation Row: [1/a + 1/b]  ==>  [(a+b) / (a×b)]  ==>  [Answer] */}
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
          {/* Original Unit Fractions */}
          <div className="flex items-center gap-3 sm:gap-4 bg-white/90 px-5 py-4 rounded-3xl border-3 border-slate-200 shadow-sm">
            {/* Fraction 1 */}
            <div className="flex flex-col items-center">
              <motion.div
                animate={stepIndex === 0 ? { scale: [1, 1.18, 1] } : {}}
                transition={{ duration: 1.1, repeat: stepIndex === 0 ? Infinity : 0 }}
                className={`w-12 h-12 rounded-xl font-display font-bold text-2xl flex items-center justify-center border-3 ${
                  stepIndex === 0
                    ? 'bg-emerald-100 border-emerald-500 text-emerald-800 ring-4 ring-emerald-200'
                    : 'bg-slate-50 border-slate-300 text-slate-500'
                }`}
              >
                1
              </motion.div>
              <div className="w-14 h-1.5 bg-slate-700 rounded-full my-1.5" />
              <motion.div
                animate={stepIndex === 1 || stepIndex === 2 ? { scale: [1, 1.14, 1] } : {}}
                transition={{ duration: 1.1, repeat: stepIndex === 1 || stepIndex === 2 ? Infinity : 0 }}
                className="tile-3d w-13 h-13 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 border-3 border-white text-white font-display font-bold text-3xl flex items-center justify-center"
              >
                {d1}
              </motion.div>
            </div>

            <span className="font-display font-bold text-3xl text-slate-500">{op}</span>

            {/* Fraction 2 */}
            <div className="flex flex-col items-center">
              <motion.div
                animate={stepIndex === 0 ? { scale: [1, 1.18, 1] } : {}}
                transition={{ duration: 1.1, delay: 0.15, repeat: stepIndex === 0 ? Infinity : 0 }}
                className={`w-12 h-12 rounded-xl font-display font-bold text-2xl flex items-center justify-center border-3 ${
                  stepIndex === 0
                    ? 'bg-emerald-100 border-emerald-500 text-emerald-800 ring-4 ring-emerald-200'
                    : 'bg-slate-50 border-slate-300 text-slate-500'
                }`}
              >
                1
              </motion.div>
              <div className="w-14 h-1.5 bg-slate-700 rounded-full my-1.5" />
              <motion.div
                animate={stepIndex === 1 || stepIndex === 2 ? { scale: [1, 1.14, 1] } : {}}
                transition={{ duration: 1.1, delay: 0.15, repeat: stepIndex === 1 || stepIndex === 2 ? Infinity : 0 }}
                className="tile-3d w-13 h-13 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-purple-600 border-3 border-white text-white font-display font-bold text-3xl flex items-center justify-center"
              >
                {d2}
              </motion.div>
            </div>
          </div>

          {/* Animated Equals Arrow */}
          {stepIndex >= 1 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="font-display font-bold text-3xl text-slate-400"
            >
              =
            </motion.span>
          )}

          {/* Step-by-Step Built Fraction Card: Top = d1 + d2 | Bottom = d1 × d2 */}
          {stepIndex >= 1 && (
            <motion.div
              initial={{ opacity: 0, x: -16, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              className="flex flex-col items-center bg-white px-6 py-4 rounded-3xl border-3 border-sky-300 shadow-md min-w-[210px]"
            >
              {/* TOP: ADD THE BOTTOMS */}
              <motion.div
                initial={{ y: 26, opacity: 0, scale: 0.7 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ type: 'spring', bounce: 0.55 }}
                className={`flex flex-col items-center px-4 py-2 rounded-2xl border-2 w-full ${
                  stepIndex === 1
                    ? 'bg-emerald-50 border-emerald-400 ring-3 ring-emerald-200'
                    : 'bg-emerald-50/70 border-emerald-200'
                }`}
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 mb-1">
                  ⬆️ Top = ADD Bottoms
                </span>
                <div className="flex items-center gap-2 font-display font-bold text-2xl sm:text-3xl">
                  <span className="px-2.5 py-0.5 rounded-lg bg-amber-400 text-white shadow-xs">{d1}</span>
                  <span className="text-emerald-600">+</span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-fuchsia-500 text-white shadow-xs">{d2}</span>
                  <span className="text-slate-400">=</span>
                  <span className="text-emerald-700 text-3xl">{newNum}</span>
                </div>
              </motion.div>

              {/* Fraction Line */}
              <div className="w-full h-2 bg-slate-800 rounded-full my-2.5" />

              {/* BOTTOM: MULTIPLY THE BOTTOMS */}
              {stepIndex >= 2 ? (
                <motion.div
                  initial={{ y: -16, opacity: 0, scale: 0.7 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', bounce: 0.55 }}
                  className={`flex flex-col items-center px-4 py-2 rounded-2xl border-2 w-full ${
                    stepIndex === 2
                      ? 'bg-sky-50 border-sky-400 ring-3 ring-sky-200'
                      : 'bg-sky-50/70 border-sky-200'
                  }`}
                >
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-700 mb-1">
                    ⬇️ Bottom = MULTIPLY Bottoms
                  </span>
                  <div className="flex items-center gap-2 font-display font-bold text-2xl sm:text-3xl">
                    <span className="px-2.5 py-0.5 rounded-lg bg-amber-400 text-white shadow-xs">{d1}</span>
                    <span className="text-sky-600">×</span>
                    <span className="px-2.5 py-0.5 rounded-lg bg-fuchsia-500 text-white shadow-xs">{d2}</span>
                    <span className="text-slate-400">=</span>
                    <span className="text-sky-700 text-3xl">{newDen}</span>
                  </div>
                </motion.div>
              ) : (
                <div className="py-3 text-xs font-extrabold text-slate-400">
                  Next: multiply {d1} × {d2} for bottom...
                </div>
              )}
            </motion.div>
          )}

          {/* Final 3D Holographic Fraction Answer */}
          {stepIndex >= 3 && (
            <>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="font-display font-bold text-3xl text-slate-400"
              >
                =
              </motion.span>
              <motion.div
                initial={{ scale: 0.4, rotateY: 180, opacity: 0 }}
                animate={{ scale: [0.4, 1.12, 1], rotateY: 0, opacity: 1 }}
                transition={{ duration: 0.65 }}
                className="sheen-3d tile-3d px-6 py-4 rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-sky-500 text-white border-b-4 border-teal-800 flex flex-col items-center"
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-100 mb-1">
                  ✨ Instant Answer
                </span>
                <span className="font-display font-bold text-4xl leading-none">{newNum}</span>
                <div className="w-14 h-1.5 bg-white rounded-full my-1.5" />
                <span className="font-display font-bold text-4xl leading-none">{newDen}</span>
              </motion.div>
            </>
          )}
        </div>
      </div>
    );
  }

  // STANDARD BUTTERFLY METHOD & KEEP-FLIP-MULTIPLY ANIMATION
  const { simplifiedAnswer, mixedNote } = visual;

  return (
    <div className="flex flex-col items-center justify-center py-3 px-2 select-none w-full">
      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
        {/* Left Side: Butterfly Fractions Diagram */}
        <div className="flex flex-col items-center">
          {/* Antennae showing explicit cross-multiplication! */}
          {!isDivide && (
            <div className="flex items-center justify-center gap-6 sm:gap-10 h-14 mb-0 relative">
              <motion.div
                initial={{ scale: 0, y: 14 }}
                animate={stepIndex >= 1 ? { scale: 1, y: [0, -4, 0] } : { scale: 0 }}
                transition={{
                  scale: { type: 'spring', bounce: 0.65 },
                  y: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                }}
                className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-white font-display font-bold text-base sm:text-lg shadow-md border-2 border-white whitespace-nowrap"
              >
                {n1}×{d2} = {wingLeft}
              </motion.div>

              {stepIndex >= 1 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-xl"
                >
                  🦋
                </motion.div>
              )}

              <motion.div
                initial={{ scale: 0, y: 14 }}
                animate={stepIndex >= 1 ? { scale: 1, y: [0, -4, 0] } : { scale: 0 }}
                transition={{
                  scale: { type: 'spring', bounce: 0.65, delay: 0.16 },
                  y: { duration: 2, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }
                }}
                className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-display font-bold text-base sm:text-lg shadow-md border-2 border-white whitespace-nowrap"
              >
                {n2}×{d1} = {wingRight}
              </motion.div>
            </div>
          )}

          {/* Fractions + Animated Fluttering Butterfly Wings SVG Overlay */}
          <div className="relative flex items-center justify-center gap-8 sm:gap-14 px-8 py-4">
            {!isDivide && stepIndex >= 1 && (
              <svg
                viewBox="0 0 240 165"
                className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
              >
                <motion.path
                  d="M 112 24 Q 90 2 68 -8"
                  fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45 }}
                />
                <motion.path
                  d="M 128 24 Q 150 2 172 -8"
                  fill="none" stroke="#D946EF" strokeWidth="3" strokeLinecap="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.12 }}
                />
                <motion.ellipse
                  cx="120"
                  cy="82"
                  rx="92"
                  ry="27"
                  transform="rotate(38 120 82)"
                  fill="rgba(251, 191, 36, 0.25)"
                  stroke="#F59E0B"
                  strokeWidth="3.5"
                  strokeDasharray="7 4"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: [1, 1.04, 1] }}
                  transition={{ scale: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } }}
                />
                <motion.ellipse
                  cx="120"
                  cy="82"
                  rx="92"
                  ry="27"
                  transform="rotate(-38 120 82)"
                  fill="rgba(232, 121, 249, 0.25)"
                  stroke="#D946EF"
                  strokeWidth="3.5"
                  strokeDasharray="7 4"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: [1, 1.04, 1] }}
                  transition={{ scale: { duration: 1.8, delay: 0.2, repeat: Infinity, ease: 'easeInOut' } }}
                />
                {stepIndex >= 2 && (
                  <motion.path
                    d="M 55 135 Q 120 175 185 135"
                    fill="none" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }}
                  />
                )}
              </svg>
            )}

            {/* Fraction 1 */}
            <div className="relative z-10 flex flex-col items-center">
              <motion.div
                animate={stepIndex === 1 ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 1.2, repeat: stepIndex === 1 ? Infinity : 0 }}
                className="tile-3d w-12 h-12 rounded-xl bg-amber-50 border-3 border-amber-400 font-display font-bold text-2xl text-slate-800 flex items-center justify-center"
              >
                {n1}
              </motion.div>
              <div className="w-14 h-1.5 bg-slate-700 rounded-full my-1.5" />
              <div className="tile-3d w-12 h-12 rounded-xl bg-fuchsia-50 border-3 border-fuchsia-400 font-display font-bold text-2xl text-slate-800 flex items-center justify-center">
                {d1}
              </div>
            </div>

            {/* Operator */}
            <motion.div
              animate={isDivide && stepIndex >= 1 ? { rotate: [0, 360], scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.5 }}
              className="relative z-10 font-display font-bold text-4xl text-slate-700"
            >
              {isDivide && stepIndex >= 1 ? '×' : op === '-' ? '−' : op}
            </motion.div>

            {/* Fraction 2 */}
            <motion.div
              animate={isDivide && stepIndex >= 1 ? { rotate: 180 } : { rotate: 0 }}
              transition={{ type: 'spring', stiffness: 160, damping: 13 }}
              className="relative z-10 flex flex-col items-center"
            >
              <motion.div
                animate={isDivide && stepIndex >= 1 ? { rotate: -180 } : { rotate: 0 }}
                className="tile-3d w-12 h-12 rounded-xl bg-fuchsia-50 border-3 border-fuchsia-400 font-display font-bold text-2xl text-slate-800 flex items-center justify-center"
              >
                {isDivide && stepIndex >= 1 ? flippedD2 : n2}
              </motion.div>
              <div className="w-14 h-1.5 bg-slate-700 rounded-full my-1.5" />
              <motion.div
                animate={isDivide && stepIndex >= 1 ? { rotate: -180 } : { rotate: 0 }}
                className="tile-3d w-12 h-12 rounded-xl bg-amber-50 border-3 border-amber-400 font-display font-bold text-2xl text-slate-800 flex items-center justify-center"
              >
                {isDivide && stepIndex >= 1 ? flippedN2 : d2}
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Live Built Result Fraction Card */}
        {!isDivide && stepIndex >= 2 && (
          <motion.div
            initial={{ opacity: 0, x: -12, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            className="flex flex-col items-center bg-white px-5 py-3.5 rounded-3xl border-3 border-sky-300 shadow-md min-w-[185px]"
          >
            <div className="text-[10px] font-extrabold uppercase text-amber-700 mb-0.5">
              Top ({op === '+' ? 'Add' : 'Subtract'} Wings)
            </div>
            <div className="font-display font-bold text-xl sm:text-2xl text-slate-800">
              <span className="text-amber-600">{wingLeft}</span> {op === '-' ? '−' : op}{' '}
              <span className="text-fuchsia-600">{wingRight}</span> ={' '}
              <span className="text-emerald-700">{newNum}</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full my-2" />
            <div className="text-[10px] font-extrabold uppercase text-sky-700 mb-0.5">
              Bottom (Multiply)
            </div>
            <div className="font-display font-bold text-xl sm:text-2xl text-slate-800">
              {d1} × {d2} = <span className="text-sky-700">{newDen}</span>
            </div>
          </motion.div>
        )}

        {/* Final 3D Answer Card */}
        {stepIndex >= 3 && (
          <motion.div
            initial={{ scale: 0.4, rotateY: 180, opacity: 0 }}
            animate={{ scale: [0.4, 1.12, 1], rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.65 }}
            className="sheen-3d tile-3d px-6 py-3 rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-b-4 border-teal-700 text-center"
          >
            <div className="text-[10px] font-extrabold uppercase text-emerald-100">
              {simplifiedAnswer ? `Simplified from ${newNum}/${newDen}` : '🦋 Final Answer'}
            </div>
            <div className="font-display font-bold text-3xl">
              {simplifiedAnswer || finalAnswer}
            </div>
            {mixedNote && (
              <div className="text-xs font-extrabold text-amber-200 mt-0.5">
                = {mixedNote}
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Keep-Flip-Multiply Summary for Divide */}
      {isDivide && stepIndex >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 px-4 py-2 rounded-2xl bg-sky-50 border-2 border-sky-300 text-sm font-bold text-sky-900 shadow-xs"
        >
          🤸 Keep {n1}/{d1}, Flip to {flippedN2}/{flippedD2}, Multiply across: ({n1}×{flippedN2}) / ({d1}×{flippedD2}) = {newNum}/{newDen}
        </motion.div>
      )}
    </div>
  );
}
