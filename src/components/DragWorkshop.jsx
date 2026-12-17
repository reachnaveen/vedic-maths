import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Sparkles, Lightbulb, CheckCircle2, Hand } from 'lucide-react';
import PipMascot from './PipMascot';
import { soundFX } from '../utils/sound';

function shuffleWithSeed(arr, seedStr) {
  const copy = arr.map((val, idx) => ({ uid: `${seedStr}-${idx}-${val}`, value: val }));
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = (hash * 31 + seedStr.charCodeAt(i)) % 9973;
  }
  for (let i = copy.length - 1; i > 0; i--) {
    hash = (hash * 41 + 17) % 9973;
    const j = hash % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const TILE_COLORS = [
  'bg-amber-400 border-amber-600 text-slate-900',
  'bg-sky-400 border-sky-600 text-white',
  'bg-emerald-400 border-emerald-600 text-slate-900',
  'bg-fuchsia-400 border-fuchsia-600 text-white',
  'bg-violet-400 border-violet-600 text-white',
  'bg-rose-400 border-rose-600 text-white'
];

export default function DragWorkshop({ method, example, onSolved }) {
  const challenge = example?.dragChallenge;
  const seedKey = `${method.id}-${example?.id}`;

  const initialTiles = useMemo(
    () => (challenge ? shuffleWithSeed(challenge.tiles, seedKey) : []),
    [challenge, seedKey]
  );

  const [placed, setPlaced] = useState({}); // { [slotId]: { uid, value } }
  const [selectedTileUid, setSelectedTileUid] = useState(null);
  const [draggingUid, setDraggingUid] = useState(null);
  const [hoverSlotId, setHoverSlotId] = useState(null);
  const [wrongSlotId, setWrongSlotId] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const [pipMood, setPipMood] = useState('happy');
  const [pipMsg, setPipMsg] = useState(challenge?.instruction || 'Drag the colorful tiles into the matching slots!');
  const [solved, setSolved] = useState(false);
  const [floatingBurst, setFloatingBurst] = useState(null);

  useEffect(() => {
    setPlaced({});
    setSelectedTileUid(null);
    setDraggingUid(null);
    setHoverSlotId(null);
    setWrongSlotId(null);
    setShowHints(false);
    setSolved(false);
    setPipMood('happy');
    setPipMsg(challenge?.instruction || 'Drag the colorful tiles into the matching slots!');
  }, [seedKey, challenge]);

  if (!challenge) return null;

  const usedUids = new Set(Object.values(placed).map((t) => t.uid));

  const tryPlaceTile = (slot, tile) => {
    if (!tile || solved) return;
    if (String(tile.value).trim() === String(slot.expected).trim()) {
      const nextPlaced = { ...placed, [slot.id]: tile };
      setPlaced(nextPlaced);
      setSelectedTileUid(null);
      setDraggingUid(null);
      setHoverSlotId(null);

      const allDone = challenge.slots.every((s) => nextPlaced[s.id]);
      if (allDone) {
        setSolved(true);
        setPipMood('cheering');
        setPipMsg(challenge.celebration || 'Awesome job! You nailed every single slot!');
        soundFX.celebrate();
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.65 }
        });
        onSolved?.(method.id);
      } else {
        soundFX.snap();
        setPipMood('excited');
        setPipMsg(`Nice snap! "${tile.value}" fits right into ${slot.label}! Keep going!`);
        setFloatingBurst({ id: Date.now(), text: 'NICE SNAP! ✨' });
        setTimeout(() => setFloatingBurst(null), 950);
      }
    } else {
      soundFX.wrong();
      setWrongSlotId(slot.id);
      setPipMood('oops');
      setPipMsg(`Hmm, "${tile.value}" doesn’t belong in "${slot.label}". Hint: ${slot.zoneHint}!`);
      setTimeout(() => setWrongSlotId(null), 550);
    }
  };

  const handleReset = () => {
    soundFX.click();
    setPlaced({});
    setSelectedTileUid(null);
    setSolved(false);
    setPipMood('happy');
    setPipMsg(challenge.instruction);
  };

  const handleDragStart = (e, tile) => {
    soundFX.pop();
    setDraggingUid(tile.uid);
    setSelectedTileUid(tile.uid);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', tile.uid);
  };

  const handleDropOnSlot = (e, slot) => {
    e.preventDefault();
    setHoverSlotId(null);
    const uid = e.dataTransfer.getData('text/plain') || draggingUid;
    const tile = initialTiles.find((t) => t.uid === uid);
    if (tile && !usedUids.has(tile.uid)) {
      tryPlaceTile(slot, tile);
    }
  };

  const handleSlotClick = (slot) => {
    if (placed[slot.id] || solved) return;
    if (selectedTileUid) {
      const tile = initialTiles.find((t) => t.uid === selectedTileUid);
      if (tile && !usedUids.has(tile.uid)) {
        tryPlaceTile(slot, tile);
      }
    } else {
      setPipMood('thinking');
      setPipMsg(`Pick a tile from the bank below and drag (or tap!) it into "${slot.label}". Hint: ${slot.zoneHint}`);
    }
  };

  return (
    <div className="space-y-5">
      {/* Mascot Prompt Bar */}
      <PipMascot mood={pipMood} message={pipMsg} size="sm" />

      {/* Interactive Problem Board */}
      <div className="math-board-grid rounded-3xl border-4 border-violet-200 p-5 sm:p-7 shadow-inner relative overflow-hidden">
        <AnimatePresence>
          {floatingBurst && (
            <motion.div
              key={floatingBurst.id}
              initial={{ opacity: 0, y: 10, scale: 0.6 }}
              animate={{ opacity: 1, y: -32, scale: 1.15 }}
              exit={{ opacity: 0, y: -56 }}
              className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 z-30 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-fuchsia-500 text-white font-display font-bold text-lg shadow-lg"
            >
              {floatingBurst.text}
            </motion.div>
          )}
        </AnimatePresence>
        {/* Problem Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full bg-violet-100 text-violet-800 font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Hand className="w-3.5 h-3.5" /> Drag &amp; Drop Builder
            </span>
            <span className="font-display font-bold text-2xl sm:text-3xl text-slate-800">
              {example.problem}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundFX.click();
                setShowHints((h) => !h);
              }}
              className="btn-3d px-3.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs sm:text-sm border-b-3 border-amber-300 flex items-center gap-1.5 cursor-pointer"
            >
              <Lightbulb className="w-4 h-4" />
              {showHints ? 'Hide Hints' : 'Show Hints'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="btn-3d px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm border-b-3 border-slate-300 flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>
        </div>

        {/* Drop Zones Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {challenge.slots.map((slot, idx) => {
            const filled = placed[slot.id];
            const isHover = hoverSlotId === slot.id;
            const isWrong = wrongSlotId === slot.id;
            const isTargetReady = !filled && (draggingUid || selectedTileUid);

            return (
              <motion.div
                key={slot.id}
                animate={isWrong ? { x: [0, -8, 8, -6, 6, 0] } : {}}
                transition={{ duration: 0.4 }}
                onDragOver={(e) => {
                  if (!filled) {
                    e.preventDefault();
                    setHoverSlotId(slot.id);
                  }
                }}
                onDragLeave={() => setHoverSlotId(null)}
                onDrop={(e) => handleDropOnSlot(e, slot)}
                onClick={() => handleSlotClick(slot)}
                data-slot-id={slot.id}
                className={`relative rounded-2xl p-4 min-h-[122px] flex flex-col items-center justify-center text-center transition-all cursor-pointer select-none ${
                  filled
                    ? 'bg-emerald-50 border-3 border-emerald-400 shadow-md'
                    : isWrong
                      ? 'bg-rose-50 border-3 border-rose-400'
                      : isHover
                        ? 'bg-violet-100 border-3 border-dashed border-violet-500 scale-105 shadow-lg'
                        : isTargetReady
                          ? 'bg-violet-50/70 border-3 border-dashed border-violet-400 drop-zone-active'
                          : 'bg-slate-50/90 border-3 border-dashed border-slate-300 hover:border-violet-400'
                }`}
              >
                <span className="absolute top-2 left-2.5 text-[11px] font-extrabold text-slate-400">
                  #{idx + 1}
                </span>

                <div className="text-xs font-extrabold text-slate-600 mb-2 mt-1">
                  {slot.label}
                </div>

                <AnimatePresence mode="wait">
                  {filled ? (
                    <motion.div
                      key="filled"
                      initial={{ scale: 0.4, rotate: -10 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', bounce: 0.6 }}
                      className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-display font-bold text-2xl shadow-md flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      {filled.value}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      className="text-xs font-bold text-slate-400 px-2 py-1.5 rounded-xl bg-white/80 border border-slate-200"
                    >
                      {showHints ? `💡 ${slot.zoneHint}` : 'Drop tile here!'}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Solved Celebration Banner */}
        <AnimatePresence>
          {solved && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-500 to-sky-500 text-white flex flex-wrap items-center justify-between gap-3 shadow-lg"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-7 h-7 text-amber-200 shrink-0" />
                <div>
                  <div className="font-display font-bold text-xl">
                    {example.problem} = {example.answer} 🎉
                  </div>
                  <div className="text-sm font-bold text-emerald-50">
                    You built the whole Speed Math trick with your own hands!
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="btn-3d px-4 py-2 rounded-xl bg-white text-teal-700 font-extrabold text-sm border-b-3 border-teal-200 cursor-pointer"
              >
                Play Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Draggable Tile Bank */}
      <div className="bg-white rounded-3xl border-3 border-amber-200 p-4 sm:p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-display font-bold text-base sm:text-lg text-slate-700">
            🎨 Number Tile Bank{' '}
            <span className="text-xs font-bold text-slate-400">
              (Drag a tile — or click a tile, then click a slot!)
            </span>
          </h4>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {initialTiles.map((tile, idx) => {
            const isUsed = usedUids.has(tile.uid);
            const isSelected = selectedTileUid === tile.uid;
            const colorCls = TILE_COLORS[idx % TILE_COLORS.length];

            return (
              <motion.button
                key={tile.uid}
                type="button"
                draggable={!isUsed && !solved}
                onDragStart={(e) => handleDragStart(e, tile)}
                onDragEnd={() => {
                  setDraggingUid(null);
                  setHoverSlotId(null);
                }}
                onClick={() => {
                  if (isUsed || solved) return;
                  soundFX.pop();
                  setSelectedTileUid(isSelected ? null : tile.uid);
                }}
                whileHover={!isUsed ? { scale: 1.08, y: -3 } : {}}
                whileTap={!isUsed ? { scale: 0.94 } : {}}
                disabled={isUsed}
                data-tile-value={tile.value}
                className={`px-5 py-3 rounded-2xl font-display font-bold text-xl sm:text-2xl border-b-4 shadow-md transition-all select-none ${
                  isUsed
                    ? 'opacity-25 scale-90 bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed'
                    : `${colorCls} cursor-grab active:cursor-grabbing ${
                        isSelected ? 'ring-4 ring-violet-500 ring-offset-2 -translate-y-1' : ''
                      }`
                }`}
              >
                {tile.value}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
