import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Sparkles,
  ListChecks,
  HelpCircle
} from 'lucide-react';
import PipMascot from './PipMascot';
import TrophyStar3D from './three/TrophyStar3D';
import { buildGuidedSteps } from '../utils/stepBuilder';
import { soundFX } from '../utils/sound';
import { voiceNarrator } from '../utils/voice';

function norm(s) {
  return String(s || '')
    .trim()
    .toLowerCase()
    .replace(/,/g, '')
    .replace(/\s+/g, ' ');
}

export default function StepByStepPractice({ method, voiceEnabled, onComplete }) {
  const questions = method.testYourself || [];
  const [qIndex, setQIndex] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [inputVal, setInputVal] = useState('');
  const [completedSteps, setCompletedSteps] = useState([]); // [{ id, title, value }]
  const [showHint, setShowHint] = useState(false);
  const [wrongShake, setWrongShake] = useState(false);
  const [questionDone, setQuestionDone] = useState(false);
  const [allDone, setAllDone] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);
  const [pipMood, setPipMood] = useState('happy');
  const [pipMsg, setPipMsg] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const inputRef = useRef(null);

  const currentQ = questions[qIndex];
  const guided = useMemo(
    () => (currentQ ? buildGuidedSteps(method, currentQ) : { type: 'generic', steps: [] }),
    [method, currentQ]
  );

  const currentStep = guided.steps[stepIdx];

  useEffect(() => {
    return voiceNarrator.subscribe(setIsSpeaking);
  }, []);

  useEffect(() => {
    setQIndex(0);
    setStepIdx(0);
    setInputVal('');
    setCompletedSteps([]);
    setShowHint(false);
    setQuestionDone(false);
    setAllDone(false);
    setSolvedCount(0);
  }, [method.id]);

  useEffect(() => {
    if (currentStep && !questionDone && !allDone) {
      setPipMood('happy');
      setPipMsg(currentStep.prompt);
      inputRef.current?.focus();
    }
  }, [qIndex, stepIdx, currentStep, questionDone, allDone]);

  const handleCheckStep = (e) => {
    if (e) e.preventDefault();
    if (!inputVal.trim() || !currentStep || questionDone) return;

    const userNorm = norm(inputVal);
    const isRight = currentStep.accepted.includes(userNorm);

    if (isRight) {
      const nextCompleted = [
        ...completedSteps,
        { id: currentStep.id, title: currentStep.title, value: currentStep.displayAnswer }
      ];
      setCompletedSteps(nextCompleted);
      setInputVal('');
      setShowHint(false);

      if (stepIdx + 1 < guided.steps.length) {
        soundFX.snap();
        setPipMood('excited');
        setStepIdx((s) => s + 1);
      } else {
        soundFX.celebrate();
        setQuestionDone(true);
        setSolvedCount((c) => c + 1);
        setPipMood('cheering');
        setPipMsg(`Woohoo! You solved ${currentQ.question} = ${currentQ.answer} step by step! 🎉`);
        confetti({ particleCount: 65, spread: 60, origin: { y: 0.65 } });
      }
    } else {
      soundFX.wrong();
      setWrongShake(true);
      setPipMood('oops');
      setPipMsg(`Not quite "${inputVal.trim()}" — try again! Hint: ${currentStep.hint}`);
      setShowHint(true);
      setTimeout(() => setWrongShake(false), 450);
    }
  };

  const handleRevealStep = () => {
    if (!currentStep || questionDone) return;
    soundFX.pop();
    setInputVal(currentStep.displayAnswer);
    inputRef.current?.focus();
  };

  const handleNextQuestion = () => {
    soundFX.click();
    voiceNarrator.stop();
    if (qIndex + 1 < questions.length) {
      setQIndex((i) => i + 1);
      setStepIdx(0);
      setInputVal('');
      setCompletedSteps([]);
      setShowHint(false);
      setQuestionDone(false);
    } else {
      setAllDone(true);
      soundFX.celebrate();
      confetti({ particleCount: 95, spread: 80, origin: { y: 0.6 } });
      onComplete?.(method.id);
    }
  };

  const handleRestartAll = () => {
    soundFX.click();
    setQIndex(0);
    setStepIdx(0);
    setInputVal('');
    setCompletedSteps([]);
    setShowHint(false);
    setQuestionDone(false);
    setAllDone(false);
    setSolvedCount(0);
  };

  const appendKey = (k) => {
    if (questionDone) return;
    soundFX.click();
    if (k === 'BACK') setInputVal((v) => v.slice(0, -1));
    else setInputVal((v) => v + k);
    inputRef.current?.focus();
  };

  if (!currentQ) return null;

  if (allDone) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-sky-50 via-white to-emerald-50 rounded-3xl border-4 border-sky-300 p-8 text-center shadow-lg space-y-4"
      >
        <TrophyStar3D className="w-28 h-28" />
        <h3 className="font-display font-bold text-3xl text-slate-800">
          Step-by-Step Master!
        </h3>
        <p className="text-base font-bold text-slate-600 max-w-md mx-auto">
          You walked through all {solvedCount} problems one step at a time! Now try{' '}
          <span className="text-emerald-700">Test Yourself</span> to earn 3 Stars!
        </p>
        <button
          type="button"
          onClick={handleRestartAll}
          className="btn-3d px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-display font-bold text-lg border-b-4 border-indigo-700 shadow-md inline-flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" /> Practice Step-by-Step Again
        </button>
      </motion.div>
    );
  }

  // Live visual state for Reference Circles problems
  const isRefCircles = guided.type === 'reference-circles' && guided.meta;
  const doneMap = Object.fromEntries(completedSteps.map((c) => [c.id, c.value]));

  return (
    <div className="space-y-5">
      {/* Top Question Selector Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full bg-sky-100 text-sky-800 font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5">
            <ListChecks className="w-4 h-4" /> Guided Step-by-Step
          </span>
          <span className="text-sm font-extrabold text-slate-600">
            Problem {qIndex + 1} of {questions.length}
          </span>
        </div>

        {/* Quick problem switcher pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {questions.map((qItem, idx) => (
            <button
              key={qItem.id}
              type="button"
              onClick={() => {
                soundFX.click();
                setQIndex(idx);
                setStepIdx(0);
                setInputVal('');
                setCompletedSteps([]);
                setShowHint(false);
                setQuestionDone(false);
              }}
              className={`w-8 h-8 rounded-xl font-display font-bold text-xs cursor-pointer transition-all ${
                idx === qIndex
                  ? 'bg-sky-500 text-white shadow scale-105'
                  : 'bg-white border-2 border-slate-200 text-slate-600 hover:bg-sky-50'
              }`}
              title={qItem.question}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Pip Prompt + Speak Button */}
      <PipMascot
        mood={pipMood}
        message={pipMsg}
        size="sm"
        speaking={isSpeaking}
        onSpeakClick={() =>
          voiceNarrator.speak(pipMsg, { force: true })
        }
      />

      {/* Interactive Step-by-Step Workspace */}
      <div className="math-board-grid rounded-3xl border-4 border-sky-200 p-5 sm:p-7 shadow-inner space-y-6">
        {/* Problem Title + Step Dots */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-extrabold uppercase text-sky-600">Solve Step by Step</div>
            <div className="font-display font-bold text-3xl sm:text-4xl text-slate-800">
              {currentQ.question}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {guided.steps.map((st, idx) => (
              <div
                key={st.id}
                className={`h-3 rounded-full transition-all ${
                  idx < completedSteps.length
                    ? 'w-5 bg-emerald-400'
                    : idx === stepIdx && !questionDone
                      ? 'w-8 bg-sky-500'
                      : 'w-3 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Live Growing Visual Mini-Board for Reference Circles! */}
        {isRefCircles && (
          <div className="bg-white/90 rounded-2xl border-2 border-violet-200 p-4 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-extrabold uppercase text-violet-500">Ref</span>
              <div className="w-12 h-12 rounded-full bg-violet-500 text-white font-display font-bold text-lg flex items-center justify-center shadow">
                {guided.meta.ref}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex flex-col items-center">
                <span className="font-display font-bold text-3xl text-slate-800">{guided.meta.a}</span>
                <span
                  className={`mt-1 w-11 h-11 rounded-full font-display font-bold text-base flex items-center justify-center border-2 ${
                    doneMap.diffA
                      ? 'bg-rose-500 text-white border-rose-200 shadow'
                      : stepIdx === 0
                        ? 'bg-amber-100 text-amber-700 border-dashed border-amber-400 animate-pulse'
                        : 'bg-slate-100 text-slate-400 border-dashed border-slate-300'
                  }`}
                >
                  {doneMap.diffA || '?'}
                </span>
              </div>

              <span className="font-display font-bold text-2xl text-slate-400">×</span>

              <div className="flex flex-col items-center">
                <span className="font-display font-bold text-3xl text-slate-800">{guided.meta.b}</span>
                <span
                  className={`mt-1 w-11 h-11 rounded-full font-display font-bold text-base flex items-center justify-center border-2 ${
                    doneMap.diffB
                      ? 'bg-rose-500 text-white border-rose-200 shadow'
                      : stepIdx === 1
                        ? 'bg-amber-100 text-amber-700 border-dashed border-amber-400 animate-pulse'
                        : 'bg-slate-100 text-slate-400 border-dashed border-slate-300'
                  }`}
                >
                  {doneMap.diffB || '?'}
                </span>
              </div>
            </div>

            {doneMap.cross && (
              <div className="px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300 font-display font-bold text-sm text-amber-900">
                Cross: {doneMap.cross}
              </div>
            )}
            {doneMap.subtotal && (
              <div className="px-3 py-1.5 rounded-xl bg-violet-100 border border-violet-300 font-display font-bold text-sm text-violet-900">
                × {guided.meta.ref} = {Number(doneMap.subtotal).toLocaleString()}
              </div>
            )}
            {doneMap.circleProd && (
              <div className="px-3 py-1.5 rounded-xl bg-emerald-100 border border-emerald-300 font-display font-bold text-sm text-emerald-900">
                Circles: {doneMap.circleProd}
              </div>
            )}
          </div>
        )}

        {/* Completed Steps Trail */}
        {completedSteps.length > 0 && (
          <div className="space-y-2">
            {completedSteps.map((cs, i) => (
              <motion.div
                key={cs.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                className="px-4 py-2.5 rounded-2xl bg-emerald-50 border-2 border-emerald-200 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="font-bold text-sm text-slate-700">
                    Step {i + 1} — {cs.title}
                  </span>
                </div>
                <span className="px-3 py-0.5 rounded-xl bg-emerald-500 text-white font-display font-bold text-base">
                  {cs.value}
                </span>
              </motion.div>
            ))}
          </div>
        )}

        {/* Active Micro-Step Input Box */}
        <AnimatePresence mode="wait">
          {!questionDone && currentStep ? (
            <motion.div
              key={`${qIndex}-${stepIdx}`}
              initial={{ opacity: 0, y: 12 }}
              animate={wrongShake ? { x: [0, -8, 8, -6, 6, 0], opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="bg-white rounded-2xl border-3 border-sky-300 p-5 shadow-md space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-sky-500 text-white font-extrabold text-xs">
                  Step {stepIdx + 1} of {guided.steps.length}: {currentStep.title}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.click();
                      setShowHint((h) => !h);
                    }}
                    className="text-xs font-extrabold text-amber-700 hover:text-amber-800 flex items-center gap-1 cursor-pointer"
                  >
                    <Lightbulb className="w-4 h-4" /> Hint
                  </button>
                  <button
                    type="button"
                    onClick={handleRevealStep}
                    className="text-xs font-extrabold text-violet-600 hover:text-violet-800 flex items-center gap-1 cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4" /> Fill for Me
                  </button>
                </div>
              </div>

              <p className="font-display font-bold text-xl sm:text-2xl text-slate-800">
                {currentStep.prompt}
              </p>

              {showHint && (
                <div className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 font-bold text-sm">
                  💡 {currentStep.hint}
                </div>
              )}

              <form onSubmit={handleCheckStep} className="flex flex-col sm:flex-row gap-3">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Enter this step..."
                  aria-label={currentStep.title}
                  className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 border-3 border-slate-300 focus:border-sky-500 focus:bg-white focus:outline-none font-display font-bold text-2xl text-center text-slate-800"
                />
                <button
                  type="submit"
                  className="btn-3d px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-display font-bold text-lg border-b-4 border-indigo-700 shadow-md cursor-pointer"
                >
                  Check Step
                </button>
              </form>

              {/* Compact Keypad */}
              <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '+', '.', '/', ' r', 'BACK'].map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => appendKey(k)}
                    className="btn-3d min-w-[38px] px-2.5 py-1.5 rounded-xl bg-slate-50 hover:bg-sky-50 border-2 border-slate-200 border-b-3 font-display font-bold text-sm text-slate-700 cursor-pointer"
                  >
                    {k === 'BACK' ? '⌫' : k === ' r' ? 'r' : k}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="done-banner"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-5 rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-500 to-sky-500 text-white flex flex-wrap items-center justify-between gap-4 shadow-lg"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-8 h-8 text-amber-200 shrink-0" />
                <div>
                  <div className="font-display font-bold text-2xl">
                    {currentQ.question} = {currentQ.answer} 🎉
                  </div>
                  <div className="text-sm font-bold text-emerald-50">
                    Every single step nailed! Ready for the next one?
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleNextQuestion}
                className="btn-3d px-6 py-3 rounded-2xl bg-white text-teal-700 font-display font-bold text-lg border-b-4 border-teal-200 shadow flex items-center gap-2 cursor-pointer"
              >
                {qIndex + 1 < questions.length ? 'Next Problem' : 'Finish Set'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
