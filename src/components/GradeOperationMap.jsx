import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, Play, CheckCircle2, Sparkles } from 'lucide-react';
import StorybookSkyHeader from './StorybookSkyHeader';
import Card3D from './Card3D';
import { toFriendlyTitle } from '../utils/formatTitle';
import { soundFX } from '../utils/sound';

const ISLAND_NAMES = {
  multiply: { islandName: 'Multiply Island', bg: 'from-amber-400 to-orange-500', border: 'border-orange-600', lightBg: 'bg-amber-50' },
  add: { islandName: 'Add Meadow', bg: 'from-emerald-400 to-teal-500', border: 'border-teal-600', lightBg: 'bg-emerald-50' },
  subtract: { islandName: 'Subtract Canyon', bg: 'from-rose-400 to-pink-500', border: 'border-pink-600', lightBg: 'bg-rose-50' },
  divide: { islandName: 'Divide Lagoon', bg: 'from-sky-400 to-indigo-500', border: 'border-indigo-600', lightBg: 'bg-sky-50' }
};

const GRADE_CANVAS_TINTS = {
  'g1-2': 'from-emerald-50 via-white to-teal-50 border-emerald-200',
  g3: 'from-amber-50 via-white to-orange-50 border-amber-200',
  g4: 'from-sky-50 via-white to-indigo-50 border-sky-200',
  g5: 'from-violet-50 via-white to-fuchsia-50 border-violet-200',
  g6: 'from-rose-50 via-white to-amber-50 border-rose-200'
};

// Gentle Duolingo-style S-curve horizontal offsets (in px) for stepping stones
const TRAIL_OFFSETS = [0, -76, -110, -56, 36, 98, 72, -16];

