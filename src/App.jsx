import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Award, Map, Sparkles, X, Settings, Palette, LogOut } from 'lucide-react';
import GradeOperationMap from './components/GradeOperationMap';
import MethodStudio from './components/MethodStudio';
import SettingsPage from './components/SettingsPage';
import AnimatedBackdrop from './components/AnimatedBackdrop';
import GoogleSignInModal, { GoogleGLogo } from './components/GoogleSignInModal';
import {
  loadProgress,
  saveProgress,
  mergeProgress,
  getDefaultProgress
} from './utils/storage';
import {
  loadSavedGoogleUser,
  saveGoogleUser,
  clearGoogleUser
} from './utils/googleAuth';
import { soundFX } from './utils/sound';
import { voiceNarrator, getPersonaById } from './utils/voice';
import { BUDDY_AVATARS, getBuddyById, toFriendlyTitle } from './utils/formatTitle';
import { BACKGROUND_THEMES, getThemeById } from './utils/themes';

export default function App() {
  const [curriculum, setCurriculum] = useState(null);
  const [activeMethodData, setActiveMethodData] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [loadingMethod, setLoadingMethod] = useState(false);
  const [error, setError] = useState(null);
  const [googleUser, setGoogleUser] = useState(() => loadSavedGoogleUser());
  const [progress, setProgress] = useState(() => loadProgress(loadSavedGoogleUser()?.sub));
  const [showBadges, setShowBadges] = useState(false);
  const [showBuddyPicker, setShowBuddyPicker] = useState(false);
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  useEffect(() => {
    soundFX.setConfig({
      soundEnabled: progress.soundEnabled !== false,
      jinglesEnabled: progress.jinglesEnabled !== false,
      jingleStyle: progress.jingleStyle || 'adventure'
    });
    voiceNarrator.setEnabled(progress.voiceEnabled !== false);
    voiceNarrator.setPersona(progress.voicePersona || 'pip');
    saveProgress(progress, googleUser?.sub);
  }, [progress, googleUser]);

  useEffect(() => {
    const baseUrl = import.meta.env.BASE_URL || './';
    fetch(`${baseUrl}data/curriculum.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load curriculum (${res.status})`);
        return res.json();
      })
      .then((data) => setCurriculum(data))
      .catch((err) => setError(err.message));
  }, []);

  const allMethodsFlat = useMemo(() => curriculum?.methods || [], [curriculum]);
  const opMap = useMemo(
    () => Object.fromEntries((curriculum?.operations || []).map((o) => [o.id, o])),
    [curriculum]
  );

  const openMethod = async (methodMeta) => {
    voiceNarrator.stop();
    setShowSettings(false);
    setShowBuddyPicker(false);
    setLoadingMethod(true);
    setError(null);
    try {
      const baseUrl = import.meta.env.BASE_URL || './';
      const res = await fetch(`${baseUrl}${methodMeta.jsonPath}`);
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

  const updateSettings = (patch) => {
    setProgress((prev) => ({ ...prev, ...patch }));
  };

  const handleGoogleSignInSuccess = (user) => {
    saveGoogleUser(user);
    const existingUserProgress = loadProgress(user.sub);
    const merged = mergeProgress(existingUserProgress, progress);
    saveProgress(merged, user.sub);
    setGoogleUser(user);
    setProgress(merged);
    setShowGoogleModal(false);
    setShowAccountMenu(false);
  };

  const handleGoogleSignOut = () => {
    soundFX.click();
    clearGoogleUser();
    setGoogleUser(null);
    setProgress(loadProgress(null));
    setShowAccountMenu(false);
  };

  const resetQuestProgress = () => {
    const def = getDefaultProgress();
    setProgress((prev) => ({
      ...def,
      soundEnabled: prev.soundEnabled,
      jinglesEnabled: prev.jinglesEnabled,
      jingleStyle: prev.jingleStyle,
      voiceEnabled: prev.voiceEnabled,
      voicePersona: prev.voicePersona,
      buddyAvatar: prev.buddyAvatar,
      bgTheme: prev.bgTheme,
      customBgTop: prev.customBgTop,
      customBgBottom: prev.customBgBottom,
      defaultSpeed: prev.defaultSpeed
    }));
  };

  const toggleSoundAll = () => {
    setProgress((prev) => {
      const currentlyOn = prev.soundEnabled !== false || prev.jinglesEnabled !== false;
      const next = !currentlyOn;
      soundFX.setConfig({ soundEnabled: next, jinglesEnabled: next });
      if (next) soundFX.playStepJingle(prev.jingleStyle);
      return { ...prev, soundEnabled: next, jinglesEnabled: next };
    });
  };

  const toggleVoice = () => {
    setProgress((prev) => {
      const next = prev.voiceEnabled === false ? true : false;
      voiceNarrator.setEnabled(next);
      if (next) soundFX.pop();
      return { ...prev, voiceEnabled: next };
    });
  };

  const totalStars = Object.values(progress.methodStars || {}).reduce((a, b) => a + b, 0);
  const unlockedBadges = allMethodsFlat.filter(
    (m) => (progress.methodStars?.[m.id] || 0) >= 2 || progress.dragCompleted?.[m.id]
  );

  const activeIdx = activeMethodData
    ? allMethodsFlat.findIndex((m) => m.id === activeMethodData.id)
    : -1;
  const activeOp = activeMethodData ? opMap[activeMethodData.operation] : null;
  const prevMethod = activeIdx > 0 ? allMethodsFlat[activeIdx - 1] : null;
  const nextMethod =
    activeIdx >= 0 && activeIdx + 1 < allMethodsFlat.length ? allMethodsFlat[activeIdx + 1] : null;

  const activePersona = getPersonaById(progress.voicePersona || 'pip');
  const activeBuddy = getBuddyById(progress.buddyAvatar || 'owl');
  const activeTheme = getThemeById(progress.bgTheme || 'meadow');
  const audioOn = progress.soundEnabled !== false || progress.jinglesEnabled !== false;

  return (
    <div className="min-h-screen flex flex-col relative">
      <AnimatedBackdrop
        themeId={progress.bgTheme || 'meadow'}
        customBgTop={progress.customBgTop}
        customBgBottom={progress.customBgBottom}
      />

      {/* Bright Playful Toyland Navbar */}
      <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b-4 border-sky-200 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-17 flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              soundFX.click();
              voiceNarrator.stop();
              setShowSettings(false);
              setActiveMethodData(null);
            }}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <motion.div
              whileHover={{ rotate: [0, -12, 12, 0], scale: 1.1 }}
              className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${activeBuddy.bg} text-white font-display font-bold text-2xl flex items-center justify-center shadow-md border-2 border-white`}
            >
              {activeBuddy.emoji}
            </motion.div>
            <div className="text-left">
              <div className="font-display font-bold text-lg sm:text-2xl text-slate-900 leading-none">
                Speed Math <span className="text-violet-600">Adventure</span>
              </div>
              <div className="text-[11px] font-extrabold text-sky-600 hidden sm:block">
                3D Toyland Math Tricks for Kids!
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {(activeMethodData || showSettings) && (
              <button
                type="button"
                onClick={() => {
                  soundFX.click();
                  voiceNarrator.stop();
                  setShowSettings(false);
                  setActiveMethodData(null);
                }}
                className="btn-3d px-3 py-2 rounded-full bg-sky-100 hover:bg-sky-200 border-b-3 border-sky-300 font-display font-bold text-xs sm:text-sm text-sky-900 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Map className="w-4 h-4 text-sky-600 shrink-0" />
                <span className="hidden lg:inline">Adventure Map</span>
                <span className="hidden md:inline lg:hidden">Map</span>
              </button>
            )}

            {/* Quick Background World Theme Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  soundFX.pop();
                  setShowBuddyPicker(false);
                  setShowAccountMenu(false);
                  setShowThemePicker((v) => !v);
                }}
                title="Customize Background World"
                className="btn-3d px-2.5 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 border-2 border-amber-300 font-extrabold text-xs sm:text-sm text-amber-900 flex items-center gap-1 cursor-pointer"
              >
                <Palette className="w-4 h-4 text-amber-600" />
                <span className="text-sm">{activeTheme.emoji}</span>
                <span className="hidden lg:inline">Theme</span>
              </button>

              <AnimatePresence>
                {showThemePicker && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.92 }}
                    className="absolute right-0 mt-2 w-64 bg-white rounded-3xl border-3 border-amber-300 shadow-xl p-3 z-50 space-y-2"
                  >
                    <div className="text-xs font-extrabold uppercase text-amber-700 px-1">
                      🎨 Pick Your Background!
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {BACKGROUND_THEMES.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            soundFX.playStepJingle();
                            updateSettings({ bgTheme: t.id });
                            if (t.id === 'custom') {
                              setShowThemePicker(false);
                              setShowSettings(true);
                            } else {
                              setShowThemePicker(false);
                            }
                          }}
                          className={`p-2 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                            activeTheme.id === t.id
                              ? 'border-violet-500 bg-violet-50 scale-[1.02] shadow-xs'
                              : 'border-slate-200 bg-slate-50 hover:bg-amber-50'
                          }`}
                        >
                          <div
                            className={`h-8 rounded-xl mb-1 flex items-center justify-center text-lg bg-gradient-to-r ${t.swatch}`}
                          >
                            {t.emoji}
                          </div>
                          <div className="text-[11px] font-extrabold text-slate-800 truncate">
                            {t.name}
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Buddy Avatar Sticker Picker */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  soundFX.pop();
                  setShowThemePicker(false);
                  setShowAccountMenu(false);
                  setShowBuddyPicker((v) => !v);
                }}
                title="Pick your Buddy Sticker!"
                className="btn-3d px-2.5 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-300 font-extrabold text-xs sm:text-sm text-emerald-900 flex items-center gap-1 cursor-pointer"
              >
                <span className="text-base">{activeBuddy.emoji}</span>
                <span className="hidden md:inline">{activeBuddy.name}</span>
              </button>

              <AnimatePresence>
                {showBuddyPicker && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.92 }}
                    className="absolute right-0 mt-2 w-60 bg-white rounded-3xl border-3 border-emerald-300 shadow-xl p-3 z-50"
                  >
                    <div className="text-xs font-extrabold uppercase text-emerald-700 px-1 mb-2">
                      🐾 Pick Your Math Buddy!
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {BUDDY_AVATARS.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => {
                            soundFX.playStepJingle();
                            updateSettings({ buddyAvatar: b.id });
                            setShowBuddyPicker(false);
                          }}
                          className={`p-2 rounded-2xl border-2 text-center cursor-pointer transition-all ${
                            activeBuddy.id === b.id
                              ? 'bg-emerald-100 border-emerald-400 scale-105 shadow-xs'
                              : 'bg-slate-50 border-slate-200 hover:bg-amber-50'
                          }`}
                        >
                          <div className="text-2xl">{b.emoji}</div>
                          <div className="text-[11px] font-extrabold text-slate-700">{b.name}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => {
                soundFX.click();
                voiceNarrator.stop();
                setShowBuddyPicker(false);
                setShowSettings((s) => !s);
              }}
              className={`btn-3d px-3 py-1.5 rounded-full border-2 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer transition-colors ${
                showSettings
                  ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white border-violet-600 shadow-xs'
                  : 'bg-violet-50 hover:bg-violet-100 border-violet-200 text-violet-900'
              }`}
              title="Voice & Sound Settings"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
              <span className="text-sm">{activePersona.emoji}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.click();
                setShowBadges(true);
              }}
              className="btn-3d px-3 py-1.5 rounded-full bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 font-extrabold text-xs sm:text-sm text-amber-900 flex items-center gap-1.5 cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-600" />
              <span>⭐ {totalStars}</span>
            </button>

            <button
              type="button"
              onClick={toggleSoundAll}
              aria-label={audioOn ? 'Mute jingles and sound effects' : 'Enable jingles and sound effects'}
              className="btn-3d p-2 rounded-full bg-white hover:bg-amber-50 border-2 border-amber-200 text-slate-700 cursor-pointer"
              title={audioOn ? 'Step & Victory Jingles ON' : 'Sound Muted'}
            >
              {audioOn ? (
                <Volume2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
            </button>

            {/* Google Sign-In / Profile Pill */}
            {googleUser ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.pop();
                    setShowThemePicker(false);
                    setShowBuddyPicker(false);
                    setShowAccountMenu((v) => !v);
                  }}
                  title={`Signed in as ${googleUser.name}`}
                  className="btn-3d pl-1.5 pr-3 py-1 rounded-full bg-white hover:bg-sky-50 border-2 border-sky-300 font-extrabold text-xs sm:text-sm text-slate-800 flex items-center gap-1.5 cursor-pointer"
                >
                  {googleUser.picture ? (
                    <img
                      src={googleUser.picture}
                      alt={googleUser.givenName}
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full border border-sky-200 object-cover"
                    />
                  ) : (
                    <span className="w-7 h-7 rounded-full bg-sky-500 text-white font-display font-bold text-xs flex items-center justify-center">
                      {(googleUser.givenName || 'G')[0].toUpperCase()}
                    </span>
                  )}
                  <span className="hidden md:inline max-w-[90px] truncate">
                    {googleUser.givenName}
                  </span>
                </button>

                <AnimatePresence>
                  {showAccountMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.92 }}
                      className="absolute right-0 mt-2 w-64 bg-white rounded-3xl border-3 border-sky-200 shadow-xl p-4 z-50 space-y-3"
                    >
                      <div className="flex items-center gap-3">
                        {googleUser.picture ? (
                          <img
                            src={googleUser.picture}
                            alt={googleUser.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-full border-2 border-sky-200 object-cover"
                          />
                        ) : (
                          <span className="w-10 h-10 rounded-full bg-sky-500 text-white font-display font-bold flex items-center justify-center">
                            {(googleUser.givenName || 'G')[0].toUpperCase()}
                          </span>
                        )}
                        <div className="min-w-0">
                          <div className="font-display font-bold text-sm text-slate-900 truncate">
                            {googleUser.name}
                          </div>
                          {googleUser.email && (
                            <div className="text-[11px] font-bold text-slate-500 truncate">
                              {googleUser.email}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-2.5 py-1.5">
                        ⭐ Progress saved for {googleUser.givenName} in this browser
                      </div>

                      <button
                        type="button"
                        onClick={handleGoogleSignOut}
                        className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" /> Sign Out (Switch to Guest)
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  soundFX.click();
                  setShowThemePicker(false);
                  setShowBuddyPicker(false);
                  setShowGoogleModal(true);
                }}
                title="Sign in with Google"
                className="btn-3d px-3 py-1.5 rounded-full bg-white hover:bg-sky-50 border-2 border-sky-300 font-extrabold text-xs sm:text-sm text-slate-700 flex items-center gap-1.5 cursor-pointer shadow-xs whitespace-nowrap shrink-0"
              >
                <GoogleGLogo className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">Sign in</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 flex-1">
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-100 border-2 border-rose-300 text-rose-800 font-bold text-sm">
            ⚠️ Oops! {error}
          </div>
        )}

        {showSettings ? (
          <SettingsPage
            progress={progress}
            googleUser={googleUser}
            onOpenGoogleSignIn={() => setShowGoogleModal(true)}
            onGoogleSignOut={handleGoogleSignOut}
            onUpdate={updateSettings}
            onResetProgress={resetQuestProgress}
            onBack={() => setShowSettings(false)}
          />
        ) : !curriculum ? (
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
              Opening 3D Toy Theater...
            </div>
          </div>
        ) : activeMethodData ? (
          <MethodStudio
            method={activeMethodData}
            operationMeta={activeOp}
            progress={progress}
            voiceEnabled={progress.voiceEnabled !== false}
            defaultSpeed={progress.defaultSpeed || 'normal'}
            onToggleVoice={toggleVoice}
            onOpenSettings={() => {
              voiceNarrator.stop();
              setShowSettings(true);
            }}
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
          <GradeOperationMap
            curriculum={curriculum}
            progress={progress}
            buddy={activeBuddy}
            googleUser={googleUser}
            themeId={progress.bgTheme || 'meadow'}
            customBgTop={progress.customBgTop}
            customBgBottom={progress.customBgBottom}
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
                  🏆 {activeBuddy.name}’s Sticker &amp; Trophy Book
                </h3>
                <p className="text-xs font-bold text-amber-800">
                  Unlocked {unlockedBadges.length} of {allMethodsFlat.length} Trick Stickers • ⭐ {totalStars} Stars Earned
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
                      {m.badge?.name || toFriendlyTitle(m.methodName)}
                    </div>
                    <div className="text-[11px] font-bold text-slate-500 mt-0.5">
                      {m.gradeLabel} • {m.operationLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
      {/* Google Sign-In Modal */}
      <AnimatePresence>
        {showGoogleModal && (
          <GoogleSignInModal
            onSuccess={handleGoogleSignInSuccess}
            onClose={() => setShowGoogleModal(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
