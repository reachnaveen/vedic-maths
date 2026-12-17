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
    nested
  } = visual;

  const aAbove = diffA > 0;
  const bAbove = diffB > 0;

  const circleAY = aAbove ? 34 : 186;
  const circleBY = bAbove ? 34 : 186;

  return (
    <div className="flex flex-col items-center justify-center py-3 px-2 select-none">
      {/* Main Diagram Row */}
      <div className="flex items-center justify-center gap-3 sm:gap-6 relative">
        {/* Reference Number Badge — ALWAYS shown so multiplying by Ref is crystal clear! */}
        <motion.div
          initial={{ scale: 0.4, rotate: -20, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: 'spring', bounce: 0.55 }}
          className="flex flex-col items-center shrink-0"
        >
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-violet-600 mb-1">
            Ref
          </span>
          <motion.div
            animate={
              stepIndex === 3
                ? {
                    scale: [1, 1.18, 1],
                    boxShadow: [
                      '0 0 0 0 rgba(124,58,237,0.55)',
                      '0 0 0 16px rgba(124,58,237,0)',
                      '0 0 0 0 rgba(124,58,237,0)'
                    ]
                  }
                : {}
            }
            transition={{ duration: 1.1, repeat: stepIndex === 3 ? Infinity : 0 }}
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white font-display font-bold text-xl sm:text-2xl flex items-center justify-center shadow-lg border-4 ${
              stepIndex === 3 ? 'border-amber-300 ring-4 ring-violet-300' : 'border-violet-200'
            }`}
          >
            {ref}
          </motion.div>
          {stepIndex === 3 && (
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 px-2.5 py-0.5 rounded-full bg-violet-600 text-white font-extrabold text-[11px] shadow whitespace-nowrap"
            >
              × {ref}!
            </motion.span>
          )}
        </motion.div>

        {/* Factors + Animated SVG Arrows Container */}
        <div className="relative flex items-center justify-center gap-6 sm:gap-14 px-3 py-1">
          {/* Animated SVG Connector Layer */}
          <svg
            viewBox="0 0 320 220"
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-20"
          >
            <defs>
              <marker id="crossArrow" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
                <path d="M 0 1 L 8 5 L 0 9 z" fill="#F59E0B" />
              </marker>
            </defs>

            {/* Step 3 (index 2): Glowing Diagonal Crossway Arrow from Factor A to Circle B */}
            {stepIndex >= 2 && (
              <motion.path
                d={`M 105 110 Q 170 ${bAbove ? 56 : 164} 214 ${bAbove ? 44 : 176}`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray="8 6"
                markerEnd="url(#crossArrow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: stepIndex === 2 ? 1 : 0.45 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
            )}

            {/* Step 5 (index 4): Glowing Multiply Arc Connecting Circle A & Circle B */}
            {stepIndex >= 4 && (
              <motion.path
                d={`M 96 ${circleAY} Q 160 ${aAbove && bAbove ? -12 : !aAbove && !bAbove ? 232 : 110} 224 ${circleBY}`}
                fill="none"
                stroke={circleProduct >= 0 ? '#10B981' : '#F43F5E'}
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.95 }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
              />
            )}
          </svg>

          {/* Factor A Column */}
          <div className="flex flex-col items-center relative z-10">
            {/* Balloon Above if positive */}
            <div className="h-16 flex items-center justify-center">
              {aAbove && stepIndex >= 1 && (
                <motion.div
                  initial={{ y: 26, scale: 0 }}
                  animate={{ y: [0, -6, 0], scale: 1 }}
                  transition={{
                    scale: { type: 'spring', bounce: 0.6 },
                    y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                  }}
                  className={`w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white font-display font-bold text-xl flex items-center justify-center shadow-lg border-4 ${
                    stepIndex === 4 ? 'border-yellow-300 ring-4 ring-emerald-200' : 'border-emerald-100'
                  }`}
                >
                  {fmtDiff(diffA)}
                </motion.div>
              )}
            </div>

            {/* Factor A Number — 3D Extruded Tile */}
            <motion.div
              initial={{ rotateY: -90, opacity: 0 }}
              animate={stepIndex === 2 ? { rotateY: 0, opacity: 1, scale: [1, 1.1, 1] } : { rotateY: 0, opacity: 1 }}
              transition={{ rotateY: { type: 'spring', bounce: 0.45 }, scale: { duration: 1.1, repeat: stepIndex === 2 ? Infinity : 0 } }}
              style={{ transform: 'translateZ(20px)' }}
              className={`tile-3d px-5 py-3 rounded-2xl bg-amber-50 border-4 font-display font-bold text-3xl sm:text-5xl text-slate-800 min-w-[78px] text-center ${
                stepIndex === 2 ? 'border-amber-500 ring-4 ring-amber-200' : 'border-amber-300'
              }`}
            >
              {a}
            </motion.div>

            {/* Circle Below if negative */}
            <div className="h-16 flex items-center justify-center">
              {!aAbove && stepIndex >= 1 && (
                <motion.div
                  initial={{ y: -22, scale: 0 }}
                  animate={{ y: [0, 3, 0], scale: 1 }}
                  transition={{
                    scale: { type: 'spring', bounce: 0.6 },
                    y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                  }}
                  className={`w-14 h-14 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 text-white font-display font-bold text-xl flex items-center justify-center shadow-lg border-4 ${
                    stepIndex === 4 ? 'border-yellow-300 ring-4 ring-rose-200' : 'border-rose-100'
                  }`}
                >
                  {fmtDiff(diffA)}
                </motion.div>
              )}
            </div>
          </div>

          {/* Center Multiply Symbol + Floating Action Badge */}
          <div className="flex flex-col items-center justify-center relative z-30 w-16">
            <motion.span
              animate={stepIndex === 0 ? { rotate: [0, 12, -12, 0] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
              className="font-display font-bold text-3xl sm:text-4xl text-slate-400"
            >
              ×
            </motion.span>
            {stepIndex === 2 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: [1, 1.08, 1] }}
                transition={{ scale: { duration: 1.2, repeat: Infinity } }}
                className="mt-1 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-900 font-extrabold text-[11px] shadow whitespace-nowrap"
              >
                {diffB >= 0 ? '↗ Add!' : '↘ Sub!'}
              </motion.div>
            )}
            {stepIndex === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: [1, 1.08, 1] }}
                transition={{ scale: { duration: 1.1, repeat: Infinity } }}
                className="mt-1 px-2.5 py-0.5 rounded-full bg-violet-500 text-white font-extrabold text-[11px] shadow whitespace-nowrap"
              >
                × Ref {ref}
              </motion.div>
            )}
            {stepIndex >= 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-1 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold text-[11px] shadow whitespace-nowrap"
              >
                × Circles
              </motion.div>
            )}
          </div>

          {/* Factor B Column */}
          <div className="flex flex-col items-center relative z-10">
            {/* Balloon Above if positive */}
            <div className="h-16 flex items-center justify-center">
              {bAbove && stepIndex >= 1 && (
                <motion.div
                  initial={{ y: 26, scale: 0 }}
                  animate={{ y: [0, -6, 0], scale: 1 }}
                  transition={{
                    scale: { type: 'spring', bounce: 0.6, delay: 0.14 },
                    y: { duration: 2.2, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }
                  }}
                  className={`w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white font-display font-bold text-xl flex items-center justify-center shadow-lg border-4 ${
                    stepIndex === 2 || stepIndex === 4
                      ? 'border-amber-300 ring-4 ring-amber-200'
                      : 'border-emerald-100'
                  }`}
                >
                  {fmtDiff(diffB)}
                </motion.div>
              )}
            </div>

            {/* Factor B Number — 3D Extruded Tile */}
            <motion.div
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ type: 'spring', bounce: 0.45, delay: 0.08 }}
              style={{ transform: 'translateZ(20px)' }}
              className="tile-3d px-5 py-3 rounded-2xl bg-sky-50 border-4 border-sky-300 font-display font-bold text-3xl sm:text-5xl text-slate-800 min-w-[78px] text-center"
            >
              {b}
            </motion.div>

            {/* Circle Below if negative */}
            <div className="h-16 flex items-center justify-center">
              {!bAbove && stepIndex >= 1 && (
                <motion.div
                  initial={{ y: -22, scale: 0 }}
                  animate={{ y: [0, 3, 0], scale: 1 }}
                  transition={{
                    scale: { type: 'spring', bounce: 0.6, delay: 0.14 },
                    y: { duration: 2.4, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }
                  }}
                  className={`w-14 h-14 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 text-white font-display font-bold text-xl flex items-center justify-center shadow-lg border-4 ${
                    stepIndex === 2 || stepIndex === 4
                      ? 'border-amber-300 ring-4 ring-amber-200'
                      : 'border-rose-100'
                  }`}
                >
                  {fmtDiff(diffB)}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Nested Double Multiplication Callout */}
      {nested && stepIndex >= 3 && (
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', bounce: 0.5 }}
          className="mt-4 px-4 py-2.5 rounded-2xl bg-fuchsia-50 border-2 border-fuchsia-300 text-fuchsia-900 text-sm font-bold flex flex-wrap items-center justify-center gap-2 shadow-sm"
        >
          <span className="px-2.5 py-0.5 rounded-full bg-fuchsia-500 text-white text-xs">
            🫧 Double Bubble (Ref {nested.ref})
          </span>
          <span>
            {nested.a} ({fmtDiff(nested.diffA)}) × {nested.b} ({fmtDiff(nested.diffB)}) ={' '}
            <span className="text-fuchsia-700 font-extrabold text-base">{nested.result}</span>
          </span>
        </motion.div>
      )}

      {/* Explicit Step-by-Step Calculation Ribbon: Crossways → × Reference → ± Circle Product = Final Answer */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 w-full">
        {/* Card 1: Crossways */}
        {stepIndex >= 2 && (
          <motion.div
            initial={{ opacity: 0, x: -24, scale: 0.85 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ type: 'spring', bounce: 0.45 }}
            className={`px-3.5 py-2.5 rounded-2xl bg-amber-100 border-2 text-center shadow-xs ${
              stepIndex === 2 ? 'border-amber-500 ring-2 ring-amber-200' : 'border-amber-300'
            }`}
          >
            <div className="text-[11px] font-extrabold uppercase text-amber-800">
              1. Crossways
            </div>
            <div className="font-display font-bold text-lg sm:text-xl text-slate-800">
              {a} {diffB >= 0 ? `+ ${diffB}` : `− ${Math.abs(diffB)}`} ={' '}
              <span className="text-amber-700">{crossResult}</span>
            </div>
          </motion.div>
        )}

        {/* Card 2: Multiply by Reference Number! */}
        {stepIndex >= 3 && (
          <>
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="font-display font-bold text-xl text-violet-500"
            >
              →
            </motion.span>

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: stepIndex === 3 ? [0.85, 1.07, 1] : 1 }}
              transition={{ type: 'spring', bounce: 0.55 }}
              className={`px-3.5 py-2.5 rounded-2xl bg-violet-100 border-2 text-center shadow-xs ${
                stepIndex === 3 ? 'border-violet-500 ring-3 ring-violet-200' : 'border-violet-300'
              }`}
            >
              <div className="text-[11px] font-extrabold uppercase text-violet-800">
                2. × Reference ({ref})
              </div>
              <div className="font-display font-bold text-lg sm:text-xl text-slate-800">
                {crossResult} × {ref} ={' '}
                <span className="text-violet-700">{subtotal.toLocaleString()}</span>
              </div>
            </motion.div>
          </>
        )}

        {/* Card 3: Multiply Circles + Final Answer */}
        {stepIndex >= 4 && (
          <>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="font-display font-bold text-2xl text-slate-500"
            >
              {circleProduct >= 0 ? '+' : '−'}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', bounce: 0.5 }}
              className={`px-3.5 py-2.5 rounded-2xl border-2 text-center shadow-xs ${
                circleProduct >= 0
                  ? 'bg-emerald-100 border-emerald-300'
                  : 'bg-rose-100 border-rose-300'
              }`}
            >
              <div className="text-[11px] font-extrabold uppercase text-slate-700">
                3. Multiply Circles
              </div>
              <div className="font-display font-bold text-lg sm:text-xl text-slate-800">
                {Math.abs(diffA)} × {Math.abs(diffB)} ={' '}
                <span className={circleProduct >= 0 ? 'text-emerald-700' : 'text-rose-700'}>
                  {Math.abs(circleProduct)}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 }}
              className="font-display font-bold text-2xl text-slate-500"
            >
              =
            </motion.div>

            <motion.div
              initial={{ scale: 0.4, rotateY: 180, opacity: 0 }}
              animate={{ scale: [0.4, 1.12, 1], rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              style={{ transform: 'translateZ(32px)' }}
              className="sheen-3d tile-3d relative px-5 py-2.5 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 text-white border-b-4 border-violet-800 text-center"
            >
              <motion.span
                animate={{ scale: [1, 1.35, 1], rotate: [0, 20, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute -top-3 -right-2 text-xl"
              >
                ✨
              </motion.span>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-violet-100">
                {subtotal.toLocaleString()} {circleProduct >= 0 ? '+' : '−'} {Math.abs(circleProduct)}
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
