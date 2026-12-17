// Playful Web Audio API Music Sequencer + Synthesized Sound Effects
// Zero external audio files required — works 100% offline!

let audioCtx = null;
let musicGainNode = null;
let sfxGainNode = null;

function ensureContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();

    musicGainNode = audioCtx.createGain();
    musicGainNode.gain.value = 0.24;
    musicGainNode.connect(audioCtx.destination);

    sfxGainNode = audioCtx.createGain();
    sfxGainNode.gain.value = 0.7;
    sfxGainNode.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

// MIDI note number -> frequency in Hz
function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function playSfxTone(freq, duration = 0.12, type = 'sine', volume = 0.16, delay = 0, slideTo = null) {
  const ctx = ensureContext();
  if (!ctx || !sfxGainNode) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (slideTo) {
    osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
  }
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(sfxGainNode);
  osc.start(now);
  osc.stop(now + duration + 0.025);
}

// --- Background Music Tracks (16-step / 32-step cheerful loops) ---
export const MUSIC_TRACKS = {
  adventure: {
    id: 'adventure',
    name: 'Sunny Marimba',
    emoji: '🎵',
    bpm: 118,
    leadType: 'triangle',
    bassType: 'sine',
    // Cheerful C-major bouncy melody (MIDI notes, null = rest)
    melody: [
      72, null, 76, 79, 84, null, 79, null,
      77, null, 74, 72, 74, null, 79, null,
      72, null, 76, 79, 84, 86, 84, 79,
      81, null, 79, 76, 72, null, null, null
    ],
    bass: [
      48, null, null, null, 55, null, null, null,
      53, null, null, null, 55, null, null, null,
      48, null, null, null, 52, null, null, null,
      53, null, 55, null, 48, null, 55, null
    ],
    chime: [
      null, null, null, null, 88, null, null, null,
      null, null, null, null, 86, null, null, null,
      null, null, null, null, 91, null, null, null,
      null, null, null, null, 84, null, null, null
    ]
  },
  magic: {
    id: 'magic',
    name: 'Magic Music Box',
    emoji: '✨',
    bpm: 94,
    leadType: 'sine',
    bassType: 'triangle',
    // Dreamy F-major / C-major twinkling celesta arpeggios
    melody: [
      77, 81, 84, 89, 84, 81, 79, null,
      76, 79, 84, 88, 84, 79, 76, null,
      74, 77, 81, 86, 81, 77, 79, null,
      72, 76, 79, 84, 79, 76, 72, null
    ],
    bass: [
      53, null, null, null, null, null, 53, null,
      48, null, null, null, null, null, 48, null,
      50, null, null, null, null, null, 55, null,
      48, null, null, null, null, null, null, null
    ],
    chime: [
      null, null, null, 93, null, null, null, null,
      null, null, null, 91, null, null, null, null,
      null, null, null, 89, null, null, null, null,
      null, null, null, 88, null, null, null, null
    ]
  },
  arcade: {
    id: 'arcade',
    name: 'Turbo Race',
    emoji: '⚡',
    bpm: 146,
    leadType: 'square',
    bassType: 'triangle',
    // Upbeat kid-friendly game-show / race groove
    melody: [
      72, 72, 76, 79, 84, null, 79, 81,
      79, 76, 74, 76, 79, null, null, null,
      74, 74, 77, 81, 86, null, 83, 81,
      79, 81, 83, 84, 84, null, 79, null
    ],
    bass: [
      48, null, 55, null, 48, null, 55, null,
      55, null, 50, null, 55, null, 50, null,
      50, null, 57, null, 50, null, 57, null,
      55, null, 55, null, 48, null, 55, null
    ],
    chime: [
      null, 84, null, null, null, 88, null, null,
      null, 86, null, null, null, 83, null, null,
      null, 86, null, null, null, 89, null, null,
      null, 91, null, 91, 96, null, null, null
    ]
  }
};

