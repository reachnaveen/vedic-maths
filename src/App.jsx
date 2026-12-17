import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Award, Map, Sparkles, X, Music } from 'lucide-react';
import ChapterMap from './components/ChapterMap';
import MethodStudio from './components/MethodStudio';
import AnimatedBackdrop from './components/AnimatedBackdrop';
import { loadProgress, saveProgress } from './utils/storage';
import { soundFX, musicPlayer, MUSIC_TRACKS } from './utils/sound';
import { voiceNarrator } from './utils/voice';

const TRACK_LIST = Object.values(MUSIC_TRACKS);

export default function App() {
  const [curriculum, setCurriculum] = useState(null);
  const [activeMethodData, setActiveMethodData] = useState(null);
  const [loadingMethod, setLoadingMethod] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(() => loadProgress());
  const [showBadges, setShowBadges] = useState(false);
  const [showMusicMenu, setShowMusicMenu] = useState(false);
  const [audioUnlocked, setAudioUnlocked] = useState(false);

  // Sync audio preferences & localStorage
  useEffect(() => {
    soundFX.enabled = progress.soundEnabled;
    musicPlayer.setTrack(progress.musicTrack || 'adventure');
    musicPlayer.setEnabled(!!progress.musicEnabled);
    voiceNarrator.setEnabled(progress.voiceEnabled !== false);
    saveProgress(progress);
  }, [progress]);

  // Unlock browser Web Audio cleanly on first user interaction
  useEffect(() => {
    const unlock = () => {
      musicPlayer.unlockAndSync();
      setAudioUnlocked(true);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  useEffect(() => {
    fetch('./data/curriculum.json')
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load curriculum (${res.status})`);
        return res.json();
      })
      .then((data) => setCurriculum(data))
      .catch((err) => setError(err.message));
  }, []);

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

  const handleStepComplete = (methodId) => {
    setProgress((prev) => ({
      ...prev,
      stepCompleted: { ...prev.stepCompleted, [methodId]: true }
    }));
  };

  const toggleVoice = () => {
    setProgress((prev) => {
      const next = prev.voiceEnabled === false ? true : false;
      voiceNarrator.setEnabled(next);
      if (next) soundFX.pop();
      return { ...prev, voiceEnabled: next };
    });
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

  const toggleMusic = () => {
    setAudioUnlocked(true);
    setProgress((prev) => {
      const next = !prev.musicEnabled;
      musicPlayer.setEnabled(next);
      if (next) soundFX.pop();
      return { ...prev, musicEnabled: next };
    });
  };

  const selectTrack = (trackId) => {
    setAudioUnlocked(true);
    soundFX.pop();
    setProgress((prev) => ({ ...prev, musicEnabled: true, musicTrack: trackId }));
    setShowMusicMenu(false);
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

  const currentTrack = MUSIC_TRACKS[progress.musicTrack] || MUSIC_TRACKS.adventure;

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Gentle Animated Floating Math World Backdrop */}
      <AnimatedBackdrop />

      {/* Sticky Playful Navbar */}
      <header className="sticky top-0 z-40 bg-[#FFFBF2]/92 backdrop-blur-md border-b-3 border-amber-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              soundFX.click();
              setActiveMethodData(null);
            }}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <motion.div
              whileHover={{ rotate: [0, -10, 10, 0], scale: 1.08 }}
              className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white font-display font-bold text-2xl flex items-center justify-center shadow-sm"
            >
              🦉
            </motion.div>
            <div className="text-left">
              <div className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-none">
                Speed Math Adventure
              </div>
              <div className="text-[11px] font-extrabold text-amber-700 hidden sm:block">
                Fast, Fun Math Tricks for Kids!
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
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
                <span className="hidden md:inline">Adventure Map</span>
              </button>
            )}

            {/* Music Player Pill + Animated Equalizer Bars */}
            <div className="relative">
              <div className="flex items-center rounded-xl overflow-hidden border-2 border-fuchsia-300 bg-fuchsia-50">
                <button
                  type="button"
                  onClick={toggleMusic}
                  aria-label={progress.musicEnabled ? 'Pause background music' : 'Play background music'}
                  className={`px-2.5 py-1.5 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer transition-colors ${
                    progress.musicEnabled
                      ? 'bg-gradient-to-r from-fuchsia-500 to-violet-500 text-white'
                      : 'bg-white text-slate-500 hover:bg-fuchsia-50'
                  }`}
                >
                  <Music className="w-4 h-4" />
                  {progress.musicEnabled ? (
                    <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
                      <motion.span
                        animate={{ height: ['35%', '100%', '45%'] }}
                        transition={{ duration: 0.55, repeat: Infinity }}
                        className="w-1 bg-amber-300 rounded-full"
                      />
                      <motion.span
                        animate={{ height: ['90%', '30%', '85%'] }}
                        transition={{ duration: 0.45, repeat: Infinity }}
                        className="w-1 bg-emerald-300 rounded-full"
                      />
                      <motion.span
                        animate={{ height: ['50%', '100%', '30%'] }}
                        transition={{ duration: 0.65, repeat: Infinity }}
                        className="w-1 bg-white rounded-full"
                      />
                    </span>
                  ) : (
                    <span className="hidden sm:inline">Music Off</span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.click();
                    setShowMusicMenu((v) => !v);
                  }}
                  title="Choose Music Track"
                  className="px-2 py-1.5 text-xs font-extrabold text-fuchsia-800 hover:bg-fuchsia-100 cursor-pointer"
                >
                  {currentTrack.emoji} ▾
                </button>
              </div>

              {/* Music Track Selector Popover */}
              <AnimatePresence>
                {showMusicMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-52 bg-white rounded-2xl border-3 border-fuchsia-200 shadow-xl p-2 z-50"
                  >
                    <div className="px-2.5 py-1 text-[11px] font-extrabold uppercase text-fuchsia-600">
                      🎵 Choose Music Theme
                    </div>
                    {TRACK_LIST.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => selectTrack(t.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-sm font-bold flex items-center justify-between cursor-pointer ${
                          progress.musicTrack === t.id && progress.musicEnabled
                            ? 'bg-fuchsia-100 text-fuchsia-900'
                            : 'hover:bg-amber-50 text-slate-700'
                        }`}
                      >
                        <span>
                          {t.emoji} {t.name}
                        </span>
                        {progress.musicTrack === t.id && progress.musicEnabled && (
                          <span className="text-xs text-fuchsia-600">●</span>
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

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
              title={progress.soundEnabled ? 'Sound FX ON' : 'Sound FX OFF'}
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

      {/* Gentle Tap-to-Start Music Toast (before first user gesture unlocks Web Audio) */}
      <AnimatePresence>
        {progress.musicEnabled && !audioUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-4 right-4 z-50"
          >
            <button
              type="button"
              onClick={() => {
                musicPlayer.unlockAndSync();
                setAudioUnlocked(true);
                soundFX.pop();
              }}
              className="btn-3d px-4 py-2.5 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white font-display font-bold text-sm border-b-4 border-violet-800 shadow-xl flex items-center gap-2 cursor-pointer animate-bounce"
            >
              <Music className="w-4 h-4" /> Tap to Play Music! 🎵
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 flex-1">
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
            voiceEnabled={progress.voiceEnabled !== false}
            onToggleVoice={toggleVoice}
            onBack={() => {
              voiceNarrator.stop();
              setActiveMethodData(null);
            }}
            onSelectMethod={openMethod}
            onDragSolved={handleDragSolved}
            onStepComplete={handleStepComplete}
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
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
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
          </motion.div>
        </div>
      )}
    </div>
  );
}
