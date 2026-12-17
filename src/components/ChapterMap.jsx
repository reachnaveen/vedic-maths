import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, Play, Sparkles, CheckCircle2, BookOpen } from 'lucide-react';
import PipMascot from './PipMascot';
import { soundFX } from '../utils/sound';

export default function ChapterMap({ curriculum, progress, onOpenMethod }) {
  const [selectedWorld, setSelectedWorld] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const totalStarsPossible = curriculum.totalMethods * 3;
  const totalStarsEarned = Object.values(progress.methodStars || {}).reduce((a, b) => a + b, 0);
  const completedMethods = Object.values(progress.methodStars || {}).filter((s) => s > 0).length;
  const progressPct = Math.round((completedMethods / Math.max(1, curriculum.totalMethods)) * 100);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return curriculum.chapters
      .filter((ch) => selectedWorld === 'all' || ch.worldId === selectedWorld)
      .map((ch) => {
        if (!q) return ch;
        const chapterMatch =
          ch.chapterTitle.toLowerCase().includes(q) ||
          ch.summary.toLowerCase().includes(q) ||
          `chapter ${ch.chapterNumber}`.includes(q);
        const matchingMethods = ch.methods.filter(
          (m) =>
            m.methodName.toLowerCase().includes(q) ||
            m.subtitle.toLowerCase().includes(q) ||
            m.methodNumber.toLowerCase().includes(q)
        );
        if (chapterMatch) return ch;
        if (matchingMethods.length > 0) return { ...ch, methods: matchingMethods };
        return null;
      })
      .filter(Boolean);
  }, [curriculum.chapters, selectedWorld, searchQuery]);

  // Find continue method
  const continueMethod = useMemo(() => {
    for (const ch of curriculum.chapters) {
      for (const m of ch.methods) {
        if (m.id === progress.lastMethodId) return m;
      }
    }
    return curriculum.chapters[0]?.methods[0];
  }, [curriculum.chapters, progress.lastMethodId]);

  return (
    <div className="space-y-7 pb-14">
      {/* Playful Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-amber-300 via-yellow-200 to-orange-200 border-4 border-amber-400 p-6 sm:p-8 shadow-lg relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 text-amber-900 font-extrabold text-xs uppercase tracking-wider shadow-xs">
              <BookOpen className="w-3.5 h-3.5" />
              Based on Bill Handley’s Speed Math for Kids • {curriculum.totalChapters} Chapters • {curriculum.totalMethods} Tricks
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 leading-tight">
              Become a Human <span className="whitespace-nowrap">Calculator! ⚡</span>
            </h1>

            <PipMascot
              mood="happy"
              size="md"
              message="Hi! I’m Pip the Math Owl! Pick any chapter below to watch animated tricks, play Drag & Drop puzzles, and beat the calculator in Test Yourself!"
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
                  Start / Continue: {continueMethod.methodName.slice(0, 28)}
                  {continueMethod.methodName.length > 28 ? '…' : ''}
                </button>
              )}
            </div>
          </div>

          {/* Adventure Progress Card */}
          <div className="bg-white/95 backdrop-blur-xs rounded-3xl border-3 border-amber-300 p-5 w-full lg:w-72 shadow-md space-y-3 shrink-0">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-lg text-slate-800">Your Quest</span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-extrabold text-xs">
                {progressPct}%
              </span>
            </div>

            <div className="w-full h-4 bg-amber-100 rounded-full overflow-hidden border border-amber-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(4, progressPct)}%` }}
                className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1 text-center">
              <div className="p-2.5 rounded-2xl bg-amber-50 border border-amber-200">
                <div className="font-display font-bold text-2xl text-amber-600">
                  ⭐ {totalStarsEarned}
                </div>
                <div className="text-[11px] font-extrabold text-slate-500">
                  of {totalStarsPossible} Stars
                </div>
              </div>
              <div className="p-2.5 rounded-2xl bg-violet-50 border border-violet-200">
                <div className="font-display font-bold text-2xl text-violet-600">
                  🎯 {completedMethods}
                </div>
                <div className="text-[11px] font-extrabold text-slate-500">
                  of {curriculum.totalMethods} Tricks
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* World Filter Pills + Search */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <h2 className="font-display font-bold text-2xl text-slate-800 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-500" />
            Choose Your Math World
          </h2>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tricks (11, butterfly, 9s...)"
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border-2 border-amber-200 focus:border-violet-400 focus:outline-none font-bold text-sm text-slate-700 shadow-xs"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              soundFX.click();
              setSelectedWorld('all');
            }}
            className={`btn-3d px-4 py-2 rounded-2xl font-bold text-xs sm:text-sm border-b-3 cursor-pointer ${
              selectedWorld === 'all'
                ? 'bg-slate-800 text-white border-slate-950'
                : 'bg-white text-slate-700 border-2 border-slate-200 hover:bg-amber-50'
            }`}
          >
            🗺️ All Worlds ({curriculum.totalChapters})
          </button>

          {curriculum.worlds.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => {
                soundFX.click();
                setSelectedWorld(w.id);
              }}
              className={`btn-3d px-4 py-2 rounded-2xl font-bold text-xs sm:text-sm border-b-3 cursor-pointer ${
                selectedWorld === w.id
                  ? `bg-gradient-to-r ${w.accent} text-white border-black/20 shadow-sm`
                  : 'bg-white text-slate-700 border-2 border-slate-200 hover:bg-amber-50'
              }`}
            >
              {w.emoji} {w.name.replace(/^World \d+:\s*/, '')}
            </button>
          ))}
        </div>
      </div>

      {/* Chapters Grid */}
      {filteredChapters.length === 0 ? (
        <div className="bg-white rounded-3xl border-3 border-amber-200 p-10 text-center space-y-2">
          <div className="text-4xl">🦉</div>
          <div className="font-display font-bold text-xl text-slate-700">
            No matching math tricks found!
          </div>
          <p className="text-sm font-bold text-slate-500">
            Try searching for "circles", "11", "butterfly", "division", or clear the filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredChapters.map((ch, idx) => (
            <motion.div
              key={ch.chapterId}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(idx * 0.03, 0.25) }}
              className="bg-white rounded-3xl border-3 border-amber-200/80 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col"
            >
              {/* Chapter Header Band */}
              <div className={`bg-gradient-to-r ${ch.color} px-5 py-4 text-white flex items-center justify-between gap-3`}>
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-white/85">
                    {typeof ch.chapterNumber === 'number'
                      ? `Chapter ${ch.chapterNumber}`
                      : 'Bonus Appendices'}
                  </div>
                  <h3 className="font-display font-bold text-xl leading-snug">
                    {ch.chapterTitle}
                  </h3>
                </div>
                <span className="text-3xl bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0">
                  {ch.emoji}
                </span>
              </div>

              {/* Chapter Summary & Method Buttons */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-sm font-bold text-slate-600">{ch.summary}</p>

                <div className="space-y-2">
                  {ch.methods.map((m) => {
                    const stars = progress.methodStars?.[m.id] || 0;
                    const dragDone = !!progress.dragCompleted?.[m.id];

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
                            <span className="text-base">{m.badge?.icon || '✨'}</span>
                            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-white text-slate-600 border border-amber-200">
                              {m.methodNumber}
                            </span>
                            <span className="font-display font-bold text-sm sm:text-base text-slate-800 truncate group-hover:text-violet-700">
                              {m.methodName}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-slate-500 mt-0.5 truncate pl-7">
                            {m.exampleCount} examples • {m.exerciseCount} Test Yourself
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {dragDone && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" title="Drag workshop completed" />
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
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
