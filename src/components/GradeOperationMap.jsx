import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, Play, Sparkles, CheckCircle2, Layers } from 'lucide-react';
import PipMascot from './PipMascot';
import HeroToybox3D from './three/HeroToybox3D';
import Card3D from './Card3D';
import { soundFX } from '../utils/sound';

export default function GradeOperationMap({ curriculum, progress, onOpenMethod }) {
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [selectedOp, setSelectedOp] = useState('all');
  const [groupBy, setGroupBy] = useState('grade'); // 'grade' | 'operation'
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

  const opLookup = useMemo(
    () => Object.fromEntries(operations.map((o) => [o.id, o])),
    [operations]
  );

  // Build grouped sections based on `groupBy` ('grade' or 'operation')
  const groupedSections = useMemo(() => {
    if (groupBy === 'grade') {
      return grades
        .filter((g) => selectedGrade === 'all' || g.id === selectedGrade)
        .map((g) => {
          const gradeMethods = filteredMethods.filter((m) => m.gradeId === g.id);
          const subGroups = operations
            .filter((op) => selectedOp === 'all' || op.id === selectedOp)
            .map((op) => ({
              key: `${g.id}-${op.id}`,
              title: op.label,
              emoji: op.emoji,
              color: op.color,
              subtitle: op.description,
              methods: gradeMethods.filter((m) => m.operation === op.id)
            }))
            .filter((sg) => sg.methods.length > 0);
          return {
            key: g.id,
            title: g.label,
            emoji: g.emoji,
            tagline: g.tagline,
            color: g.color,
            count: gradeMethods.length,
            subGroups
          };
        })
        .filter((sec) => sec.subGroups.length > 0);
    }

    // Group by Operation (Multiply, Add, Subtract, Divide), sub-grouped by Grade
    return operations
      .filter((op) => selectedOp === 'all' || op.id === selectedOp)
      .map((op) => {
        const opMethods = filteredMethods.filter((m) => m.operation === op.id);
        const subGroups = grades
          .filter((g) => selectedGrade === 'all' || g.id === selectedGrade)
          .map((g) => ({
            key: `${op.id}-${g.id}`,
            title: g.label,
            emoji: g.emoji,
            color: g.color,
            subtitle: g.tagline,
            methods: opMethods.filter((m) => m.gradeId === g.id)
          }))
          .filter((sg) => sg.methods.length > 0);
        return {
          key: op.id,
          title: op.label,
          emoji: op.emoji,
          tagline: op.description,
          color: op.color,
          count: opMethods.length,
          subGroups
        };
      })
      .filter((sec) => sec.subGroups.length > 0);
  }, [groupBy, grades, operations, selectedGrade, selectedOp, filteredMethods]);

  return (
    <div className="space-y-7 pb-14">
      {/* Playful 3D Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-amber-300 via-yellow-200 to-orange-200 border-4 border-amber-400 p-6 sm:p-8 shadow-lg relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/85 text-amber-900 font-extrabold text-xs uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Grades 1–6+ • Multiply, Add, Subtract &amp; Divide • {curriculum.totalMethods} Interactive 3D Tricks
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 leading-tight">
              Become a Human <span className="whitespace-nowrap">Calculator! ⚡</span>
            </h1>

            <PipMascot
              mood="happy"
              size="md"
              message="Hi! I’m Pip! Pick your Grade and Operation below to watch 3D animated math tricks with voice narration, play Drag & Drop puzzles, and practice Step-by-Step!"
            />

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {continueMethod && (
                <button
                  type="button"
                  onClick={() => {
                    soundFX.click();
                    onOpenMethod(continueMethod);
                  }}
                  className="btn-3d px-6 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-display font-bold text-lg border-b-4 border-violet-900 shadow-lg flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-white" />
                  Continue: {continueMethod.methodName.slice(0, 26)}
                  {continueMethod.methodName.length > 26 ? '…' : ''}
                </button>
              )}
            </div>
          </div>

          {/* Real WebGL 3D Toybox Math Cube + Quest Progress */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-4 shrink-0">
            <HeroToybox3D
              onRollOperation={(op) => {
                setSelectedOp(op);
              }}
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

            <div className="bg-white/95 backdrop-blur-xs rounded-3xl border-3 border-amber-300 p-4 w-64 shadow-md space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-base text-slate-800">Your Quest</span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-extrabold text-xs">
                  {progressPct}%
                </span>
              </div>

              <div className="w-full h-3.5 bg-amber-100 rounded-full overflow-hidden border border-amber-200">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(4, progressPct)}%` }}
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="p-2 rounded-xl bg-amber-50 border border-amber-200">
                  <div className="font-display font-bold text-xl text-amber-600">
                    ⭐ {totalStarsEarned}
                  </div>
                  <div className="text-[10px] font-extrabold text-slate-500">
                    of {totalStarsPossible} Stars
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-violet-50 border border-violet-200">
                  <div className="font-display font-bold text-xl text-violet-600">
                    🎯 {completedMethods}
                  </div>
                  <div className="text-[10px] font-extrabold text-slate-500">
                    of {curriculum.totalMethods} Tricks
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Grouping Controls */}
      <div className="bg-white/90 rounded-3xl border-3 border-amber-200 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Group-By Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold uppercase text-slate-500 flex items-center gap-1">
              <Layers className="w-4 h-4 text-violet-500" /> Group by:
            </span>
            <div className="inline-flex bg-amber-100/80 p-1 rounded-2xl border border-amber-200">
              <button
                type="button"
                onClick={() => {
                  soundFX.click();
                  setGroupBy('grade');
                }}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs sm:text-sm cursor-pointer transition-all ${
                  groupBy === 'grade'
                    ? 'bg-white text-slate-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                🎓 Grade
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFX.click();
                  setGroupBy('operation');
                }}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs sm:text-sm cursor-pointer transition-all ${
                  groupBy === 'operation'
                    ? 'bg-white text-slate-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ✖️ Operation
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tricks (11, butterfly, circles...)"
              className="w-full pl-10 pr-4 py-2 rounded-2xl bg-amber-50/50 border-2 border-amber-200 focus:border-violet-400 focus:bg-white focus:outline-none font-bold text-sm text-slate-700"
            />
          </div>
        </div>

        {/* Row 1: Grade Selector Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold uppercase text-slate-500 mr-1">Grade:</span>
          <button
            type="button"
            onClick={() => {
              soundFX.click();
              setSelectedGrade('all');
            }}
            className={`btn-3d px-3.5 py-1.5 rounded-xl font-bold text-xs sm:text-sm border-b-3 cursor-pointer ${
              selectedGrade === 'all'
                ? 'bg-slate-800 text-white border-slate-950'
                : 'bg-slate-50 text-slate-700 border-2 border-slate-200 hover:bg-amber-50'
            }`}
          >
            All Grades
          </button>
          {grades.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                soundFX.click();
                setSelectedGrade(g.id);
              }}
              className={`btn-3d px-3.5 py-1.5 rounded-xl font-bold text-xs sm:text-sm border-b-3 cursor-pointer ${
                selectedGrade === g.id
                  ? `bg-gradient-to-r ${g.color} text-white border-black/20 shadow-xs`
                  : 'bg-slate-50 text-slate-700 border-2 border-slate-200 hover:bg-amber-50'
              }`}
            >
              {g.emoji} {g.label}
            </button>
          ))}
        </div>

        {/* Row 2: Operation Selector Pills (Multiply, Add, Subtract, Divide) */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold uppercase text-slate-500 mr-1">Operation:</span>
          <button
            type="button"
            onClick={() => {
              soundFX.click();
              setSelectedOp('all');
            }}
            className={`btn-3d px-3.5 py-1.5 rounded-xl font-bold text-xs sm:text-sm border-b-3 cursor-pointer ${
              selectedOp === 'all'
                ? 'bg-slate-800 text-white border-slate-950'
                : 'bg-slate-50 text-slate-700 border-2 border-slate-200 hover:bg-amber-50'
            }`}
          >
            All Operations ({filteredMethods.length})
          </button>
          {operations.map((op) => {
            const count = allMethods.filter(
              (m) => m.operation === op.id && (selectedGrade === 'all' || m.gradeId === selectedGrade)
            ).length;
            return (
              <button
                key={op.id}
                type="button"
                onClick={() => {
                  soundFX.click();
                  setSelectedOp(op.id);
                }}
                className={`btn-3d px-4 py-1.5 rounded-xl font-bold text-xs sm:text-sm border-b-3 cursor-pointer ${
                  selectedOp === op.id
                    ? `bg-gradient-to-r ${op.color} text-white border-black/20 shadow-xs`
                    : 'bg-slate-50 text-slate-700 border-2 border-slate-200 hover:bg-amber-50'
                }`}
              >
                {op.emoji} {op.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped 3D Sections */}
      {groupedSections.length === 0 ? (
        <div className="bg-white rounded-3xl border-3 border-amber-200 p-10 text-center space-y-2">
          <div className="text-4xl">🦉</div>
          <div className="font-display font-bold text-xl text-slate-700">
            No matching math tricks found!
          </div>
          <p className="text-sm font-bold text-slate-500">
            Try choosing "All Grades" or "All Operations", or search for "circles", "11", or "butterfly".
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedSections.map((section) => (
            <section key={section.key} className="space-y-4">
              {/* Section Banner */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${section.color} text-white text-2xl flex items-center justify-center shadow-md tile-3d`}
                  >
                    {section.emoji}
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-800 leading-tight">
                      {section.title}
                    </h2>
                    <p className="text-xs sm:text-sm font-bold text-slate-500">{section.tagline}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-white border-2 border-amber-200 font-extrabold text-xs text-slate-600 shadow-xs">
                  {section.count} {section.count === 1 ? 'Trick' : 'Tricks'}
                </span>
              </div>

              {/* 3D Tilt Sub-Group Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {section.subGroups.map((sg) => (
                  <Card3D key={sg.key} intensity={5}>
                    <div className="bg-white rounded-3xl border-3 border-amber-200/80 shadow-md overflow-hidden flex flex-col h-full">
                      {/* Card Header */}
                      <div
                        className={`bg-gradient-to-r ${sg.color} px-5 py-3.5 text-white flex items-center justify-between gap-3`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center">
                            {sg.emoji}
                          </span>
                          <div>
                            <h3 className="font-display font-bold text-xl leading-none">
                              {sg.title}
                            </h3>
                            <span className="text-[11px] font-bold text-white/85">
                              {sg.methods.length} {sg.methods.length === 1 ? 'trick' : 'tricks'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Method List */}
                      <div className="p-4 space-y-2 flex-1">
                        {sg.methods.map((m) => {
                          const stars = progress.methodStars?.[m.id] || 0;
                          const dragDone = !!progress.dragCompleted?.[m.id];
                          const stepDone = !!progress.stepCompleted?.[m.id];
                          const opObj = opLookup[m.operation];

                          return (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => {
                                soundFX.click();
                                onOpenMethod(m);
                              }}
                              className="w-full text-left p-3 rounded-2xl bg-amber-50/70 hover:bg-amber-100/90 border-2 border-amber-200/70 hover:border-amber-400 transition-all flex items-center justify-between gap-3 group cursor-pointer"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-base shrink-0">{m.badge?.icon || '✨'}</span>
                                  <span
                                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border shrink-0 ${
                                      opObj?.badgeBg || 'bg-white text-slate-600 border-amber-200'
                                    }`}
                                  >
                                    {m.topic}
                                  </span>
                                  <span className="font-display font-bold text-sm sm:text-base text-slate-800 truncate group-hover:text-violet-700">
                                    {m.methodName}
                                  </span>
                                </div>
                                <div className="text-xs font-bold text-slate-500 mt-0.5 truncate pl-7">
                                  {m.gradeLabel} • {m.exampleCount} examples • {m.exerciseCount} practice problems
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                {(dragDone || stepDone) && (
                                  <CheckCircle2
                                    className="w-4 h-4 text-emerald-500"
                                    title="Interactive practice completed"
                                  />
                                )}
                                <div className="flex items-center">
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
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </Card3D>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
