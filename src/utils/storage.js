const GUEST_STORAGE_KEY = 'speed_math_adventure_v1';

const defaultProgress = {
  methodStars: {},       // { [methodId]: 0..3 }
  dragCompleted: {},     // { [methodId]: true }
  stepCompleted: {},     // { [methodId]: true }
  bestTimes: {},         // { [methodId]: seconds }
  soundEnabled: true,
  jinglesEnabled: true,
  jingleStyle: 'adventure', // 'adventure' | 'magic' | 'arcade'
  voiceEnabled: true,
  voicePersona: 'pip',      // 'pip' | 'robocalc' | 'sparkle'
  buddyAvatar: 'owl',       // 'owl' | 'fox' | 'panda' | 'unicorn' | 'dino' | 'robot'
  bgTheme: 'meadow',        // 'meadow' | 'space' | 'ocean' | 'candy' | 'jungle' | 'custom'
  customBgTop: '#BAE6FD',
  customBgBottom: '#FBCFE8',
  defaultSpeed: 'normal',   // 'slow' | 'normal' | 'fast'
  lastMethodId: 'ch01-m1',
  streak: 0
};

function getStorageKey(userId) {
  return userId ? `speed_math_adventure_user_${userId}` : GUEST_STORAGE_KEY;
}

export function loadProgress(userId = null) {
  try {
    const raw = localStorage.getItem(getStorageKey(userId));
    if (!raw) return { ...defaultProgress };
    return { ...defaultProgress, ...JSON.parse(raw) };
  } catch {
    return { ...defaultProgress };
  }
}

export function saveProgress(progress, userId = null) {
  try {
    localStorage.setItem(getStorageKey(userId), JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Merges guest progress into a signed-in Google user's saved progress so
 * stars, completed puzzles, and best times earned before signing in are preserved.
 */
export function mergeProgress(baseProgress, incomingProgress) {
  const base = { ...defaultProgress, ...(baseProgress || {}) };
  const inc = { ...defaultProgress, ...(incomingProgress || {}) };

  const methodStars = { ...base.methodStars };
  for (const [id, stars] of Object.entries(inc.methodStars || {})) {
    methodStars[id] = Math.max(methodStars[id] || 0, Number(stars) || 0);
  }

  const dragCompleted = { ...base.dragCompleted, ...(inc.dragCompleted || {}) };
  const stepCompleted = { ...base.stepCompleted, ...(inc.stepCompleted || {}) };

  const bestTimes = { ...base.bestTimes };
  for (const [id, sec] of Object.entries(inc.bestTimes || {})) {
    if (typeof sec === 'number' && sec > 0) {
      bestTimes[id] = bestTimes[id] ? Math.min(bestTimes[id], sec) : sec;
    }
  }

  return {
    ...base,
    methodStars,
    dragCompleted,
    stepCompleted,
    bestTimes
  };
}

export function getDefaultProgress() {
  return { ...defaultProgress };
}
