// Playful Web Audio API sound effects — zero external audio files needed!
let audioCtx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration = 0.12, type = 'sine', volume = 0.14, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const soundFX = {
  enabled: true,

  pop() {
    if (!this.enabled) return;
    playTone(520, 0.08, 'triangle', 0.12);
    playTone(720, 0.07, 'sine', 0.08, 0.04);
  },

  snap() {
    if (!this.enabled) return;
    playTone(587.33, 0.1, 'sine', 0.14); // D5
    playTone(880, 0.14, 'triangle', 0.12, 0.07); // A5
  },

  step() {
    if (!this.enabled) return;
    playTone(440, 0.07, 'sine', 0.09);
  },

  wrong() {
    if (!this.enabled) return;
    playTone(230, 0.14, 'sawtooth', 0.08);
    playTone(185, 0.18, 'sawtooth', 0.07, 0.1);
  },

  celebrate() {
    if (!this.enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((n, idx) => {
      playTone(n, 0.22, 'triangle', 0.14, idx * 0.09);
    });
  },

  click() {
    if (!this.enabled) return;
    playTone(620, 0.045, 'sine', 0.07);
  }
};
