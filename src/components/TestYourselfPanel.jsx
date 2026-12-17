import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Zap,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Trophy,
  RotateCcw,
  ArrowRight,
  Timer,
  Star,
  Bot
} from 'lucide-react';
import PipMascot from './PipMascot';
import { soundFX, musicPlayer } from '../utils/sound';

function normalizeAns(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/,/g, '')
    .replace(/\s+/g, ' ');
}

export default function TestYourselfPanel({ method, onComplete }) {
  const questions = method.testYourself || [];
  const [mode, setMode] = useState('practice'); // 'practice' | 'race'
  const [qIndex, setQIndex] = useState(0);
  const [inputVal, setInputVal] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null); // { isCorrect, expected, steps }
  const [results, setResults] = useState([]); // [{ question, userAnswer, correct, elapsed }]
  const [finished, setFinished] = useState(false);
  const [streak, setStreak] = useState(0);
  const [streakPopup, setStreakPopup] = useState(null);

  // Switch automatically to Turbo Race music when racing Calc-Bot!
  useEffect(() => {
    const prevTrack = musicPlayer.trackId;
    if (mode === 'race' && musicPlayer.enabled) {
      musicPlayer.setTrack('arcade');
    }
    return () => {
      if (mode === 'race' && prevTrack !== 'arcade') {
        musicPlayer.setTrack(prevTrack);
      }
    };
  }, [mode]);

  // Beat-the-Calculator Timer State
  const [elapsedMs, setElapsedMs] = useState(0);
  const [totalElapsedMs, setTotalElapsedMs] = useState(0);
  const timerRef = useRef(null);
  const inputRef = useRef(null);

  const currentQ = questions[qIndex];
  const targetSec = currentQ?.targetSeconds || 10;

  useEffect(() => {
    setQIndex(0);
    setInputVal('');
    setShowHint(false);
    setFeedback(null);
    setResults([]);
    setFinished(false);
    setElapsedMs(0);
    setTotalElapsedMs(0);
  }, [method.id, mode]);

  useEffect(() => {
    if (finished || feedback) {
      clearInterval(timerRef.current);
      return;
    }
    const start = Date.now() - elapsedMs;
    timerRef.current = setInterval(() => {
      setElapsedMs(Date.now() - start);
    }, 100);
    return () => clearInterval(timerRef.current);
  }, [qIndex, finished, feedback, mode]);

  useEffect(() => {
    if (!finished && !feedback) {
      inputRef.current?.focus();
    }
  }, [qIndex, finished, feedback]);

  const checkAnswer = (e) => {
    if (e) e.preventDefault();
    if (!inputVal.trim() || feedback) return;

    const normUser = normalizeAns(inputVal);
    const accepted = (currentQ.acceptedAnswers || [currentQ.answer]).map(normalizeAns);
    const isCorrect = accepted.includes(normUser);

    const qSec = Number((elapsedMs / 1000).toFixed(1));
    setTotalElapsedMs((prev) => prev + elapsedMs);

    if (isCorrect) {
      soundFX.snap();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setStreakPopup({
        id: Date.now(),
        text: nextStreak >= 2 ? `🔥 ${nextStreak}x STREAK! +10` : '✨ AWESOME!'
      });
      setTimeout(() => setStreakPopup(null), 1100);
    } else {
      soundFX.wrong();
      setStreak(0);
    }

    const record = {
      id: currentQ.id,
      question: currentQ.question,
      userAnswer: inputVal.trim(),
      correctAnswer: currentQ.answer,
      isCorrect,
      elapsedSec: qSec,
      beatBot: isCorrect && qSec <= targetSec,
      steps: currentQ.solutionSteps || []
    };

    setResults((prev) => [...prev, record]);
    setFeedback(record);
  };

  const handleNext = () => {
    soundFX.click();
    if (qIndex + 1 < questions.length) {
      setQIndex((i) => i + 1);
      setInputVal('');
      setShowHint(false);
      setFeedback(null);
      setElapsedMs(0);
    } else {
      const correctCount = results.filter((r) => r.isCorrect).length;
      const ratio = questions.length > 0 ? correctCount / questions.length : 0;
      const stars = ratio >= 0.9 ? 3 : ratio >= 0.65 ? 2 : ratio > 0 ? 1 : 0;
      const totalSec = Number((totalElapsedMs / 1000).toFixed(1));
      setFinished(true);
      if (stars >= 2) {
        soundFX.celebrate();
        confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
      }
      onComplete?.(method.id, stars, totalSec);
    }
  };

  const restartQuiz = () => {
    soundFX.click();
    setQIndex(0);
    setInputVal('');
    setShowHint(false);
    setFeedback(null);
    setResults([]);
    setFinished(false);
    setElapsedMs(0);
    setTotalElapsedMs(0);
  };

  const appendKey = (ch) => {
    if (feedback) return;
    soundFX.click();
    if (ch === 'BACK') {
      setInputVal((v) => v.slice(0, -1));
    } else if (ch === 'CLR') {
      setInputVal('');
    } else {
      setInputVal((v) => v + ch);
    }
    inputRef.current?.focus();
  };

  // Summary Screen
  if (finished) {
    const correctCount = results.filter((r) => r.isCorrect).length;
    const beatCount = results.filter((r) => r.beatBot).length;
    const ratio = questions.length > 0 ? correctCount / questions.length : 0;
    const stars = ratio >= 0.9 ? 3 : ratio >= 0.65 ? 2 : ratio > 0 ? 1 : 0;
    const totalSec = (totalElapsedMs / 1000).toFixed(1);

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-5"
      >
        <div className="bg-gradient-to-br from-amber-50 via-white to-violet-50 rounded-3xl border-4 border-amber-300 p-6 sm:p-8 text-center shadow-lg">
          <div className="flex justify-center gap-2 mb-3">
            {[1, 2, 3].map((s) => (
              <motion.div
                key={s}
                initial={{ scale: 0, rotate: -25 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: s * 0.14, type: 'spring', bounce: 0.6 }}
              >
                <Star
                  className={`w-12 h-12 sm:w-14 sm:h-14 ${
                    s <= stars
                      ? 'text-amber-400 fill-amber-400 drop-shadow'
                      : 'text-slate-200 fill-slate-100'
                  }`}
                />
              </motion.div>
            ))}
          </div>

          <h3 className="font-display font-bold text-3xl text-slate-800">
            {stars === 3
              ? 'Speed Math Superstar! 🏆'
              : stars === 2
                ? 'Awesome Work! 🌟'
                : 'Great Practice — Try Again for 3 Stars! 💪'}
          </h3>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-emerald-100 text-emerald-800 font-extrabold text-sm">
              Score: {correctCount} / {questions.length}
            </div>
            <div className="px-4 py-2 rounded-2xl bg-sky-100 text-sky-800 font-extrabold text-sm">
              Total Time: {totalSec}s
            </div>
            {mode === 'race' && (
              <div className="px-4 py-2 rounded-2xl bg-violet-100 text-violet-800 font-extrabold text-sm">
                ⚡ Beat Calc-Bot: {beatCount} / {questions.length}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={restartQuiz}
              className="btn-3d px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-display font-bold text-lg border-b-4 border-violet-700 shadow-md flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" /> Practice Again
            </button>
            <button
              type="button"
              onClick={() => setMode(mode === 'practice' ? 'race' : 'practice')}
              className="btn-3d px-6 py-3 rounded-2xl bg-amber-400 text-slate-900 font-display font-bold text-lg border-b-4 border-amber-600 shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Zap className="w-5 h-5" />
              {mode === 'practice' ? 'Try Beat the Calculator!' : 'Switch to Practice Mode'}
            </button>
          </div>
        </div>

        {/* Detailed Question Review */}
        <div className="bg-white rounded-3xl border-3 border-slate-200 p-5 space-y-2.5">
          <h4 className="font-display font-bold text-lg text-slate-700 mb-2">
            📋 Test Yourself Review
          </h4>
          {results.map((r, i) => (
            <div
              key={i}
              className={`p-3.5 rounded-2xl border-2 flex flex-wrap items-center justify-between gap-2 ${
                r.isCorrect ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {r.isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                )}
                <span className="font-display font-bold text-lg text-slate-800">{r.question}</span>
                <span className="text-sm font-bold text-slate-600">
                  → Your answer: <b>{r.userAnswer}</b>
                  {!r.isCorrect && (
                    <span className="text-emerald-700 ml-2">(Correct: {r.correctAnswer})</span>
                  )}
                </span>
              </div>
              <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-white text-slate-600 border border-slate-200">
                {r.elapsedSec}s {r.beatBot ? '⚡ Beat Bot!' : ''}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  const botPct = Math.min(100, (elapsedMs / (targetSec * 1000)) * 100);
  const currentMood = feedback ? (feedback.isCorrect ? 'cheering' : 'oops') : mode === 'race' ? 'excited' : 'happy';
  const currentMessage = feedback
    ? feedback.isCorrect
      ? feedback.beatBot && mode === 'race'
        ? `WHOA! You solved it in ${(elapsedMs / 1000).toFixed(1)}s and BEAT Calc-Bot (${targetSec}s)! ⚡`
        : `Spot on! ${currentQ.question} = ${currentQ.answer}! 🎉`
      : `Good try! The exact answer is ${currentQ.answer}. Check the trick steps below!`
    : mode === 'race'
      ? `Beat Calc-Bot 3000 before its bar hits ${targetSec}s! Ready... GO!`
      : `Question ${qIndex + 1} of ${questions.length} from the book’s Test Yourself section!`;

  return (
    <div className="space-y-5">
      {/* Mode Toggle + Progress */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex bg-amber-100/80 p-1.5 rounded-2xl border-2 border-amber-200">
          <button
            type="button"
            onClick={() => {
              soundFX.click();
              setMode('practice');
            }}
            className={`px-4 py-2 rounded-xl font-bold text-sm transition-all cursor-pointer ${
              mode === 'practice'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            📝 Practice Mode
          </button>
          <button
            type="button"
            onClick={() => {
              soundFX.click();
              setMode('race');
            }}
            className={`px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-1.5 transition-all cursor-pointer ${
              mode === 'race'
                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            <Zap className="w-4 h-4" /> Beat the Calculator
          </button>
        </div>

        <div className="flex items-center gap-2 text-sm font-extrabold text-slate-600">
          <span>
            Problem {qIndex + 1} / {questions.length}
          </span>
          <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 flex items-center gap-1">
            <Timer className="w-4 h-4" /> {(elapsedMs / 1000).toFixed(1)}s
          </span>
        </div>
      </div>

      {/* Beat the Calculator Live Bot Progress Bar */}
      {mode === 'race' && (
        <div className="bg-slate-900 text-white rounded-2xl p-3.5 border-2 border-amber-400 shadow-md">
          <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
            <span className="flex items-center gap-1.5 text-amber-300">
              <Bot className="w-4 h-4" /> Calc-Bot 3000 Typing...
            </span>
            <span>Target: {targetSec}s</span>
          </div>
          <div className="w-full h-3.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-100 rounded-full ${
                botPct > 85 ? 'bg-rose-500' : botPct > 55 ? 'bg-amber-400' : 'bg-emerald-400'
              }`}
              style={{ width: `${botPct}%` }}
            />
          </div>
        </div>
      )}

      <PipMascot mood={currentMood} message={currentMessage} size="sm" />

      {/* Main Question Card */}
      <div className="math-board-grid rounded-3xl border-4 border-sky-200 p-6 sm:p-8 text-center shadow-inner relative overflow-hidden">
        <AnimatePresence>
          {streakPopup && (
            <motion.div
              key={streakPopup.id}
              initial={{ opacity: 0, y: 12, scale: 0.6 }}
              animate={{ opacity: 1, y: -22, scale: 1.15 }}
              exit={{ opacity: 0, y: -48 }}
              className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 z-30 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-white font-display font-bold text-lg shadow-lg"
            >
              {streakPopup.text}
            </motion.div>
          )}
        </AnimatePresence>
        <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600 mb-2">
          Test Yourself • Problem #{qIndex + 1}
        </div>
        <motion.div
          key={currentQ.id}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="font-display font-bold text-3xl sm:text-5xl text-slate-800 mb-6"
        >
          {currentQ.question}
        </motion.div>

        <form onSubmit={checkAnswer} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            disabled={!!feedback}
            placeholder="Type your answer..."
            aria-label="Your answer"
            className="flex-1 px-5 py-3.5 rounded-2xl bg-white border-3 border-slate-300 focus:border-violet-500 focus:outline-none font-display font-bold text-2xl text-center text-slate-800 shadow-sm"
          />
          {!feedback ? (
            <button
              type="submit"
              className="btn-3d px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-display font-bold text-xl border-b-4 border-teal-700 shadow-md cursor-pointer"
            >
              Check!
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="btn-3d px-6 py-3.5 rounded-2xl bg-gradient-to-r from-violet-500 to-indigo-600 text-white font-display font-bold text-xl border-b-4 border-indigo-800 shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {qIndex + 1 < questions.length ? 'Next' : 'Finish'}
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </form>

        {/* Kid-Friendly Touch Keypad */}
        {!feedback && (
          <div className="mt-5 flex flex-wrap justify-center gap-1.5 max-w-md mx-auto">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', '/', ' r', '-', 'BACK'].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => appendKey(k)}
                className="btn-3d min-w-[42px] px-3 py-2 rounded-xl bg-white hover:bg-amber-50 border-2 border-slate-200 border-b-3 font-display font-bold text-base text-slate-700 cursor-pointer"
              >
                {k === 'BACK' ? '⌫' : k === ' r' ? 'r' : k}
              </button>
            ))}
          </div>
        )}

        {/* Hint Button */}
        {!feedback && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => {
                soundFX.click();
                setShowHint((h) => !h);
              }}
              className="text-sm font-extrabold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Lightbulb className="w-4 h-4" />
              {showHint ? 'Hide Trick Hint' : 'Need a Trick Hint?'}
            </button>
            <AnimatePresence>
              {showHint && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-2 max-w-lg mx-auto px-4 py-2.5 rounded-2xl bg-amber-100 border-2 border-amber-300 text-amber-950 font-bold text-sm"
                >
                  💡 {currentQ.hint}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Solution Steps Feedback */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-5 max-w-lg mx-auto p-4 rounded-2xl border-2 text-left ${
                feedback.isCorrect
                  ? 'bg-emerald-50 border-emerald-300'
                  : 'bg-rose-50 border-rose-300'
              }`}
            >
              <div className="font-display font-bold text-base text-slate-800 mb-1.5 flex items-center gap-2">
                {feedback.isCorrect ? (
                  <Trophy className="w-5 h-5 text-amber-500" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-500" />
                )}
                Speed Math Solution Steps:
              </div>
              <ul className="space-y-1 text-sm font-bold text-slate-700 list-disc pl-5">
                {feedback.steps.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
