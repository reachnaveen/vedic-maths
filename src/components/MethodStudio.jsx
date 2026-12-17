import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Sparkles,
  Hand,
  Trophy,
  FileJson,
  BookOpen,
  Star,
  CheckCircle2,
  ListChecks,
  Mic,
  MicOff,
  Box
} from 'lucide-react';
import PipMascot from './PipMascot';
import AnimatedStage from './stages/AnimatedStage';
import ToyBlockStage3D from './three/ToyBlockStage3D';
import DragWorkshop from './DragWorkshop';
import StepByStepPractice from './StepByStepPractice';
import TestYourselfPanel from './TestYourselfPanel';
import JsonViewerModal from './JsonViewerModal';
import { soundFX } from '../utils/sound';
import { voiceNarrator, getPersonaById } from '../utils/voice';

export default function MethodStudio({
  method,
  operationMeta,
  progress,
  voiceEnabled = true,
  defaultSpeed = 'normal',
  onToggleVoice,
  onOpenSettings,
  onBack,
  onSelectMethod,
  onDragSolved,
  onStepComplete,
  onTestComplete,
  prevMethod,
  nextMethod
}) {
  const [activeTab, setActiveTab] = useState('learn'); // 'learn' | 'drag' | 'step' | 'test'
  const [exampleIdx, setExampleIdx] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playSpeed, setPlaySpeed] = useState(defaultSpeed); // 'slow' | 'normal' | 'fast'
  const [enable3D, setEnable3D] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showJson, setShowJson] = useState(false);

  const activePersona = getPersonaById(progress?.voicePersona || 'pip');

  useEffect(() => {
    setPlaySpeed(defaultSpeed);
  }, [defaultSpeed]);

  const playSessionRef = useRef(0);
  const examples = method.examples || [];
  const currentExample = examples[exampleIdx] || examples[0];
  const maxSteps = (currentExample?.walkthrough?.length || 4) - 1;
  const speedMs = playSpeed === 'slow' ? 3200 : playSpeed === 'fast' ? 1400 : 2200;
  const currentCaption = currentExample?.walkthrough?.[stepIndex] || method.kidIntro;

  useEffect(() => {
    return voiceNarrator.subscribe(setIsSpeaking);
  }, []);

  useEffect(() => {
    voiceNarrator.stop();
    playSessionRef.current += 1;
    setActiveTab('learn');
    setExampleIdx(0);
    setStepIndex(0);
    setIsPlaying(false);
  }, [method.id]);

  useEffect(() => {
    voiceNarrator.stop();
    playSessionRef.current += 1;
    setStepIndex(0);
    setIsPlaying(false);
  }, [exampleIdx]);

  useEffect(() => {
    if (activeTab !== 'learn') {
      setIsPlaying(false);
      voiceNarrator.stop();
    }
  }, [activeTab]);

  // Stop speech cleanly on unmount
  useEffect(() => {
    return () => voiceNarrator.stop();
  }, []);

  // Voice-synced Auto-Play in Watch & Animate!
  useEffect(() => {
    if (activeTab !== 'learn' || !isPlaying) return;

    const sessionId = ++playSessionRef.current;
    let fallbackTimer = null;

    const advance = () => {
      if (playSessionRef.current !== sessionId) return;
      if (stepIndex >= maxSteps) {
        soundFX.playSuccessJingle();
        setIsPlaying(false);
        return;
      }
      soundFX.playStepJingle();
      fallbackTimer = setTimeout(() => {
        if (playSessionRef.current !== sessionId) return;
        setStepIndex((s) => Math.min(maxSteps, s + 1));
      }, 650);
    };

    if (voiceEnabled && voiceNarrator.supported) {
      voiceNarrator.speak(currentCaption, {
        speed: playSpeed,
        onEnd: advance
      });
    } else {
      fallbackTimer = setTimeout(() => {
        if (playSessionRef.current !== sessionId) return;
        if (stepIndex >= maxSteps) {
          soundFX.playSuccessJingle();
          setIsPlaying(false);
          return;
        }
        soundFX.playStepJingle();
        setStepIndex((s) => Math.min(maxSteps, s + 1));
      }, speedMs);
    }

    return () => {
      clearTimeout(fallbackTimer);
    };
  }, [isPlaying, stepIndex, maxSteps, speedMs, playSpeed, voiceEnabled, activeTab, currentCaption]);

  const speakStepNow = (text) => {
    if (voiceEnabled && voiceNarrator.supported) {
      voiceNarrator.speak(text, { speed: playSpeed });
    }
  };

  const earnedStars = progress.methodStars?.[method.id] || 0;
  const dragDone = !!progress.dragCompleted?.[method.id];
  const stepDone = !!progress.stepCompleted?.[method.id];

  const handleTogglePlay = () => {
    soundFX.click();
    if (isPlaying) {
      playSessionRef.current += 1;
      voiceNarrator.stop();
      setIsPlaying(false);
      return;
    }
    if (stepIndex >= maxSteps) {
      setStepIndex(0);
    }
    setIsPlaying(true);
  };

  const handleManualStep = (nextIdx) => {
    playSessionRef.current += 1;
    setIsPlaying(false);
    if (nextIdx >= maxSteps) {
      soundFX.playSuccessJingle();
    } else {
      soundFX.playStepJingle();
    }
    setStepIndex(nextIdx);
    const nextText = currentExample?.walkthrough?.[nextIdx] || method.kidIntro;
    speakStepNow(nextText);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            soundFX.click();
            voiceNarrator.stop();
            onBack();
          }}
          className="btn-3d px-4 py-2 rounded-2xl bg-white hover:bg-amber-50 border-2 border-amber-200 border-b-4 font-bold text-sm text-slate-700 flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> All Math Tricks
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundFX.click();
              setShowJson(true);
            }}
            className="btn-3d px-3.5 py-2 rounded-2xl bg-violet-50 hover:bg-violet-100 border-2 border-violet-200 border-b-4 font-bold text-xs sm:text-sm text-violet-800 flex items-center gap-1.5 cursor-pointer"
          >
            <FileJson className="w-4 h-4" /> View JSON
          </button>

          {prevMethod && (
            <button
              type="button"
              onClick={() => {
                soundFX.click();
                voiceNarrator.stop();
                onSelectMethod(prevMethod);
              }}
              className="btn-3d px-3.5 py-2 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 border-b-4 font-bold text-xs sm:text-sm text-slate-700 flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Prev
            </button>
          )}
          {nextMethod && (
            <button
              type="button"
              onClick={() => {
                soundFX.click();
                voiceNarrator.stop();
                onSelectMethod(nextMethod);
              }}
              className="btn-3d px-3.5 py-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-900 border-b-4 border-orange-600 font-bold text-xs sm:text-sm flex items-center gap-1 cursor-pointer"
            >
              Next Trick <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Method Hero Header */}
      <div className={`rounded-3xl bg-gradient-to-r ${operationMeta?.color || 'from-amber-400 to-orange-500'} p-6 sm:p-7 text-white shadow-lg relative overflow-hidden`}>
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
              <span className="px-3 py-1 rounded-full bg-white/25 backdrop-blur-xs">
                🎓 {method.gradeLabel}
              </span>
              <span className="px-3 py-1 rounded-full bg-black/15">
                {operationMeta?.emoji || '✨'} {method.operationLabel} • {method.topic}
              </span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-4xl drop-shadow-xs">
              {method.badge?.icon} {method.methodName}
            </h2>
            <p className="text-sm sm:text-base font-bold text-white/90">{method.subtitle}</p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-1 bg-white/20 backdrop-blur-xs px-3.5 py-2 rounded-2xl">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-6 h-6 ${
                    s <= earnedStars ? 'text-yellow-300 fill-yellow-300 drop-shadow' : 'text-white/40'
                  }`}
                />
              ))}
            </div>
            <div className="flex flex-wrap justify-end gap-1.5">
              {dragDone && (
                <span className="px-2.5 py-1 rounded-full bg-emerald-400 text-slate-900 font-extrabold text-xs flex items-center gap-1 shadow-xs">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Drag Done
                </span>
              )}
              {stepDone && (
                <span className="px-2.5 py-1 rounded-full bg-sky-300 text-slate-900 font-extrabold text-xs flex items-center gap-1 shadow-xs">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Step-by-Step Done
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Four Big Kid-Friendly Mode Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
        {[
          {
            id: 'learn',
            label: 'Watch & Animate',
            short: 'Animate',
            icon: Sparkles,
            activeCls: 'bg-gradient-to-r from-amber-400 to-orange-500 text-white border-orange-600'
          },
          {
            id: 'drag',
            label: 'Drag & Drop Play',
            short: 'Drag & Drop',
            icon: Hand,
            activeCls: 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white border-purple-700'
          },
          {
            id: 'step',
            label: 'Step-by-Step',
            short: 'Step-by-Step',
            icon: ListChecks,
            activeCls: 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white border-indigo-700'
          },
          {
            id: 'test',
            label: `Test Yourself (${method.testYourself?.length || 0})`,
            short: `Test (${method.testYourself?.length || 0})`,
            icon: Trophy,
            activeCls: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-teal-700'
          }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundFX.click();
                setActiveTab(tab.id);
              }}
              className={`btn-3d py-3.5 px-3 sm:px-4 rounded-2xl font-display font-bold text-sm sm:text-base border-b-4 flex items-center justify-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? `${tab.activeCls} shadow-md`
                  : 'bg-white hover:bg-amber-50 text-slate-700 border-2 border-slate-200 border-b-4'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.short}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: WATCH & ANIMATE (WITH VOICE NARRATION!) */}
      <AnimatePresence mode="wait">
        {activeTab === 'learn' && (
          <motion.div
            key="tab-learn"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-6"
          >
            {/* Example Switcher Pills */}
            {examples.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold uppercase text-slate-500 mr-1">
                  Worked Examples:
                </span>
                {examples.map((ex, idx) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => {
                      soundFX.click();
                      setExampleIdx(idx);
                    }}
                    className={`btn-3d px-4 py-2 rounded-xl font-display font-bold text-sm border-b-3 cursor-pointer ${
                      idx === exampleIdx
                        ? 'bg-sky-500 text-white border-sky-700 shadow-sm'
                        : 'bg-white text-slate-700 border-2 border-slate-200 hover:bg-sky-50'
                    }`}
                  >
                    Example {idx + 1}: {ex.problem}
                  </button>
                ))}
              </div>
            )}

            {/* Mascot Live Step Caption with Voice Replay */}
            <PipMascot
              mood={stepIndex === maxSteps ? 'cheering' : 'happy'}
              message={currentCaption}
              size="sm"
              speaking={isSpeaking}
              onSpeakClick={() =>
                voiceNarrator.speak(currentCaption, { speed: playSpeed, force: true })
              }
            />

            {/* Animated Interactive Stage */}
            <div className="math-board-grid rounded-3xl border-4 border-amber-200 p-4 sm:p-7 shadow-inner min-h-[300px] flex flex-col justify-between relative overflow-hidden">
              {/* Smooth Cinema Auto-Play Progress Bar */}
              {isPlaying && !voiceEnabled && (
                <motion.div
                  key={`bar-${exampleIdx}-${stepIndex}-${playSpeed}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: speedMs / 1000, ease: 'linear' }}
                  style={{ transformOrigin: '0% 50%' }}
                  className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-fuchsia-500 to-emerald-400"
                />
              )}
              {isPlaying && voiceEnabled && (
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-sky-400 via-violet-500 to-fuchsia-400"
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold uppercase text-slate-400 mb-2">
                <span>🎬 Interactive 3D Stage</span>
                <div className="flex flex-wrap items-center gap-2">
                  {/* 3D Perspective Stage Toggle */}
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.click();
                      setEnable3D((v) => !v);
                    }}
                    className={`px-3 py-1 rounded-full font-extrabold text-xs flex items-center gap-1 cursor-pointer transition-all border ${
                      enable3D
                        ? 'bg-violet-500 text-white border-violet-600 shadow-xs'
                        : 'bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>{enable3D ? '3D ON' : '3D OFF'}</span>
                  </button>
                  {/* Voice Narration Toggle + Quick Switch to Settings */}
                  <div className="inline-flex items-center rounded-full overflow-hidden border border-sky-300">
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.click();
                        onToggleVoice?.();
                      }}
                      aria-label={voiceEnabled ? 'Turn off voice narration' : 'Turn on voice narration'}
                      className={`px-3 py-1 font-extrabold text-xs flex items-center gap-1.5 cursor-pointer transition-all ${
                        voiceEnabled
                          ? 'bg-sky-500 text-white'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {voiceEnabled ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                      <span>{voiceEnabled ? `${activePersona.emoji} Voice ON` : 'Voice OFF'}</span>
                    </button>
                    {onOpenSettings && (
                      <button
                        type="button"
                        onClick={() => {
                          soundFX.click();
                          onOpenSettings();
                        }}
                        title="Change Voice in Settings"
                        className="px-2 py-1 bg-sky-50 hover:bg-sky-100 text-sky-700 font-extrabold text-xs cursor-pointer"
                      >
                        ⚙️
                      </button>
                    )}
                  </div>

                  {/* Speed Pills */}
                  <div className="inline-flex items-center bg-slate-100 rounded-full p-0.5 border border-slate-200">
                    {[
                      { id: 'slow', label: '🐢' },
                      { id: 'normal', label: '🐇' },
                      { id: 'fast', label: '🚀' }
                    ].map((sp) => (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => {
                          soundFX.click();
                          setPlaySpeed(sp.id);
                        }}
                        title={`Playback speed: ${sp.id}`}
                        className={`px-2 py-0.5 rounded-full text-xs cursor-pointer transition-all ${
                          playSpeed === sp.id ? 'bg-white shadow-xs scale-105' : 'opacity-70 hover:opacity-100'
                        }`}
                      >
                        {sp.label}
                      </button>
                    ))}
                  </div>

                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800">
                    Step {stepIndex + 1} of {maxSteps + 1}
                  </span>
                </div>
              </div>

              <div className="my-auto">
                {enable3D && (
                  <ToyBlockStage3D
                    visualEngine={method.visualEngine}
                    visual={currentExample?.visual}
                    stepIndex={stepIndex}
                    problem={currentExample?.problem}
                    answer={currentExample?.answer}
                    maxSteps={maxSteps}
                  />
                )}
                <AnimatedStage
                  visualEngine={method.visualEngine}
                  visual={currentExample?.visual}
                  stepIndex={stepIndex}
                  enable3D={enable3D}
                />
              </div>

              {/* Playback Controls */}
              <div className="mt-6 pt-4 border-t-2 border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleManualStep(Math.max(0, stepIndex - 1))}
                    disabled={stepIndex === 0}
                    className="btn-3d p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 border-b-3 border-slate-300 cursor-pointer"
                    title="Previous Step"
                  >
                    <SkipBack className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="btn-3d px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-display font-bold text-base border-b-4 border-orange-700 shadow flex items-center gap-2 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    {isPlaying ? 'Pause' : stepIndex >= maxSteps ? 'Replay Magic' : voiceEnabled ? 'Auto-Play with Voice' : 'Auto-Play Steps'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleManualStep(Math.min(maxSteps, stepIndex + 1))}
                    disabled={stepIndex >= maxSteps}
                    className="btn-3d px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 disabled:opacity-40 text-white font-display font-bold text-base border-b-4 border-sky-700 flex items-center gap-1.5 cursor-pointer"
                  >
                    Next Step <SkipForward className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {Array.from({ length: maxSteps + 1 }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleManualStep(idx)}
                      aria-label={`Go to step ${idx + 1}`}
                      className={`h-3 rounded-full transition-all cursor-pointer ${
                        idx === stepIndex
                          ? 'w-8 bg-amber-500'
                          : idx < stepIndex
                            ? 'w-3 bg-emerald-400'
                            : 'w-3 bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Method Step-by-Step Cheat Sheet Cards */}
            <div className="bg-white rounded-3xl border-3 border-amber-200 p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-amber-600" />
                <h3 className="font-display font-bold text-xl text-slate-800">
                  How the Trick Works (Step by Step)
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {method.steps.map((st) => (
                  <div
                    key={st.stepNumber}
                    className="p-4 rounded-2xl bg-amber-50/70 border-2 border-amber-200 flex gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-white font-display font-bold text-lg flex items-center justify-center shrink-0 shadow-xs">
                      {st.stepNumber}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-slate-800">
                        {st.title}
                      </h4>
                      <p className="text-sm font-semibold text-slate-600 mt-0.5 leading-snug">
                        {st.description}
                      </p>
                      {st.tip && (
                        <p className="mt-1.5 text-xs font-extrabold text-violet-700 bg-violet-50 inline-block px-2.5 py-1 rounded-lg">
                          💡 {st.tip}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Actions into Drag Workshop & Step-by-Step */}
              <div className="mt-5 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.click();
                    setActiveTab('drag');
                  }}
                  className="btn-3d px-5 py-2.5 rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-display font-bold text-base border-b-4 border-purple-700 shadow flex items-center gap-2 cursor-pointer"
                >
                  <Hand className="w-5 h-5" /> Drag &amp; Drop Play
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.click();
                    setActiveTab('step');
                  }}
                  className="btn-3d px-5 py-2.5 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-display font-bold text-base border-b-4 border-indigo-700 shadow flex items-center gap-2 cursor-pointer"
                >
                  <ListChecks className="w-5 h-5" /> Practice Step-by-Step
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: DRAG & DROP PLAY */}
        {activeTab === 'drag' && (
          <motion.div
            key="tab-drag"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-4"
          >
            {examples.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold uppercase text-slate-500 mr-1">
                  Pick a Puzzle:
                </span>
                {examples.map((ex, idx) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => {
                      soundFX.click();
                      setExampleIdx(idx);
                    }}
                    className={`btn-3d px-4 py-2 rounded-xl font-display font-bold text-sm border-b-3 cursor-pointer ${
                      idx === exampleIdx
                        ? 'bg-violet-500 text-white border-violet-700 shadow-sm'
                        : 'bg-white text-slate-700 border-2 border-slate-200 hover:bg-violet-50'
                    }`}
                  >
                    Puzzle {idx + 1}: {ex.problem}
                  </button>
                ))}
              </div>
            )}

            <DragWorkshop
              method={method}
              example={currentExample}
              onSolved={onDragSolved}
            />
          </motion.div>
        )}

        {/* TAB 3: STEP-BY-STEP PRACTICE */}
        {activeTab === 'step' && (
          <motion.div
            key="tab-step"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <StepByStepPractice
              method={method}
              voiceEnabled={voiceEnabled}
              onComplete={onStepComplete}
            />
          </motion.div>
        )}

        {/* TAB 4: TEST YOURSELF */}
        {activeTab === 'test' && (
          <motion.div
            key="tab-test"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <TestYourselfPanel method={method} onComplete={onTestComplete} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* JSON Inspector Modal */}
      {showJson && <JsonViewerModal method={method} onClose={() => setShowJson(false)} />}
    </div>
  );
}