export default function GradeOperationMap({
  curriculum,
  progress,
  buddy,
  googleUser = null,
  themeId = 'meadow',
  customBgTop,
  customBgBottom,
  onOpenMethod
}) {
  const isDarkWorld = themeId === 'space';
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [selectedOp, setSelectedOp] = useState('all');
  const [viewMode, setViewMode] = useState('trail'); // 'trail' | 'cards'
  const [searchQuery, setSearchQuery] = useState('');

  const allMethods = curriculum.methods || [];
  const grades = curriculum.grades || [];
  const operations = curriculum.operations || [];

  const totalStarsPossible = curriculum.totalMethods * 3;
  const totalStarsEarned = Object.values(progress.methodStars || {}).reduce((a, b) => a + b, 0);
  const completedMethods = Object.values(progress.methodStars || {}).filter((s) => s > 0).length;
  const progressPct = Math.round((completedMethods / Math.max(1, curriculum.totalMethods)) * 100);

  const filteredMethods = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allMethods.filter((m) => {
      if (selectedGrade !== 'all' && m.gradeId !== selectedGrade) return false;
      if (selectedOp !== 'all' && m.operation !== selectedOp) return false;
      if (!q) return true;
      return (
        m.methodName.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q) ||
        m.topic.toLowerCase().includes(q) ||
        m.gradeLabel.toLowerCase().includes(q) ||
        m.operationLabel.toLowerCase().includes(q)
      );
    });
  }, [allMethods, selectedGrade, selectedOp, searchQuery]);

  const continueMethod = useMemo(() => {
    return allMethods.find((m) => m.id === progress.lastMethodId) || allMethods[0];
  }, [allMethods, progress.lastMethodId]);

  const firstUnfinishedId = useMemo(() => {
    const next = filteredMethods.find((m) => (progress.methodStars?.[m.id] || 0) === 0);
    return next?.id || filteredMethods[0]?.id;
  }, [filteredMethods, progress.methodStars]);

  const opLookup = useMemo(
    () => Object.fromEntries(operations.map((o) => [o.id, o])),
    [operations]
  );

  // Group filtered methods by Grade (for clean Storybook Lands)
  const gradeLands = useMemo(() => {
    return grades
      .filter((g) => selectedGrade === 'all' || g.id === selectedGrade)
      .map((g, idx) => {
        const methods = filteredMethods.filter((m) => m.gradeId === g.id);
        const landStars = methods.reduce((sum, m) => sum + (progress.methodStars?.[m.id] || 0), 0);
        return {
          ...g,
          levelNum: idx + 1,
          methods,
          landStars,
          landMaxStars: methods.length * 3
        };
      })
      .filter((land) => land.methods.length > 0);
  }, [grades, selectedGrade, filteredMethods, progress.methodStars]);

  return (
    <div className="space-y-7 pb-16">
      {/* Sunny Storybook Sky Hero + Real WebGL 3D Toy Cube */}
      <StorybookSkyHeader
        curriculum={curriculum}
        continueMethod={continueMethod}
        buddy={buddy}
        googleUser={googleUser}
        themeId={themeId}
        customBgTop={customBgTop}
        customBgBottom={customBgBottom}
        totalStarsEarned={totalStarsEarned}
        totalStarsPossible={totalStarsPossible}
        completedMethods={completedMethods}
        progressPct={progressPct}
        onOpenMethod={onOpenMethod}
        onRollOperation={(op) => setSelectedOp(op)}
        onPlaySurprise={(op) => {
          const pool = allMethods.filter(
            (m) =>
              (op === 'all' || m.operation === op) &&
              (selectedGrade === 'all' || m.gradeId === selectedGrade)
          );
          const pick = pool[Math.floor(Math.random() * pool.length)] || allMethods[0];
          if (pick) onOpenMethod(pick);
        }}
      />

      {/* 4 Big Chunky Squishy Operation Island Buttons */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <h2
            className={`font-display font-bold text-2xl sm:text-3xl flex items-center gap-2 ${
              isDarkWorld ? 'text-white drop-shadow' : 'text-slate-800'
            }`}
          >
            🏝️ Pick a Math Island
          </h2>
          {selectedOp !== 'all' && (
            <button
              type="button"
              onClick={() => {
                soundFX.click();
                setSelectedOp('all');
              }}
              className="btn-3d px-3.5 py-1.5 rounded-full bg-white border-2 border-sky-300 text-sky-800 font-extrabold text-xs cursor-pointer"
            >
              Show All 4 Islands ({allMethods.length})
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {operations.map((op) => {
            const island = ISLAND_NAMES[op.id];
            const isSelected = selectedOp === op.id;
            const count = allMethods.filter(
              (m) => m.operation === op.id && (selectedGrade === 'all' || m.gradeId === selectedGrade)
            ).length;

            return (
              <button
                key={op.id}
                type="button"
                onClick={() => {
                  soundFX.playStepJingle();
                  setSelectedOp(isSelected ? 'all' : op.id);
                }}
                className={`btn-3d relative rounded-3xl p-4 sm:p-5 text-left border-b-[6px] transition-all cursor-pointer overflow-hidden ${
                  isSelected
                    ? `bg-gradient-to-br ${island.bg} ${island.border} text-white ring-4 ring-amber-300 shadow-lg scale-[1.02]`
                    : `bg-gradient-to-br ${island.bg} ${island.border} text-white/95 opacity-92 hover:opacity-100 shadow-md`
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="w-12 h-12 rounded-2xl bg-white/25 backdrop-blur-xs text-3xl flex items-center justify-center shadow-inner">
                    {op.emoji}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-black/20 font-extrabold text-xs">
                    {count} tricks
                  </span>
                </div>
                <div className="mt-3 font-display font-bold text-xl sm:text-2xl leading-tight drop-shadow-xs">
                  {island.islandName}
                </div>
                <div className="text-xs font-bold text-white/90 mt-0.5 line-clamp-1">
                  {isSelected ? '✓ Exploring now! (Click to show all)' : op.description}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Playful Grade Level Bar + Trail/Cards Switcher + Search */}
      <div className="bg-white/95 rounded-3xl border-3 border-sky-200 p-4 sm:p-5 shadow-md space-y-3.5">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Trail vs Toy Cards Toggle */}
          <div className="inline-flex bg-sky-100/90 p-1.5 rounded-2xl border-2 border-sky-200 self-start">
            <button
              type="button"
              onClick={() => {
                soundFX.click();
                setViewMode('trail');
              }}
              className={`px-4 py-2 rounded-xl font-display font-bold text-sm cursor-pointer transition-all ${
                viewMode === 'trail'
                  ? 'bg-white text-sky-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🗺️ Adventure Trail
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.click();
                setViewMode('cards');
              }}
              className={`px-4 py-2 rounded-xl font-display font-bold text-sm cursor-pointer transition-all ${
                viewMode === 'cards'
                  ? 'bg-white text-sky-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🧩 Toy Cards
            </button>
          </div>

          {/* Friendly Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-sky-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Find a trick (butterfly, 11, circles...)"
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-sky-50/70 border-2 border-sky-200 focus:border-violet-400 focus:bg-white focus:outline-none font-bold text-sm text-slate-700"
            />
          </div>
        </div>

        {/* Grade Level Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundFX.click();
              setSelectedGrade('all');
            }}
            className={`btn-3d px-4 py-2 rounded-full font-display font-bold text-xs sm:text-sm border-b-4 cursor-pointer ${
              selectedGrade === 'all'
                ? 'bg-slate-800 text-white border-slate-950'
                : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-amber-50'
            }`}
          >
            🌈 All Grades ({filteredMethods.length})
          </button>

          {grades.map((g, idx) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                soundFX.click();
                setSelectedGrade(g.id);
              }}
              className={`btn-3d px-4 py-2 rounded-full font-display font-bold text-xs sm:text-sm border-b-4 cursor-pointer ${
                selectedGrade === g.id
                  ? `bg-gradient-to-r ${g.color} text-white border-black/20 shadow-sm`
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50'
              }`}
            >
              {g.emoji} {g.label}
              <span className="opacity-75 text-[11px] ml-1">Lv.{idx + 1}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Empty Search Fallback */}
      {gradeLands.length === 0 ? (
        <div className="bg-white rounded-3xl border-4 border-sky-200 p-10 text-center space-y-2 shadow-sm">
          <div className="text-5xl">🦉</div>
          <div className="font-display font-bold text-2xl text-slate-700">
            No tricks hiding here!
          </div>
          <p className="text-sm font-bold text-slate-500">
            Click "All Grades" or "Show All 4 Islands" to explore all {allMethods.length} tricks!
          </p>
        </div>
      ) : viewMode === 'trail' ? (
        /* DUOLINGO-STYLE WINDING STORYBOOK ADVENTURE TRAIL */
        <div className="space-y-8">
          {gradeLands.map((land) => (
            <section
              key={land.id}
              className={`rounded-[2.2rem] bg-gradient-to-b ${
                GRADE_CANVAS_TINTS[land.id] || 'from-amber-50 via-white to-sky-50 border-amber-200'
              } border-4 p-5 sm:p-7 shadow-lg overflow-hidden`}
            >
              {/* Island Level Banner */}
              <div
                className={`rounded-3xl bg-gradient-to-r ${land.color} p-4 sm:p-5 text-white shadow-md flex flex-wrap items-center justify-between gap-3 mb-7`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-white/25 backdrop-blur-xs text-3xl flex items-center justify-center shadow-inner">
                    {land.emoji}
                  </div>
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-white/90">
                      Level {land.levelNum} Land
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight">
                      {land.label}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-white/90">{land.tagline}</p>
                  </div>
                </div>

                <div className="px-4 py-2 rounded-2xl bg-white/20 backdrop-blur-xs font-display font-bold text-base flex items-center gap-2">
                  ⭐ {land.landStars} / {land.landMaxStars}
                </div>
              </div>

              {/* Winding Stepping-Stone Nodes */}
              <div className="relative flex flex-col items-center gap-7 py-2">
                {land.methods.map((m, mIdx) => {
                  const stars = progress.methodStars?.[m.id] || 0;
                  const dragDone = !!progress.dragCompleted?.[m.id];
                  const stepDone = !!progress.stepCompleted?.[m.id];
                  const opObj = opLookup[m.operation];
                  const island = ISLAND_NAMES[m.operation];
                  const offsetPx = TRAIL_OFFSETS[mIdx % TRAIL_OFFSETS.length];
                  const isStartHere = m.id === firstUnfinishedId;
                  const showChestAfter = (mIdx + 1) % 5 === 0 && mIdx + 1 < land.methods.length;

                  return (
                    <React.Fragment key={m.id}>
                      <div
                        style={{ '--trail-x': `${offsetPx}px` }}
                        className="relative flex flex-col items-center sm:translate-x-[var(--trail-x)]"
                      >
                        {/* Bouncing START HERE pointer on the next trick! */}
                        {isStartHere && (
                          <motion.div
                            animate={{ y: [0, -7, 0] }}
                            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                            className="mb-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-display font-bold text-xs shadow-md border-2 border-white"
                          >
                            START HERE! 👇
                          </motion.div>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            soundFX.playStepJingle();
                            onOpenMethod(m);
                          }}
                          className="group flex flex-col items-center focus:outline-none cursor-pointer"
                        >
                          {/* Chunky 3D Circular Toy Stepping Stone */}
                          <div
                            className={`toy-node relative w-24 h-24 rounded-full bg-gradient-to-br ${
                              stars >= 3
                                ? 'from-amber-300 via-yellow-400 to-orange-400 border-yellow-100'
                                : island?.bg || 'from-sky-400 to-indigo-500'
                            } border-[5px] border-white flex flex-col items-center justify-center text-white`}
                          >
                            <span className="text-4xl drop-shadow-xs group-hover:scale-110 transition-transform">
                              {m.badge?.icon || opObj?.emoji || '✨'}
                            </span>

                            {/* Operation Mini Corner Badge */}
                            <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-white border-2 border-amber-200 text-base flex items-center justify-center shadow">
                              {opObj?.emoji}
                            </span>

                            {/* Checkmark if Drag/Step completed */}
                            {(dragDone || stepDone || stars >= 2) && (
                              <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-emerald-500 border-2 border-white text-white flex items-center justify-center shadow">
                                <CheckCircle2 className="w-4 h-4" />
                              </span>
                            )}
                          </div>

                          {/* 3 Star Slots */}
                          <div className="flex items-center gap-1 mt-2 bg-white/90 px-2.5 py-0.5 rounded-full border border-amber-200 shadow-xs">
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={`w-4 h-4 ${
                                  s <= stars
                                    ? 'text-amber-400 fill-amber-400'
                                    : 'text-slate-300'
                                }`}
                              />
                            ))}
                          </div>

                          {/* Friendly Title-Case Pill Label */}
                          <div className="mt-1.5 max-w-[230px] text-center bg-white/95 group-hover:bg-amber-50 px-3.5 py-1.5 rounded-2xl border-2 border-slate-200 group-hover:border-amber-400 shadow-xs transition-colors">
                            <div className="font-display font-bold text-sm sm:text-base text-slate-800 leading-tight group-hover:text-violet-700">
                              {toFriendlyTitle(m.methodName)}
                            </div>
                            <div className="text-[11px] font-extrabold text-slate-500 mt-0.5">
                              {m.topic} • {m.exerciseCount} drills
                            </div>
                          </div>
                        </button>
                      </div>

                      {/* Playful Milestone Treasure Chest */}
                      {showChestAfter && (
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100/90 border-2 border-dashed border-amber-400 text-amber-900 font-display font-bold text-xs shadow-xs">
                          <span className="text-xl">🎁</span>
                          <span>Treasure Checkpoint! Keep collecting stars!</span>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* BIG ILLUSTRATED TOY CARDS GRID */
        <div className="space-y-8">
          {gradeLands.map((land) => (
            <section key={land.id} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${land.color} text-white text-2xl flex items-center justify-center shadow-md tile-3d`}
                  >
                    {land.emoji}
                  </div>
                  <div>
                    <h3
                      className={`font-display font-bold text-2xl sm:text-3xl leading-tight ${
                        isDarkWorld ? 'text-white drop-shadow-xs' : 'text-slate-800'
                      }`}
                    >
                      {land.label}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm font-bold ${
                        isDarkWorld ? 'text-indigo-200' : 'text-slate-500'
                      }`}
                    >
                      {land.tagline}
                    </p>
                  </div>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-white border-2 border-amber-200 font-extrabold text-xs text-amber-800">
                  ⭐ {land.landStars} / {land.landMaxStars}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {land.methods.map((m) => {
                  const stars = progress.methodStars?.[m.id] || 0;
                  const opObj = opLookup[m.operation];
                  const island = ISLAND_NAMES[m.operation];

                  return (
                    <Card3D key={m.id} intensity={6}>
                      <div className="bg-white rounded-[1.8rem] border-3 border-sky-200/90 shadow-md overflow-hidden flex flex-col h-full">
                        <div
                          className={`bg-gradient-to-r ${island?.bg || land.color} px-5 py-4 text-white flex items-center justify-between gap-2`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="w-12 h-12 rounded-2xl bg-white/25 text-3xl flex items-center justify-center shadow-inner">
                              {m.badge?.icon || '✨'}
                            </span>
                            <div>
                              <span className="text-[11px] font-extrabold uppercase tracking-wider bg-black/15 px-2.5 py-0.5 rounded-full">
                                {opObj?.emoji} {m.topic}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-0.5 bg-white/20 px-2 py-1 rounded-xl">
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={`w-4 h-4 ${
                                  s <= stars ? 'text-yellow-300 fill-yellow-300' : 'text-white/45'
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                          <div>
                            <h4 className="font-display font-bold text-lg text-slate-800 leading-snug">
                              {toFriendlyTitle(m.methodName)}
                            </h4>
                            <p className="text-xs sm:text-sm font-bold text-slate-500 mt-1">
                              {m.subtitle}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-2 border-t-2 border-slate-100">
                            <span className="text-xs font-extrabold text-slate-400 flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                              {m.exampleCount} examples • {m.exerciseCount} drills
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                soundFX.playStepJingle();
                                onOpenMethod(m);
                              }}
                              className="btn-3d px-4 py-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-display font-bold text-sm border-b-4 border-teal-700 shadow flex items-center gap-1 cursor-pointer"
                            >
                              <Play className="w-3.5 h-3.5 fill-white" /> Play
                            </button>
                          </div>
                        </div>
                      </div>
                    </Card3D>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
