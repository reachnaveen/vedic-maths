// Event-Driven Web Audio API Musical Jingles & Sound Effects
// Plays short cheerful music ONLY after steps and on success — never loops continuously!

let audioCtx = null;
let masterGain = null;

function ensureContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.72;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function playNote(freq, duration = 0.14, type = 'triangle', volume = 0.18, delay = 0, slideTo = null) {
  const ctx = ensureContext();
  if (!ctx || !masterGain) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (slideTo) {
    osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
  }
  const peak = type === 'square' ? volume * 0.42 : volume;
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(peak, now + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(env);
  env.connect(masterGain);
  osc.start(now);
  osc.stop(now + duration + 0.03);
}

export const JINGLE_STYLES = {
  adventure: {
    id: 'adventure',
    name: 'Sunny Marimba',
    emoji: '🎵',
    description: 'Warm, bouncy wooden marimba chimes',
    wave: 'triangle',
    // Short 3-note step chime (C5 -> E5 -> G5)
    stepNotes: [
      { m: 72, d: 0.11, t: 0 },
      { m: 76, d: 0.11, t: 0.07 },
      { m: 79, d: 0.18, t: 0.14 }
    ],
    // Joyful 6-note victory melody (C5 E5 G5 C6 G5 C6!)
    successNotes: [
      { m: 72, d: 0.13, t: 0 },
      { m: 76, d: 0.13, t: 0.09 },
      { m: 79, d: 0.13, t: 0.18 },
      { m: 84, d: 0.18, t: 0.27 },
      { m: 79, d: 0.12, t: 0.4 },
      { m: 84, d: 0.36, t: 0.5 },
      { m: 88, d: 0.36, t: 0.5 } // harmonic sparkle
    ]
  },
  magic: {
    id: 'magic',
    name: 'Magic Music Box',
    emoji: '✨',
    description: 'Twinkling fairy celesta & bell chimes',
    wave: 'sine',
    stepNotes: [
      { m: 77, d: 0.14, t: 0 },
      { m: 81, d: 0.14, t: 0.08 },
      { m: 84, d: 0.24, t: 0.16 }
    ],
    successNotes: [
      { m: 77, d: 0.16, t: 0 },
      { m: 81, d: 0.16, t: 0.1 },
      { m: 84, d: 0.16, t: 0.2 },
      { m: 89, d: 0.22, t: 0.3 },
      { m: 84, d: 0.15, t: 0.45 },
      { m: 89, d: 0.42, t: 0.56 },
      { m: 93, d: 0.42, t: 0.56 }
    ]
  },
  arcade: {
    id: 'arcade',
    name: 'Turbo Arcade',
    emoji: '⚡',
    description: 'Upbeat retro game power-up bleeps',
    wave: 'square',
    stepNotes: [
      { m: 72, d: 0.08, t: 0 },
      { m: 79, d: 0.08, t: 0.06 },
      { m: 84, d: 0.16, t: 0.12 }
    ],
    successNotes: [
      { m: 72, d: 0.1, t: 0 },
      { m: 76, d: 0.1, t: 0.075 },
      { m: 79, d: 0.1, t: 0.15 },
      { m: 84, d: 0.12, t: 0.225 },
      { m: 88, d: 0.12, t: 0.31 },
      { m: 91, d: 0.32, t: 0.4 }
    ]
  }
};

export const soundFX = {
  enabled: true,
  jinglesEnabled: true,
  jingleStyle: 'adventure',

  setConfig({ soundEnabled, jinglesEnabled, jingleStyle } = {}) {
    if (soundEnabled !== undefined) this.enabled = soundEnabled;
    if (jinglesEnabled !== undefined) this.jinglesEnabled = jinglesEnabled;
    if (jingleStyle && JINGLE_STYLES[jingleStyle]) this.jingleStyle = jingleStyle;
  },

  // Musical jingle played ONLY after completing/advancing a step
  playStepJingle(overrideStyle) {
    if (!this.jinglesEnabled) return;
    const style = JINGLE_STYLES[overrideStyle || this.jingleStyle] || JINGLE_STYLES.adventure;
    for (const n of style.stepNotes) {
      playNote(midiToFreq(n.m), n.d, style.wave, 0.18, n.t);
    }
  },

  // Celebratory musical fanfare played ONLY on success!
  playSuccessJingle(overrideStyle) {
    if (!this.jinglesEnabled) return;
    const style = JINGLE_STYLES[overrideStyle || this.jingleStyle] || JINGLE_STYLES.adventure;
    for (const n of style.successNotes) {
      playNote(midiToFreq(n.m), n.d, style.wave, 0.2, n.t);
    }
  },

  pop() {
    if (!this.enabled) return;
    playNote(480, 0.08, 'triangle', 0.16, 0, 740);
  },

  snap() {
    if (this.jinglesEnabled) {
      this.playStepJingle();
    } else if (this.enabled) {
      playNote(587.33, 0.11, 'triangle', 0.16, 0);
      playNote(880, 0.14, 'sine', 0.15, 0.06);
    }
  },

  step() {
    if (this.jinglesEnabled) {
      this.playStepJingle();
    } else if (this.enabled) {
      playNote(523.25, 0.09, 'sine', 0.12, 0, 659.25);
    }
  },

  whoosh() {
    if (this.jinglesEnabled) {
      this.playStepJingle();
    } else if (this.enabled) {
      playNote(300, 0.14, 'sine', 0.11, 0, 620);
    }
  },

  giggle() {
    if (!this.enabled) return;
    [660, 880, 784, 1046.5].forEach((f, idx) => {
      playNote(f, 0.08, 'triangle', 0.13, idx * 0.065);
    });
  },

  wrong() {
    if (!this.enabled) return;
    playNote(260, 0.12, 'sawtooth', 0.08, 0, 195);
    playNote(190, 0.16, 'triangle', 0.1, 0.09, 145);
  },

  celebrate() {
    if (this.jinglesEnabled) {
      this.playSuccessJingle();
    } else if (this.enabled) {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        playNote(f, 0.22, 'triangle', 0.16, idx * 0.085);
      });
    }
  },

  click() {
    if (!this.enabled) return;
    playNote(640, 0.045, 'sine', 0.08, 0, 720);
  }
};
