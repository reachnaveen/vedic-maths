import React, { useState, useEffect, useMemo } from 'react';
import { Volume2, VolumeX, Award, Map, Sparkles, X } from 'lucide-react';
import ChapterMap from './components/ChapterMap';
import MethodStudio from './components/MethodStudio';
import { loadProgress, saveProgress } from './utils/storage';
import { soundFX } from './utils/sound';

export default function App() {
  const [curriculum, setCurriculum] = useState(null);
  const [activeMethodData, setActiveMethodData] = useState(null);
  const [loadingMethod, setLoadingMethod] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(() => loadProgress());
  const [showBadges, setShowBadges] = useState(false);

  useEffect(() => {
    soundFX.enabled = progress.soundEnabled;
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    fetch('./data/curriculum.json')
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load curriculum (${res.status})`);
        return res.json();
      })
      .then((data) => setCurriculum(data))
      .catch((err) => setError(err.message));
  }, []);

  // Flat list of all methods for Prev/Next navigation
  const allMethodsFlat = useMemo(() => {
    if (!curriculum) return [];
    const list = [];
    for (const ch of curriculum.chapters) {
      for (const m of ch.methods) {
        list.push({ ...m, chapter: ch });
      }
    }
    return list;
  }, [curriculum]);

  const openMethod = async (methodMeta) => {
    setLoadingMethod(true);
    setError(null);
    try {
      const res = await fetch(`./${methodMeta.jsonPath}`);
      if (!res.ok) throw new Error(`Failed to load ${methodMeta.jsonPath}`);
      const data = await res.json();
      setActiveMethodData(data);
      setProgress((prev) => ({ ...prev, lastMethodId: data.id }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingMethod(false);
    }
  };

  const handleDragSolved = (methodId) => {
    setProgress((prev) => ({
      ...prev,
      dragCompleted: { ...prev.dragCompleted, [methodId]: true }
    }));
  };

  const handleTestComplete = (methodId, stars, totalSec) => {
    setProgress((prev) => {
      const prevStars = prev.methodStars?.[methodId] || 0;
      const prevBest = prev.bestTimes?.[methodId];
      return {
        ...prev,
        methodStars: {
          ...prev.methodStars,
          [methodId]: Math.max(prevStars, stars)
        },
        bestTimes: {
          ...prev.bestTimes,
          [methodId]: prevBest ? Math.min(prevBest, totalSec) : totalSec
        }
      };
    });
  };

  const toggleSound = () => {
    setProgress((prev) => {
      const next = !prev.soundEnabled;
      soundFX.enabled = next;
      if (next) soundFX.pop();
      return { ...prev, soundEnabled: next };
    });
  };

  const totalStars = Object.values(progress.methodStars || {}).reduce((a, b) => a + b, 0);
  const unlockedBadges = allMethodsFlat.filter(
    (m) => (progress.methodStars?.[m.id] || 0) >= 2 || progress.dragCompleted?.[m.id]
  );

  const activeIdx = activeMethodData
    ? allMethodsFlat.findIndex((m) => m.id === activeMethodData.id)
    : -1;
  const activeChapter = activeIdx >= 0 ? allMethodsFlat[activeIdx].chapter : null;
  const prevMethod = activeIdx > 0 ? allMethodsFlat[activeIdx - 1] : null;
  const nextMethod =
    activeIdx >= 0 && activeIdx + 1 < allMethodsFlat.length ? allMethodsFlat[activeIdx + 1] : null;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Playful Navbar */}
      <header className="sticky top-0 z-40 bg-[#FFFBF2]/92 backdrop-blur-md border-b-3 border-amber-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              soundFX.click();
              setActiveMethodData(null);
            }}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white font-display font-bold text-2xl flex items-center justify-center shadow-sm group-hover:rotate-6 transition-transform">
              🦉
            </div>
            <div className="text-left">
              <div className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-none">
                Speed Math Adventure
              </div>
              <div className="text-[11px] font-extrabold text-amber-700 hidden sm:block">
                Fast, Fun Math Tricks for Kids!
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {activeMethodData && (
              <button
                type="button"
                onClick={() => {
                  soundFX.click();
                  setActiveMethodData(null);
                }}
                className="px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 border-2 border-amber-200 font-bold text-xs sm:text-sm text-slate-700 flex items-center gap-1.5 cursor-pointer"
              >
                <Map className="w-4 h-4 text-amber-600" />
                <span className="hidden sm:inline">Adventure Map</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                soundFX.click();
                setShowBadges(true);
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 font-extrabold text-xs sm:text-sm text-amber-900 flex items-center gap-1.5 cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-600" />
              <span>⭐ {totalStars}</span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={progress.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="p-2 rounded-xl bg-white hover:bg-amber-50 border-2 border-amber-200 text-slate-700 cursor-pointer"
              title={progress.soundEnabled ? 'Sound ON' : 'Sound OFF'}
            >
              {progress.soundEnabled ? (
                <Volume2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 flex-1">
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-100 border-2 border-rose-300 text-rose-800 font-bold text-sm">
            ⚠️ Oops! {error}
          </div>
        )}

        {!curriculum ? (
          <div className="py-24 text-center space-y-3">
            <div className="text-5xl animate-bounce">🦉</div>
            <div className="font-display font-bold text-2xl text-slate-700">
              Loading your Speed Math Adventure...
            </div>
          </div>
        ) : loadingMethod ? (
          <div className="py-24 text-center space-y-3">
            <Sparkles className="w-10 h-10 text-amber-500 mx-auto animate-spin" />
            <div className="font-display font-bold text-xl text-slate-700">
              Opening trick studio...
            </div>
          </div>
        ) : activeMethodData ? (
          <MethodStudio
            method={activeMethodData}
            chapter={activeChapter}
            progress={progress}
            onBack={() => setActiveMethodData(null)}
            onSelectMethod={openMethod}
            onDragSolved={handleDragSolved}
            onTestComplete={handleTestComplete}
            prevMethod={prevMethod}
            nextMethod={nextMethod}
          />
        ) : (
          <ChapterMap
            curriculum={curriculum}
            progress={progress}
            onOpenMethod={openMethod}
          />
        )}
      </main>

      {/* Trophy Case / Badges Modal */}
      {showBadges && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowBadges(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl border-4 border-amber-300 max-w-2xl w-full max-h-[82vh] flex flex-col shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 bg-amber-50 border-b-2 border-amber-200 flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-2xl text-slate-800">
                  🏆 Your Speed Math Trophy Case
                </h3>
                <p className="text-xs font-bold text-amber-800">
                  Unlocked {unlockedBadges.length} of {allMethodsFlat.length} Trick Badges • ⭐ {totalStars} Stars Earned
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowBadges(false)}
                className="p-2 rounded-xl bg-white hover:bg-amber-100 border border-amber-200 cursor-pointer"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="p-5 overflow-auto grid grid-cols-2 sm:grid-cols-3 gap-3">
              {allMethodsFlat.map((m) => {
                const earned =
                  (progress.methodStars?.[m.id] || 0) >= 2 || !!progress.dragCompleted?.[m.id];
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setShowBadges(false);
                      openMethod(m);
                    }}
                    className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                      earned
                        ? 'bg-gradient-to-br from-amber-50 to-yellow-100 border-amber-300 shadow-xs'
                        : 'bg-slate-50 border-slate-200 opacity-55 hover:opacity-85'
                    }`}
                  >
                    <div className="text-3xl mb-1">{earned ? m.badge?.icon || '🏅' : '🔒'}</div>
                    <div className="font-display font-bold text-sm text-slate-800 leading-tight">
                      {m.badge?.name || m.methodName}
                    </div>
                    <div className="text-[11px] font-bold text-slate-500 mt-0.5">
                      Method {m.methodNumber}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
