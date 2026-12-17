const STORAGE_KEY = 'speed_math_adventure_v1';

const defaultProgress = {
  methodStars: {},       // { [methodId]: 0..3 }
  dragCompleted: {},     // { [methodId]: true }
  stepCompleted: {},     // { [methodId]: true }
  bestTimes: {},         // { [methodId]: seconds }
  soundEnabled: true,
  musicEnabled: true,
  voiceEnabled: true,
  musicTrack: 'adventure',
  lastMethodId: 'ch01-m1',
  streak: 0
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultProgress };
    return { ...defaultProgress, ...JSON.parse(raw) };
  } catch {
    return { ...defaultProgress };
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}