function scheduleNote(ctx, freq, startTime, duration, type, vol) {
  if (!musicGainNode) return;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  // Soft marimba / music-box envelope
  const peak = type === 'square' ? vol * 0.35 : vol;
  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(peak, startTime + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(env);
  env.connect(musicGainNode);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

class MusicEngine {
  constructor() {
    this.isPlaying = false;
    this.enabled = true;
    this.trackId = 'adventure';
    this.stepIdx = 0;
    this.timerId = null;
    this.unlocked = false;
  }

  unlockAndSync() {
    const ctx = ensureContext();
    if (ctx && ctx.state === 'running') {
      this.unlocked = true;
    }
    if (this.enabled && !this.isPlaying) {
      this.start();
    }
  }

  setEnabled(val) {
    this.enabled = val;
    if (val) {
      this.start();
    } else {
      this.stop();
    }
  }

  setDucking(ducked) {
    if (!audioCtx || !musicGainNode) return;
    const target = ducked ? 0.06 : 0.24;
    try {
      musicGainNode.gain.cancelScheduledValues(audioCtx.currentTime);
      musicGainNode.gain.setTargetAtTime(target, audioCtx.currentTime, 0.12);
    } catch {
      musicGainNode.gain.value = target;
    }
  }

  setTrack(trackId) {
    if (!MUSIC_TRACKS[trackId]) return;
    if (this.trackId === trackId) return;
    this.trackId = trackId;
    this.stepIdx = 0;
    if (this.isPlaying) {
      this.stop();
      this.start();
    }
  }

  start() {
    if (!this.enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;
    if (this.timerId) clearInterval(this.timerId);

    const track = MUSIC_TRACKS[this.trackId] || MUSIC_TRACKS.adventure;
    const stepMs = (60 / track.bpm / 2) * 1000; // eighth-note steps
    this.isPlaying = true;

    const tick = () => {
      if (!this.enabled || !audioCtx) return;
      if (audioCtx.state !== 'running') return;
      this.unlocked = true;

      const t = MUSIC_TRACKS[this.trackId] || MUSIC_TRACKS.adventure;
      const now = audioCtx.currentTime + 0.02;
      const i = this.stepIdx % t.melody.length;

      const mel = t.melody[i];
      const bas = t.bass[i];
      const chm = t.chime[i];
      const noteLen = (60 / t.bpm / 2) * 0.92;

      if (mel !== null && mel !== undefined) {
        scheduleNote(audioCtx, midiToFreq(mel), now, noteLen * 1.15, t.leadType, 0.22);
      }
      if (bas !== null && bas !== undefined) {
        scheduleNote(audioCtx, midiToFreq(bas), now, noteLen * 1.6, t.bassType, 0.24);
      }
      if (chm !== null && chm !== undefined) {
        scheduleNote(audioCtx, midiToFreq(chm), now, noteLen * 1.4, 'sine', 0.11);
      }

      this.stepIdx = (this.stepIdx + 1) % t.melody.length;
    };

    tick();
    this.timerId = setInterval(tick, stepMs);
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}

export const musicPlayer = new MusicEngine();

export const soundFX = {
  enabled: true,

  pop() {
    if (!this.enabled) return;
    playSfxTone(480, 0.08, 'triangle', 0.18, 0, 740);
  },

  snap() {
    if (!this.enabled) return;
    playSfxTone(587.33, 0.11, 'triangle', 0.19, 0); // D5
    playSfxTone(880, 0.16, 'sine', 0.18, 0.06); // A5
    playSfxTone(1174.66, 0.14, 'sine', 0.11, 0.11); // D6 sparkle
  },

  step() {
    if (!this.enabled) return;
    playSfxTone(523.25, 0.09, 'sine', 0.13, 0, 659.25);
  },

  whoosh() {
    if (!this.enabled) return;
    playSfxTone(280, 0.16, 'sine', 0.11, 0, 620);
  },

  giggle() {
    if (!this.enabled) return;
    [660, 880, 784, 1046.5].forEach((f, idx) => {
      playSfxTone(f, 0.08, 'triangle', 0.14, idx * 0.065);
    });
  },

  wrong() {
    if (!this.enabled) return;
    playSfxTone(260, 0.13, 'sawtooth', 0.09, 0, 195);
    playSfxTone(190, 0.17, 'triangle', 0.11, 0.09, 145);
  },

  celebrate() {
    if (!this.enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5]; // C5 E5 G5 C6 E6
    notes.forEach((n, idx) => {
      playSfxTone(n, 0.25, 'triangle', 0.18, idx * 0.085);
    });
  },

  click() {
    if (!this.enabled) return;
    playSfxTone(640, 0.045, 'sine', 0.09, 0, 720);
  }
};
